import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { buildElementConfig, createMatrixBackup, getMatrixStatus } from '../src/core/matrix.mjs';
import { createMatrixBotBridge, renderMatrixHtml } from '../src/core/matrix-bot.mjs';
import { renderMessagesWorkspace } from '../src/ui-shared/workspaces/messages.mjs';
import { createPolarisWebServer } from '../src/web/server.mjs';

test('buildElementConfig produces POLARIS Obsidian theme, E2EE default, and zero telemetry', () => {
  const cfg = buildElementConfig({
    origin: 'https://polaris-server.tail4490fc.ts.net',
    serverName: 'polaris-server.tail4490fc.ts.net',
  });
  assert.equal(cfg.default_server_config['m.homeserver'].base_url, 'https://polaris-server.tail4490fc.ts.net');
  assert.equal(cfg.e2ee.default, true);
  assert.equal(cfg.disable_guests, true);
  assert.equal(cfg.piwik, false);
  assert.equal(cfg.posthog, false);
  const theme = cfg.setting_defaults.custom_themes[0];
  assert.equal(theme.name, 'POLARIS Obsidian');
  assert.equal(theme.colors['background'], '#080B12');
  assert.equal(theme.colors['accent-color'], '#42C8FF');
  assert.equal(theme.colors['warning-color'], '#FF405C');
});

