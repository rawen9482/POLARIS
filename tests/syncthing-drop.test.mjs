import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  getSyncthingStatus,
  listDropFiles,
  transferFileToDrop,
} from '../src/core/syncthing-drop.mjs';

test('transferFileToDrop copies regular file preserving original and lists it', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-drop-'));
  const srcFile = path.join(dir, 'Les-3.1-Aantekeningen.md');
  const dropDir = path.join(dir, 'POLARIS-Drop');
  try {
    fs.writeFileSync(srcFile, '# Les 3.1\nMQTT & ESP32\n', 'utf8');
    const res = transferFileToDrop(srcFile, { dropDir, subdir: 'Les 3.1' });

    assert.equal(res.ok, true);
    assert.equal(fs.existsSync(srcFile), true); // original preserved
    assert.equal(fs.existsSync(res.destPath), true);
    assert.equal(res.sha256.length, 64);

    const listed = listDropFiles({ dropDir });
    assert.equal(listed.exists, true);
    assert.equal(listed.files.length, 1);
    assert.equal(listed.files[0].relPath, 'Les 3.1/Les-3.1-Aantekeningen.md');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('transferFileToDrop refuses secrets, private keys, and SQLite databases', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-drop-sec-'));
  const dropDir = path.join(dir, 'POLARIS-Drop');
  try {
    for (const bad of ['secrets.json', 'polaris.db', 'id_ed25519_polaris', '.env']) {
      const f = path.join(dir, bad);
      fs.writeFileSync(f, 'secret', 'utf8');
      assert.throws(() => transferFileToDrop(f, { dropDir }), /Refusing to transfer/);
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('getSyncthingStatus returns clean unconfigured status when API key is omitted', async () => {
  const st = await getSyncthingStatus({ apiKey: '' });
  assert.deepEqual(st, { configured: false, reachable: false, peers: [] });
});
