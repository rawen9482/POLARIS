import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import test from 'node:test';

import {
  createAlieRunner,
  parseAgyStreamLine,
} from '../src/core/alie-bridge.mjs';
import { renderSafeMarkdown } from '../src/ui-shared/views.mjs';
import { createPolarisWebServer } from '../src/web/server.mjs';

function makeMockProc(lines, { exitCode = 0, delayMs = 5 } = {}) {
  const proc = new EventEmitter();
  proc.stdout = new PassThrough();
  proc.stderr = new PassThrough();
  proc.kill = () => {
    proc.emit('close', 143);
  };

  setTimeout(() => {
    for (const line of lines) {
      proc.stdout.write(`${line}\n`);
    }
    proc.stdout.end();
    proc.stderr.end();
    proc.emit('close', exitCode);
  }, delayMs);

  return proc;
}

test('parseAgyStreamLine parses init, tool, text_delta, and result NDJSON events', () => {
  assert.deepEqual(
    parseAgyStreamLine('{"event":"init","conversation_id":"conv-123","init":{"cwd":"/tmp"}}'),
    { type: 'init', conversationId: 'conv-123' },
  );
  assert.deepEqual(
    parseAgyStreamLine(
      '{"event":"step_update","step_update":{"conversation_id":"conv-123","step_type":"tool","tool_name":"polaris_get_schedule","state":"DONE"}}',
    ),
    { type: 'tool', conversationId: 'conv-123', toolName: 'polaris_get_schedule', state: 'DONE' },
  );
  assert.deepEqual(
    parseAgyStreamLine(
      '{"event":"step_update","step_update":{"conversation_id":"conv-123","step_type":"agent_response","state":"ACTIVE","text_delta":"Hello "}}',
    ),
    { type: 'delta', conversationId: 'conv-123', text: 'Hello ', state: 'ACTIVE' },
  );
  assert.deepEqual(
    parseAgyStreamLine(
      '{"event":"result","result":{"conversation_id":"conv-123","status":"SUCCESS","response":"Hello Rawen","duration_seconds":1.4}}',
    ),
    {
      type: 'result',
      conversationId: 'conv-123',
      status: 'SUCCESS',
      response: 'Hello Rawen',
      error: '',
      durationSeconds: 1.4,
    },
  );
  assert.equal(parseAgyStreamLine('non-json log line'), null);
});

test('createAlieRunner streams chunks, passes --conversation, enforces concurrency lock, and redacts secrets', async () => {
  const capturedArgs = [];
  let holdProc = null;

  const runner = createAlieRunner({
    binPath: '/fake/agy',
    knownSecretsProvider: () => ['SUPER_SECRET_TOKEN_XYZ'],
    spawnImpl: (_bin, args) => {
      capturedArgs.push(args);
      if (args.includes('HOLD_TURN')) {
        holdProc = new EventEmitter();
        holdProc.stdout = new PassThrough();
        holdProc.stderr = new PassThrough();
        holdProc.kill = () => holdProc.emit('close', 143);
        return holdProc;
      }
      return makeMockProc([
        JSON.stringify({ event: 'init', conversation_id: 'conv-abc' }),
        JSON.stringify({
          event: 'step_update',
          step_update: { conversation_id: 'conv-abc', step_type: 'tool', tool_name: 'polaris_health', state: 'DONE' },
        }),
        JSON.stringify({
          event: 'step_update',
          step_update: { conversation_id: 'conv-abc', step_type: 'agent_response', state: 'ACTIVE', text_delta: 'OK ' },
        }),
        JSON.stringify({
          event: 'result',
          result: {
            conversation_id: 'conv-abc',
            status: 'SUCCESS',
            response: 'OK secret=SUPER_SECRET_TOKEN_XYZ',
            duration_seconds: 0.9,
          },
        }),
      ]);
    },
  });

  const seen = [];
  const res = await runner.runTurn({
    sessionId: 's1',
    prompt: 'Check health',
    conversationId: 'prev-id',
    onEvent: (ev) => seen.push(ev.type),
  });

  assert.equal(res.ok, true);
  assert.equal(res.conversationId, 'conv-abc');
  assert.deepEqual(res.tools, ['polaris_health']);
  assert.equal(res.response, 'OK secret=[REDACTED]');
  assert.deepEqual(seen, ['init', 'tool', 'delta']);
  assert.ok(capturedArgs[0].includes('--conversation'));
  assert.ok(capturedArgs[0].includes('prev-id'));

  // Test single-flight lock + cancel
  const firstPromise = runner.runTurn({ sessionId: 's2', prompt: 'HOLD_TURN' });
  await assert.rejects(
    () => runner.runTurn({ sessionId: 's3', prompt: 'Concurrent turn' }),
    (err) => err.statusCode === 409,
  );
  runner.cancel();
  const canceled = await firstPromise;
  assert.equal(canceled.ok, false);
  assert.equal(canceled.status, 'CANCELED');
});