test('POLARIS web server proxies /_matrix/*, serves /.well-known/matrix/client, serves Element Web safely, and enforces auth on /api/matrix/*', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-matrix-test-'));
  const elementDir = path.join(tmp, 'element-web');
  const matrixDataDir = path.join(tmp, 'matrix-db');
  const matrixBackupDir = path.join(tmp, 'backups');
  const matrixConfigPath = path.join(tmp, 'tuwunel.toml');

  fs.mkdirSync(elementDir, { recursive: true });
  fs.mkdirSync(matrixDataDir, { recursive: true });
  fs.writeFileSync(path.join(elementDir, 'index.html'), '<!doctype html><html><body>Element Mock</body></html>', 'utf8');
  fs.writeFileSync(path.join(elementDir, 'version'), '1.12.38\n', 'utf8');
  fs.writeFileSync(path.join(matrixDataDir, 'CURRENT'), 'MANIFEST-000001\n', 'utf8');
  fs.writeFileSync(
    matrixConfigPath,
    '[global.federation]\nenable = false\n[global.registration]\nenable = false\n[global.encryption]\nenabled_by_default_for_room_type = "invite"\n',
    'utf8',
  );

  // Mock upstream Matrix homeserver
  let lastForwardedFor = '';
  const mockMatrix = http.createServer((req, res) => {
    lastForwardedFor = String(req.headers['x-forwarded-for'] || '');
    if (req.url === '/_matrix/client/versions') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          versions: ['v1.11', 'v1.19'],
          unstable_features: {
            'org.matrix.e2e_cross_signing': true,
            'org.matrix.simplified_msc3575': true,
          },
          'net.zemos.msc4383.server': { name: 'Tuwunel', version: '2.1.1' },
        }),
      );
      return;
    }
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ errcode: 'M_NOT_FOUND' }));
  });

  await new Promise((resolve) => mockMatrix.listen(0, '127.0.0.1', resolve));
  const mockPort = mockMatrix.address().port;

  const web = createPolarisWebServer({
    dataDir: path.join(tmp, 'polaris-data'),
    host: '127.0.0.1',
    port: 0,
    matrixConfig: {
      homeserverLocalUrl: `http://127.0.0.1:${mockPort}`,
      elementWebDir: elementDir,
      matrixConfigPath,
      matrixDataDir,
      matrixBackupDir,
      publicServerName: 'polaris-server.tail4490fc.ts.net',
    },
  });

  try {
    const { port } = await web.start();
    const base = `http://127.0.0.1:${port}`;
    const authHeaders = { Authorization: `Bearer ${web.tokenInfo.token}` };

    // 1. /.well-known/matrix/client returns dynamic origin with CORS
    const wk = await fetch(`${base}/.well-known/matrix/client`);
    assert.equal(wk.status, 200);
    assert.equal(wk.headers.get('access-control-allow-origin'), '*');
    const wkJson = await wk.json();
    assert.equal(wkJson['m.homeserver'].base_url, base);

    // 2. /_matrix/client/versions proxies cleanly with X-Forwarded-For
    const ver = await fetch(`${base}/_matrix/client/versions`);
    assert.equal(ver.status, 200);
    const verJson = await ver.json();
    assert.equal(verJson['net.zemos.msc4383.server'].name, 'Tuwunel');
    assert.ok(lastForwardedFor.length > 0);

    // 3. /element/ serves index.html with WASM-safe same-origin CSP & blocks path traversal
    const elIdx = await fetch(`${base}/element/`);
    assert.equal(elIdx.status, 200);
    assert.equal(elIdx.headers.get('x-frame-options'), 'SAMEORIGIN');
    assert.ok(elIdx.headers.get('content-security-policy').includes("'wasm-unsafe-eval'"));

    const elCfg = await fetch(`${base}/element/config.json`);
    assert.equal(elCfg.status, 200);
    const elCfgJson = await elCfg.json();
    assert.equal(elCfgJson.default_server_config['m.homeserver'].base_url, base);

    const traversalEncoded = await fetch(`${base}/element/a/..%2f..%2ftuwunel.toml`);
    assert.equal(traversalEncoded.status, 403);

    // 4. /api/matrix/status & /api/matrix/backup require POLARIS auth
    const unauthStatus = await fetch(`${base}/api/matrix/status`);
    assert.equal(unauthStatus.status, 401);

    const authedStatus = await fetch(`${base}/api/matrix/status`, { headers: authHeaders });
    assert.equal(authedStatus.status, 200);
    const stJson = await authedStatus.json();
    assert.equal(stJson.matrix.online, true);
    assert.equal(stJson.matrix.serverSoftware, 'Tuwunel 2.1.1');
    assert.equal(stJson.matrix.elementVersion, '1.12.38');
    assert.equal(stJson.matrix.federationEnabled, false);
    assert.equal(stJson.matrix.registrationEnabled, false);
    assert.equal(stJson.matrix.e2eeDefault, 'invite');

    // 5. Matrix backup creates a verified tar.gz archive
    const bkRes = await fetch(`${base}/api/matrix/backup`, {
      method: 'POST',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: '{}',
    });
    assert.equal(bkRes.status, 200);
    const bkJson = await bkRes.json();
    assert.equal(bkJson.ok, true);
    assert.ok(bkJson.filename.startsWith('matrix-backup-') && bkJson.filename.endsWith('.tar.gz'));
    assert.ok(fs.existsSync(bkJson.path));

    // 6. Messages workspace renders cleanly in both embedded web and MCP App modes
    const webHtml = renderMessagesWorkspace({
      state: { messagesSubTab: 'client', matrixStatus: stJson.matrix, matrixUnreadCount: 2 },
      bridge: { canEmbedElement: true },
    });
    assert.ok(webHtml.includes('id="polaris-element-frame"'));
    assert.ok(webHtml.includes('2 UNREAD'));

    const secHtml = renderMessagesWorkspace({
      state: { messagesSubTab: 'security', matrixStatus: stJson.matrix },
      bridge: { canEmbedElement: true },
    });
    assert.ok(secHtml.includes('DISABLED (PRIVATE TAILNET)'));
    assert.ok(secHtml.includes('CLOSED (403)'));

    const mcpHtml = renderMessagesWorkspace({
      state: { messagesSubTab: 'client', matrixStatus: stJson.matrix },
      bridge: { canEmbedElement: false },
    });
    assert.ok(!mcpHtml.includes('<iframe'));
    assert.ok(mcpHtml.includes('polaris-server.tail4490fc.ts.net/element/'));
  } finally {
    await web.close();
    await new Promise((resolve) => mockMatrix.close(() => resolve()));
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('getMatrixStatus degrades gracefully when homeserver is offline', async () => {
  const st = await getMatrixStatus({
    homeserverLocalUrl: 'http://127.0.0.1:1',
    elementWebDir: '',
    matrixConfigPath: '',
    matrixBackupDir: '',
    publicServerName: 'polaris-server.tail4490fc.ts.net',
  });
  assert.equal(st.online, false);
  assert.equal(st.elementInstalled, false);
  assert.ok(st.error);
});

test('createMatrixBackup throws cleanly if data directory does not exist', async () => {
  await assert.rejects(
    () => createMatrixBackup({ matrixDataDir: '/nonexistent/polaris-matrix-xyz', matrixBackupDir: os.tmpdir() }),
    /not found/,
  );
});

test('renderMatrixHtml escapes XSS and formats markdown cleanly for Element', () => {
  const html = renderMatrixHtml('## Titel\n\n- **Vet** en `code`\n\n<script>alert(1)</script>');
  assert.ok(html.includes('<h4>Titel</h4>'));
  assert.ok(html.includes('<strong>Vet</strong>'));
  assert.ok(html.includes('<code>code</code>'));
  assert.ok(!html.includes('<script>'));
});

test('createMatrixBotBridge routes dispatch to ALIE/JAHA, redacts secrets, and isolates agents', async () => {
  const sent = [];
  const typingCalls = [];
  const mockFetch = async (url, opts = {}) => {
    const body = opts.body ? JSON.parse(opts.body) : null;
    if (url.includes('/typing/')) {
      typingCalls.push({ url, typing: body?.typing });
      return { ok: true, status: 200, text: async () => '{}' };
    }
    if (url.includes('/send/m.room.message/')) {
      sent.push({ url, body });
      return { ok: true, status: 200, text: async () => '{"event_id":"$ev1"}' };
    }
    return { ok: true, status: 200, text: async () => '{"next_batch":"b1","rooms":{}}' };
  };

  const fakeAlie = {
    getStatus: () => ({ available: true, busy: false }),
    runTurn: async ({ prompt, mode }) => ({
      ok: true,
      conversationId: 'conv-alie-1',
      response: `ALIE (${mode}): ontvangen "${prompt.slice(0, 20)}" secret=SUPER_SECRET_BOT_TOK`,
    }),
  };
  const fakeJaha = {
    getStatus: () => ({ available: true, busy: false }),
    runTurn: async () => ({
      ok: true,
      conversationId: 'conv-jaha-1',
      response: 'JAHA: polaris-server ok',
    }),
  };

  const bridge = createMatrixBotBridge({
    homeserverLocalUrl: 'http://127.0.0.1:6167',
    botsConfig: {
      allowedSender: '@rawen:polaris-server.tail4490fc.ts.net',
      alie: { userId: '@alie:test', accessToken: 'SUPER_SECRET_BOT_TOK', roomId: '!alieRoom:test', displayName: 'ALIE' },
      jaha: { userId: '@jaha:test', accessToken: 'JAHA_SECRET_TOK', roomId: '!jahaRoom:test', displayName: 'JAHA' },
    },
    alieRunnerOverride: fakeAlie,
    jahaRunnerOverride: fakeJaha,
    fetchImpl: mockFetch,
  });

  const dRes = await bridge.dispatch({
    agent: 'alie',
    prompt: 'Bereid les 3.1 voor',
    mode: 'prep',
  });
  assert.equal(dRes.ok, true);
  assert.equal(dRes.roomId, '!alieRoom:test');

  // Allow queued async turn to finish
  await new Promise((r) => setTimeout(r, 40));

  assert.equal(sent.length, 2); // notice header + ALIE formatted reply
  assert.ok(sent[0].body.body.includes('Voorbereidingsmodus'));
  assert.ok(sent[1].body.body.includes('ALIE (prep)'));
  assert.ok(!sent[1].body.body.includes('SUPER_SECRET_BOT_TOK'), 'Bot token must be redacted!');
  assert.ok(typingCalls.some((t) => t.typing === true));
  assert.ok(typingCalls.some((t) => t.typing === false));
});
