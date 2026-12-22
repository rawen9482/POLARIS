import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { openDatabase } from '../src/core/db.mjs';
import { listNotes, upsertNote } from '../src/core/services/vault.mjs';
import { scanTineNotes } from '../src/core/tine-indexer.mjs';
import { createPolarisWebServer } from '../src/web/server.mjs';

test('scanTineNotes indexes user markdown read-only, skips guide docs, extracts tags, and preserves manual notes', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-tine-test-'));
  const notesRoot = path.join(dir, 'POLARIS-Notes');
  fs.mkdirSync(path.join(notesRoot, 'pages'), { recursive: true });
  fs.mkdirSync(path.join(notesRoot, 'journals'), { recursive: true });
  fs.mkdirSync(path.join(notesRoot, 'logseq'), { recursive: true });

  fs.writeFileSync(path.join(notesRoot, 'pages', 'Python Loops.md'), '- #python #windesheim\n  - Gebruik `for` voor iteratie.\n', 'utf8');
  fs.writeFileSync(path.join(notesRoot, 'journals', '2026_12_22.md'), '- Vandaag eerste Tine notitie #dagboek\n', 'utf8');
  fs.writeFileSync(path.join(notesRoot, 'pages', 'Welcome to Tine.md'), '- Built-in guide\n', 'utf8');
  fs.writeFileSync(path.join(notesRoot, 'logseq', 'config.edn'), '{:meta/version 1}', 'utf8');

  const db = openDatabase(path.join(dir, 'db'));
  try {
    // Seed a manual Vault note that must never be touched
    const manual = upsertNote(db, { title: 'Manual Note', bodyMd: 'Stays intact', tags: ['manual'] });

    // First scan
    const res1 = scanTineNotes(db, { notesRoot });
    assert.equal(res1.available, true);
    assert.equal(res1.scannedCount, 2);
    assert.equal(res1.addedCount, 2);
    assert.equal(res1.skippedGuideCount, 1);

    // Second scan is cleanly idempotent
    const res2 = scanTineNotes(db, { notesRoot });
    assert.equal(res2.addedCount, 0);
    assert.equal(res2.updatedCount, 0);
    assert.equal(res2.unchangedCount, 2);

    // FTS5 search finds synced Tine notes
    const pyNotes = listNotes(db, { query: 'iteratie' });
    assert.equal(pyNotes.length, 1);
    assert.equal(pyNotes[0].title, 'Python Loops');
    assert.ok(pyNotes[0].tags.includes('tine'));
    assert.ok(pyNotes[0].tags.includes('python'));
    assert.ok(pyNotes[0].sourceRef.startsWith('tine:'));

    const journalNotes = listNotes(db, { tag: 'journal' });
    assert.equal(journalNotes.length, 1);
    assert.equal(journalNotes[0].title, 'Journal 2026-12-22');

    // Manual note untouched
    const all = listNotes(db, { limit: 20 });
    assert.ok(all.some((n) => n.id === manual.id && n.bodyMd === 'Stays intact'));

    // Updating a Tine file triggers update only for that file
    fs.writeFileSync(path.join(notesRoot, 'pages', 'Python Loops.md'), '- #python\n  - Nu ook `while` loops!\n', 'utf8');
    const res3 = scanTineNotes(db, { notesRoot });
    assert.equal(res3.updatedCount, 1);
    assert.equal(res3.unchangedCount, 1);

    // Missing folder safely preserves cached notes
    const resMissing = scanTineNotes(db, { notesRoot: path.join(dir, 'nonexistent') });
    assert.equal(resMissing.available, false);
    assert.equal(listNotes(db, { limit: 20 }).length, 3);
  } finally {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('POST /api/vault/sync-tine enforces auth and indexes workspace POLARIS-Notes', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-tine-web-'));
  const ws = path.join(dir, 'ws');
  const notesRoot = path.join(ws, 'POLARIS-Notes', 'pages');
  fs.mkdirSync(notesRoot, { recursive: true });
  fs.writeFileSync(path.join(notesRoot, 'Rijbewijs Tips.md'), '- #rijbewijs\n  - Rechts gaat voor op gelijkwaardig kruispunt.\n', 'utf8');

  const web = createPolarisWebServer({
    dataDir: path.join(dir, 'data'),
    workspaceRoot: ws,
    host: '127.0.0.1',
    port: 0,
  });

  try {
    const { port } = await web.start();
    const base = `http://127.0.0.1:${port}`;
    const unauth = await fetch(`${base}/api/vault/sync-tine`, { method: 'POST' });
    assert.equal(unauth.status, 401);

    const headers = { Authorization: `Bearer ${web.tokenInfo.token}`, 'Content-Type': 'application/json' };
    const syncRes = await fetch(`${base}/api/vault/sync-tine`, { method: 'POST', headers, body: '{}' });
    assert.equal(syncRes.status, 200);
    const data = await syncRes.json();
    assert.equal(data.available, true);
    assert.equal(data.addedCount, 1);

    const notesRes = await fetch(`${base}/api/vault/notes?query=gelijkwaardig`, { headers });
    const notesData = await notesRes.json();
    assert.equal(notesData.notes.length, 1);
    assert.equal(notesData.notes[0].title, 'Rijbewijs Tips');
  } finally {
    await web.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