test('web server streams SSE for /api/alie/chat, persists multi-turn sessions, and preserves conversationId', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-alie-web-'));
  const receivedCalls = [];

  const mockRunner = {
    getStatus: () => ({ available: true, busy: false, activeSessionId: null }),
    cancel: () => ({ canceled: false }),
    async runTurn({ prompt, conversationId, onEvent }) {
      receivedCalls.push({ prompt, conversationId });
      const cid = conversationId || 'agy-conv-999';
      onEvent({ type: 'init', conversationId: cid });
      onEvent({ type: 'tool', toolName: 'polaris_list_tasks', state: 'DONE' });
      onEvent({ type: 'delta', text: `Reply to: ${prompt}` });
      return {
        ok: true,
        conversationId: cid,
        status: 'SUCCESS',
        response: `Reply to: ${prompt}`,
        error: '',
        tools: ['polaris_list_tasks'],
        durationSeconds: 0.42,
      };
    },
  };

  const srv = createPolarisWebServer({
    dataDir: dir,
    host: '127.0.0.1',
    port: 0,
    apiToken: 'test_token_0123456789abcdef',
    alieRunner: mockRunner,
  });

  const info = await srv.start();
  const base = `http://127.0.0.1:${info.port}`;
  const headers = { Authorization: 'Bearer test_token_0123456789abcdef', 'Content-Type': 'application/json' };

  try {
    // Unauthenticated ping does NOT expose alieAvailable
    const pingAnon = await (await fetch(`${base}/api/ping`)).json();
    assert.equal(pingAnon.authenticated, false);
    assert.equal('alieAvailable' in pingAnon, false);

    // Authenticated ping exposes alieAvailable: true
    const pingAuth = await (await fetch(`${base}/api/ping`, { headers })).json();
    assert.equal(pingAuth.authenticated, true);
    assert.equal(pingAuth.alieAvailable, true);

    // Turn 1
    const r1 = await fetch(`${base}/api/alie/chat`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ prompt: 'Hello ALIE', mode: 'dojo' }),
    });
    assert.equal(r1.status, 200);
    assert.match(r1.headers.get('content-type') || '', /text\/event-stream/);
    const sse1 = await r1.text();
    assert.match(sse1, /event: session/);
    assert.match(sse1, /event: tool/);
    assert.match(sse1, /event: delta/);
    assert.match(sse1, /event: done/);

    // Verify persistence in SQLite
    const listRes = await (await fetch(`${base}/api/alie/sessions`, { headers })).json();
    assert.equal(listRes.sessions.length, 1);
    const sid = listRes.sessions[0].id;
    assert.equal(listRes.sessions[0].agyConversationId, 'agy-conv-999');

    // Turn 2 on same session forwards agyConversationId automatically
    const r2 = await fetch(`${base}/api/alie/chat`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ sessionId: sid, prompt: 'Follow-up question' }),
    });
    assert.equal(r2.status, 200);
    await r2.text();
    assert.equal(receivedCalls[1].conversationId, 'agy-conv-999');

    const fullSession = await (await fetch(`${base}/api/alie/sessions/${sid}`, { headers })).json();
    assert.equal(fullSession.session.messages.length, 4);

    // Delete session cleans up cleanly
    const del = await (await fetch(`${base}/api/alie/sessions/${sid}`, { method: 'DELETE', headers })).json();
    assert.equal(del.deleted, true);
  } finally {
    await srv.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('renderSafeMarkdown escapes raw HTML and formats code, bold, and lists safely', () => {
  const html = renderSafeMarkdown(
    '### Heading\n\n**Bold** and `inline()` with <script>alert(1)</script>\n\n- item 1\n- item 2\n\n```python\nprint("hi")\n```',
  );
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(html, /<h4>Heading<\/h4>/);
  assert.match(html, /<strong>Bold<\/strong>/);
  assert.match(html, /<code>inline\(\)<\/code>/);
  assert.match(html, /<pre><code>print\(&quot;hi&quot;\)/);
});
