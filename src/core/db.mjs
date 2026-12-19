import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync, backup as sqliteBackup } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

// Embed migrations inline at bundle-time via file lookup fallback, or read from disk.
// Keeping SQL files loaded from disk when present and also importable by build step.
import migration001 from './migrations-inline.mjs';

const DB_FILENAME = 'polaris.db';

export function getDbPath(dataDir) {
  return path.join(dataDir, DB_FILENAME);
}

export function getBackupsDir(dataDir) {
  return path.join(dataDir, 'backups');
}

function loadMigrations() {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const migDir = path.join(here, 'migrations');
  if (fs.existsSync(migDir)) {
    const files = fs
      .readdirSync(migDir)
      .filter((f) => f.endsWith('.sql'))
      .sort();
    if (files.length > 0) {
      return files.map((name) => ({
        name,
        sql: fs.readFileSync(path.join(migDir, name), 'utf8'),
      }));
    }
  }
  return migration001;
}

export function checkIntegrity(db) {
  const rows = db.prepare('PRAGMA integrity_check').all();
  const messages = rows.map((r) => r.integrity_check);
  return {
    ok: messages.length === 1 && messages[0] === 'ok',
    messages,
  };
}

export async function createBackup(db, dataDir, { maxBackups = 14, label = '' } = {}) {
  const backupsDir = getBackupsDir(dataDir);
  fs.mkdirSync(backupsDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const suffix = label ? `-${label.replace(/[^a-zA-Z0-9_-]/g, '')}` : '';
  const destPath = path.join(backupsDir, `polaris-${stamp}${suffix}.db`);

  await sqliteBackup(db, destPath);

  // Verify the backup file integrity before reporting success
  const verifyDb = new DatabaseSync(destPath, { readOnly: true });
  let integrity;
  try {
    integrity = checkIntegrity(verifyDb);
  } finally {
    verifyDb.close();
  }

  if (!integrity.ok) {
    fs.rmSync(destPath, { force: true });
    throw new Error(`Backup integrity check failed: ${integrity.messages.join('; ')}`);
  }

  // Prune older backups beyond retention limit
  const allBackups = fs
    .readdirSync(backupsDir)
    .filter((f) => f.startsWith('polaris-') && f.endsWith('.db'))
    .sort()
    .reverse();

  const pruned = [];
  for (const oldFile of allBackups.slice(maxBackups)) {
    const full = path.join(backupsDir, oldFile);
    fs.rmSync(full, { force: true });
    pruned.push(oldFile);
  }

  const stat = fs.statSync(destPath);
  return {
    ok: true,
    backupPath: destPath,
    filename: path.basename(destPath),
    sizeBytes: stat.size,
    retainedCount: Math.min(allBackups.length, maxBackups),
    prunedCount: pruned.length,
  };
}

export function listBackups(dataDir) {
  const backupsDir = getBackupsDir(dataDir);
  if (!fs.existsSync(backupsDir)) return [];
  return fs
    .readdirSync(backupsDir)
    .filter((f) => f.startsWith('polaris-') && f.endsWith('.db'))
    .sort()
    .reverse()
    .map((filename) => {
      const fullPath = path.join(backupsDir, filename);
      const st = fs.statSync(fullPath);
      return {
        filename,
        sizeBytes: st.size,
        createdAt: st.mtime.toISOString(),
      };
    });
}

export function openDatabase(dataDir, { memory = false } = {}) {
  let dbPath = ':memory:';
  if (!memory) {
    fs.mkdirSync(dataDir, { recursive: true });
    dbPath = getDbPath(dataDir);
  }

  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA busy_timeout = 5000;');
  if (!memory) {
    db.exec('PRAGMA journal_mode = WAL;');
    db.exec('PRAGMA synchronous = NORMAL;');
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name TEXT PRIMARY KEY,
      applied_at TEXT NOT NULL
    );
  `);

  const applied = new Set(
    db.prepare('SELECT name FROM schema_migrations').all().map((r) => r.name),
  );
  const migrations = loadMigrations();
  const pending = migrations.filter((m) => !applied.has(m.name));

  // Pre-migration safety backup when upgrading an existing non-empty DB
  if (!memory && pending.length > 0 && applied.size > 0) {
    try {
      const backupsDir = getBackupsDir(dataDir);
      fs.mkdirSync(backupsDir, { recursive: true });
      const prePath = path.join(
        backupsDir,
        `polaris-premigration-${new Date().toISOString().replace(/[:.]/g, '-')}.db`,
      );
      fs.copyFileSync(dbPath, prePath);
    } catch {
      // Best-effort copy; WAL checkpoint not forced if busy
    }
  }

  for (const mig of pending) {
    db.exec('BEGIN');
    try {
      db.exec(mig.sql);
      db.prepare('INSERT INTO schema_migrations (name, applied_at) VALUES (?, ?)').run(
        mig.name,
        new Date().toISOString(),
      );
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      throw new Error(`Migration ${mig.name} failed: ${err.message}`);
    }
  }

  return db;
}

export function getSetting(db, key, fallback = null) {
  const row = db.prepare('SELECT value_json FROM app_settings WHERE key = ?').get(key);
  if (!row) return fallback;
  try {
    return JSON.parse(row.value_json);
  } catch {
    return fallback;
  }
}

export function setSetting(db, key, value) {
  db.prepare(`
    INSERT INTO app_settings (key, value_json, updated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at
  `).run(key, JSON.stringify(value), new Date().toISOString());
}
