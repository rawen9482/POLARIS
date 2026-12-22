import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { checkIntegrity, createBackup, listBackups, openDatabase } from '../src/core/db.mjs';
import {
  getTimetableUrlInternal,
  getTimetableUrlStatus,
  migrateTimetableUrlFromMarkdown,
  redactSecrets,
  setTimetableUrl,
} from '../src/core/secrets.mjs';
import { getSyncStatus, recordSyncRun } from '../src/core/sync-log.mjs';

function makeTempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-test-db-'));
}

test('SQLite migrations are idempotent, enable WAL + FK, and pass integrity check', () => {
  const dir = makeTempDir();
  let db1 = null;
  let db2 = null;
  try {
    db1 = openDatabase(dir);
    assert.equal(checkIntegrity(db1).ok, true);
    const fk = db1.prepare('PRAGMA foreign_keys').get();
    assert.equal(fk.foreign_keys, 1);
    const mode = db1.prepare('PRAGMA journal_mode').get();
    assert.equal(mode.journal_mode.toLowerCase(), 'wal');
    const migs = db1.prepare('SELECT name FROM schema_migrations ORDER BY name').all();
    assert.equal(migs.length, 5);
    db1.close();
    db1 = null;

    // Re-open should be cleanly idempotent
    db2 = openDatabase(dir);
    assert.equal(checkIntegrity(db2).ok, true);
    assert.equal(db2.prepare('SELECT COUNT(*) as c FROM schema_migrations').get().c, 5);
    db2.close();
    db2 = null;
  } finally {
    if (db1) db1.close();
    if (db2) db2.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('createBackup produces verified snapshots and prunes beyond maxBackups', async () => {
  const dir = makeTempDir();
  try {
    const db = openDatabase(dir);
    const b1 = await createBackup(db, dir, { maxBackups: 2, label: 'a' });
    await new Promise((r) => setTimeout(r, 15));
    const b2 = await createBackup(db, dir, { maxBackups: 2, label: 'b' });
    await new Promise((r) => setTimeout(r, 15));
    const b3 = await createBackup(db, dir, { maxBackups: 2, label: 'c' });
    db.close();

    assert.equal(b1.ok, true);
    assert.equal(b2.ok, true);
    assert.equal(b3.ok, true);
    assert.equal(listBackups(dir).length, 2);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('secrets module stores HTTPS URL, masks status, migrates from markdown, and redacts logs', () => {
  const dir = makeTempDir();
  try {
    const fakeSecret = '11111111-2222-3333-4444-555555555555';
    const fakeUrl = `https://ical.windesheim.nl/api/Rooster-v10?culture=en&key=${fakeSecret}`;

    assert.throws(() => setTimetableUrl(dir, 'http://insecure.example.com/feed'), /HTTPS/);

    const mdFile = path.join(dir, 'sample-agents.md');
    fs.writeFileSync(mdFile, `Feed:\n\`${fakeUrl}\`\n`, 'utf8');

    const mig = migrateTimetableUrlFromMarkdown(dir, mdFile);
    assert.equal(mig.migrated, true);
    assert.equal(mig.configured, true);
    assert.equal(mig.host, 'ical.windesheim.nl');
    assert.ok(!mig.maskedUrl.includes(fakeSecret));

    assert.equal(getTimetableUrlInternal(dir), fakeUrl);
    const status = getTimetableUrlStatus(dir);
    assert.equal(status.configured, true);
    assert.ok(!status.maskedUrl.includes(fakeSecret));

    // Verify redaction inside sync_runs error storage
    const db = openDatabase(dir);
    recordSyncRun(
      db,
      {
        source: 'windesheim_ical',
        status: 'error',
        errorMessage: `GET ${fakeUrl} failed with Bearer supersecrettoken123`,
      },
      [fakeUrl, fakeSecret],
    );
    const sync = getSyncStatus(db);
    const errText = sync.recentRuns[0].errorMessage;
    assert.ok(!errText.includes(fakeSecret));
    assert.ok(!errText.includes('supersecrettoken123'));
    assert.ok(errText.includes('[REDACTED]'));
    db.close();
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('redactSecrets strips query keys and auth headers', () => {
  const out = redactSecrets('Failed https://host/api?culture=en&key=abc123456&x=1 Authorization: SecretVal');
  assert.ok(!out.includes('abc123456'));
  assert.ok(!out.includes('SecretVal'));
});
