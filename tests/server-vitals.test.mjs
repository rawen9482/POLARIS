import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { getServerVitals } from '../src/core/server-vitals.mjs';
import { createPolarisWebServer } from '../src/web/server.mjs';

test('getServerVitals returns real host stats without fabricated service flags', () => {
  const v = getServerVitals();
  assert.equal(typeof v.hostname, 'string');
  assert.ok(v.hostname.length > 0);
  assert.ok(v.memory.totalBytes > 0);
  assert.ok(v.memory.usedBytes >= 0);
  assert.ok(v.cpuCount >= 1);
  assert.equal(v.loadAvg.length, 3);
  assert.ok(v.uptimeSeconds >= 0);
  if (process.platform === 'linux') {
    assert.ok(v.services && typeof v.services.polarisWeb === 'string');
  } else {
    assert.equal(v.services, null);
  }
});

test('GET /api/system/vitals requires auth and returns live vitals JSON', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-vitals-'));
  const srv = createPolarisWebServer({
    dataDir: dir,
    host: '127.0.0.1',
    port: 0,
    apiToken: 'vitals_token_0123456789abcdef',
  });
  const info = await srv.start();
  const base = `http://127.0.0.1:${info.port}`;
  try {
    const anon = await fetch(`${base}/api/system/vitals`);
    assert.equal(anon.status, 401);

    const auth = await fetch(`${base}/api/system/vitals`, {
      headers: { Authorization: 'Bearer vitals_token_0123456789abcdef' },
    });
    assert.equal(auth.status, 200);
    const data = await auth.json();
    assert.equal(data.ok, true);
    assert.equal(typeof data.vitals.hostname, 'string');
    assert.ok(data.vitals.memory.totalBytes > 0);
  } finally {
    await srv.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
