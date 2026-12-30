import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

import { setRemoteServerConfig } from '../src/core/secrets.mjs';
import { createPolarisWebServer } from '../src/web/server.mjs';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const serverBundlePath = path.join(rootDir, 'dist', 'mcp-server.mjs');

test('web server enforces token/cookie auth, serves PWA assets with CSP, and supports full API', async () => {
  const serverDir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-test-web-'));
  const web = createPolarisWebServer({
    dataDir: serverDir,
    host: '127.0.0.1',
    port: 0,
  });

  try {
    const { port } = await web.start();
    const base = `http://127.0.0.1:${port}`;
    const token = web.tokenInfo.token;

    // 1. Unauthenticated API calls must fail with 401
    const unauth = await fetch(`${base}/api/dashboard`);
    assert.equal(unauth.status, 401);

    // 2. PWA shell & manifest serve cleanly with security headers
    const indexRes = await fetch(`${base}/`);
    assert.equal(indexRes.status, 200);
    assert.equal(indexRes.headers.get('x-frame-options'), 'SAMEORIGIN');
    assert.ok(indexRes.headers.get('content-security-policy').includes("default-src 'self'"));
    assert.ok(indexRes.headers.get('content-security-policy').includes("frame-src 'self'"));

    const manifestRes = await fetch(`${base}/manifest.webmanifest`);
    assert.equal(manifestRes.status, 200);
    const manifest = await manifestRes.json();
    assert.equal(manifest.short_name, 'POLARIS');

    // 3. Invalid login rejected
    const badLogin = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: 'wrong-token-value-12345' }),
    });
    assert.equal(badLogin.status, 401);

    // 4. Valid login returns HttpOnly cookie usable for subsequent API requests
    const goodLogin = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    });
    assert.equal(goodLogin.status, 200);
    const cookieHeader = goodLogin.headers.get('set-cookie');
    assert.ok(cookieHeader && cookieHeader.includes('HttpOnly') && cookieHeader.includes('SameSite=Strict'));
    const cookiePair = cookieHeader.split(';')[0];

    const dashRes = await fetch(`${base}/api/dashboard`, {
      headers: { Cookie: cookiePair },
    });
    assert.equal(dashRes.status, 200);
    const dashData = await dashRes.json();
    assert.ok(dashData.dashboard.todayDate);

    // 5. Create result & task via cookie session
    const rPost = await fetch(`${base}/api/school/results`, {
      method: 'POST',
      headers: { Cookie: cookiePair, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: 'DP23',
        category: 'datapunt',
        courseBlock: 'Hardware Interfacing',
        title: 'TO & Testplan',
        overallStatus: 'In progress',
      }),
    });
    assert.equal(rPost.status, 200);

    const rList = await (await fetch(`${base}/api/school/results`, { headers: { Cookie: cookiePair } })).json();
    assert.equal(rList.results.length, 1);
    assert.equal(rList.results[0].code, 'DP23');
  } finally {
    await web.close();
    fs.rmSync(serverDir, { recursive: true, force: true });
  }
});

test('bundled MCP server in remote mode syncs bidirectionally with POLARIS web server', async () => {
  assert.ok(fs.existsSync(serverBundlePath), 'Run `node scripts/build.mjs` first.');

  const serverDir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-test-rserver-'));
  const clientDir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-test-rclient-'));

  const web = createPolarisWebServer({
    dataDir: serverDir,
    host: '127.0.0.1',
    port: 0,
  });

  let mcpClient;
  try {
    const { port } = await web.start();
    const base = `http://127.0.0.1:${port}`;
    const token = web.tokenInfo.token;

    // Configure client dataDir to proxy to the web server
    setRemoteServerConfig(clientDir, { url: base, token });

    const transport = new StdioClientTransport({
      command: process.execPath,
      args: [serverBundlePath, `--data-dir=${clientDir}`],
    });
    mcpClient = new Client({ name: 'polaris-remote-test', version: '0.1.0' });
    await mcpClient.connect(transport);

    // 1. Health check reports REMOTE mode
    const health = await mcpClient.callTool({ name: 'polaris_health', arguments: {} });
    assert.equal(health.structuredContent.mode, 'remote');
    assert.equal(health.structuredContent.ok, true);

    // 2. Create task via Antigravity MCP -> instantly visible on Web Server (iPhone)
    const created = await mcpClient.callTool({
      name: 'polaris_upsert_task',
      arguments: { title: 'Cross-device sync task', priority: 'P1' },
    });
    const taskId = created.structuredContent.task.id;

    const webTasks = await (
      await fetch(`${base}/api/tasks?includeDone=true`, {
        headers: { Authorization: `Bearer ${token}` },
      })
    ).json();
    assert.ok(webTasks.tasks.some((t) => t.id === taskId && t.title === 'Cross-device sync task'));

    // 3. Complete task from Web Server (iPhone) -> instantly visible via MCP (ALIE)
    const compResp = await fetch(`${base}/api/tasks/${taskId}/complete`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(compResp.status, 200);

    const mcpTasks = await mcpClient.callTool({
      name: 'polaris_list_tasks',
      arguments: { includeDone: true },
    });
    const found = mcpTasks.structuredContent.tasks.find((t) => t.id === taskId);
    assert.equal(found.status, 'done');
  } finally {
    if (mcpClient) await mcpClient.close();
    await web.close();
    fs.rmSync(serverDir, { recursive: true, force: true });
    fs.rmSync(clientDir, { recursive: true, force: true });
  }
});
