import fs from 'node:fs';
import path from 'node:path';
import { getDefaultTineNotesRoot } from './config.mjs';
import { logActivity } from './sync-log.mjs';

const SKIP_DIRS = new Set(['.git', 'node_modules', 'logseq', 'assets', 'bak', '.tine', '.trash']);

// Built-in onboarding docs created automatically by Tine on first run.
// Excluded by default so 03 Vault focuses cleanly on the user's own notes.
const TINE_GUIDE_EXACT = new Set([
  'Feature showcase.md',
  'Tine Guide.md',
  'Welcome to Tine.md',
  'Project___Roadmap.md',
]);
const TINE_GUIDE_PREFIXES = ['Features___', 'Reference___', 'Start___', 'Workflows___'];

function isTineGuideDoc(filename) {
  if (TINE_GUIDE_EXACT.has(filename)) return true;
  return TINE_GUIDE_PREFIXES.some((prefix) => filename.startsWith(prefix));
}

function formatTineTitle(relPosix, filename) {
  const base = filename.replace(/\.md$/i, '');
  if (relPosix.toLowerCase().includes('/journals/') || relPosix.toLowerCase().startsWith('journals/')) {
    const m = base.match(/^(\d{4})[_-](\d{2})[_-](\d{2})$/);
    if (m) return `Journal ${m[1]}-${m[2]}-${m[3]}`;
  }
  return base.replace(/___/g, ' / ').trim() || base;
}

function extractInlineTags(markdown, relPosix) {
  const tags = new Set(['tine']);
  if (relPosix.toLowerCase().includes('/journals/') || relPosix.toLowerCase().startsWith('journals/')) {
    tags.add('journal');
  }
  const lines = String(markdown || '').split(/\r?\n/);
  let inFence = false;
  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    // Match standalone #tag tokens (avoid markdown headings "# Title" and URL anchors)
    const matches = line.matchAll(/(?:^|[\s(])#([a-zA-Z0-9][a-zA-Z0-9_-]{0,39})\b/g);
    for (const m of matches) {
      tags.add(m[1].toLowerCase());
    }
  }
  return [...tags].sort();
}

function walkMarkdownFiles(rootDir, out = [], relPrefix = '') {
  let entries;
  try {
    entries = fs.readdirSync(rootDir, { withFileTypes: true });
  } catch {
    return out;
  }

  for (const entry of entries) {
    if (entry.name.startsWith('.') && entry.name !== '.md') continue;
    const fullPath = path.join(rootDir, entry.name);
    const relPosix = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name.toLowerCase())) continue;
      walkMarkdownFiles(fullPath, out, relPosix);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
      out.push({ fullPath, relPosix, filename: entry.name });
    }
  }
  return out;
}

/**
 * Read-only indexer for a local Tine / Logseq Markdown folder (e.g. POLARIS-Notes).
 * - Never writes to or deletes Tine's files.
 * - Never modifies manual POLARIS Vault notes (only rows with source_ref LIKE 'tine:%').
 * - Safely preserves cached notes if the folder is missing/unmounted.
 */
export function scanTineNotes(
  db,
  { notesRoot = getDefaultTineNotesRoot(), includeGuideDocs = false } = {},
) {
  if (!notesRoot || !fs.existsSync(notesRoot)) {
    return {
      ok: true,
      available: false,
      rootPath: notesRoot || '',
      scannedCount: 0,
      addedCount: 0,
      updatedCount: 0,
      skippedGuideCount: 0,
      unchangedCount: 0,
    };
  }

  const files = walkMarkdownFiles(notesRoot);
  const existingRows = db
    .prepare("SELECT id, title, body_md, tags_json, source_ref FROM knowledge_notes WHERE source_ref LIKE 'tine:%'")
    .all();
  const existingByRef = new Map(existingRows.map((r) => [r.source_ref, r]));

  let scannedCount = 0;
  let addedCount = 0;
  let updatedCount = 0;
  let skippedGuideCount = 0;
  let unchangedCount = 0;
  const now = new Date().toISOString();

  db.exec('BEGIN');
  try {
    const insertStmt = db.prepare(`
      INSERT INTO knowledge_notes (
        title, body_md, tags_json, project_id, course_block, source_ref, created_at, updated_at
      ) VALUES (?, ?, ?, NULL, '', ?, ?, ?)
    `);
    const updateStmt = db.prepare(`
      UPDATE knowledge_notes SET title = ?, body_md = ?, tags_json = ?, updated_at = ? WHERE id = ?
    `);

    for (const file of files) {
      if (!includeGuideDocs && isTineGuideDoc(file.filename)) {
        skippedGuideCount += 1;
        continue;
      }

      let raw;
      try {
        raw = fs.readFileSync(file.fullPath, 'utf8');
      } catch {
        continue;
      }

      const trimmed = raw.trim();
      if (!trimmed || trimmed === '-') continue; // Skip empty stub files created by Tine

      scannedCount += 1;
      const sourceRef = `tine:${file.relPosix}`;
      const title = formatTineTitle(file.relPosix, file.filename);
      const tagsJson = JSON.stringify(extractInlineTags(raw, file.relPosix));
      const prev = existingByRef.get(sourceRef);

      if (!prev) {
        insertStmt.run(title, raw, tagsJson, sourceRef, now, now);
        addedCount += 1;
      } else if (prev.title !== title || prev.body_md !== raw || prev.tags_json !== tagsJson) {
        updateStmt.run(title, raw, tagsJson, now, prev.id);
        updatedCount += 1;
      } else {
        unchangedCount += 1;
      }
    }

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  if (addedCount > 0 || updatedCount > 0) {
    logActivity(db, {
      category: 'vault',
      action: 'sync_tine_notes',
      summary: `Synced Tine Markdown notes (+${addedCount} new, ${updatedCount} updated, ${unchangedCount} unchanged).`,
      entityType: 'tine',
    });
  }

  return {
    ok: true,
    available: true,
    rootPath: notesRoot,
    scannedCount,
    addedCount,
    updatedCount,
    skippedGuideCount,
    unchangedCount,
  };
}
