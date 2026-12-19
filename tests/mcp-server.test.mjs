import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const serverBundlePath = path.join(rootDir, 'dist', 'mcp-server.mjs');

test('bundled MCP server responds over stdio with valid MCP App resource and tools', async () => {
  assert.ok(
    fs.existsSync(serverBundlePath),
    'Run `node scripts/build.mjs` before running MCP integration tests.',
  );

  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-test-mcp-'));
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [serverBundlePath, `--data-dir=${dataDir}`],
  });
  const client = new Client({ name: 'polaris-test-client', version: '0.1.0' });

  try {
    await client.connect(transport);

    const toolsRes = await client.listTools();
    const names = toolsRes.tools.map((t) => t.name);
    assert.ok(names.includes('polaris_open_dashboard'));
    assert.ok(names.includes('polaris_health'));
    assert.ok(names.includes('polaris_sync_timetable'));
    assert.ok(names.includes('polaris_app_set_timetable_url'));

    const openTool = toolsRes.tools.find((t) => t.name === 'polaris_open_dashboard');
    assert.equal(openTool._meta?.ui?.resourceUri, 'ui://polaris/app.html');
    const entrypoints = openTool._meta?.['com.google.antigravity/ui']?.entrypoints || [];
    assert.ok(entrypoints.some((e) => e.type === 'aux_pane'));
    assert.ok(entrypoints.some((e) => e.type === 'global'));

    const secretTool = toolsRes.tools.find((t) => t.name === 'polaris_app_set_timetable_url');
    assert.deepEqual(secretTool._meta?.ui?.visibility, ['app']);

    // Verify UI HTML resource MIME type, CSP cleanliness, and bundle size
    const resList = await client.listResources();
    assert.ok(resList.resources.some((r) => r.uri === 'ui://polaris/app.html'));

    const uiRes = await client.readResource({ uri: 'ui://polaris/app.html' });
    const content = uiRes.contents[0];
    assert.equal(content.mimeType, 'text/html;profile=mcp-app');
    assert.ok(content.text.includes('<!doctype html>'));
    assert.ok(Buffer.byteLength(content.text, 'utf8') < 2 * 1024 * 1024);
    assert.ok(!/<script[^>]+src=["']https?:/i.test(content.text), 'UI bundle must not reference external CDN scripts');

    // Call polaris_health and polaris_open_dashboard({}) as Antigravity entrypoints do
    const health = await client.callTool({ name: 'polaris_health', arguments: {} });
    assert.equal(health.isError, undefined);
    assert.equal(health.structuredContent.ok, true);

    const dash = await client.callTool({ name: 'polaris_open_dashboard', arguments: {} });
    assert.equal(dash.isError, undefined);
    assert.equal(dash.structuredContent.tab, 'home');

    // End-to-end task creation + completion via MCP
    const created = await client.callTool({
      name: 'polaris_upsert_task',
      arguments: { title: 'Test MCP task', priority: 'P1' },
    });
    const taskId = created.structuredContent.task.id;
    const completed = await client.callTool({
      name: 'polaris_complete_task',
      arguments: { id: taskId },
    });
    assert.equal(completed.structuredContent.completed.status, 'done');
  } finally {
    await client.close();
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});
