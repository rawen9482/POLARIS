import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { openDatabase } from '../src/core/db.mjs';
import { buildFtsQuery } from '../src/core/fts.mjs';
import { getSchedule, syncWindesheimTimetable } from '../src/core/ical-sync.mjs';
import { PolarisRemoteClient } from '../src/core/remote-client.mjs';
import { scanSchoolDocuments, searchSchoolDocuments } from '../src/core/school-indexer.mjs';
import { setTimetableUrl } from '../src/core/secrets.mjs';
import { getHomeDashboard } from '../src/core/services/dashboard.mjs';
import {
  discoverWorkspaceProjects,
  listProjects,
  logProjectDecision,
  upsertProject,
} from '../src/core/services/projects.mjs';
import { upsertSchoolResult } from '../src/core/services/results.mjs';
import { computeNextDueIso, upsertTask } from '../src/core/services/tasks.mjs';
import { upsertMastery } from '../src/core/services/vault.mjs';
import { logActivity, pruneAuditHistory, recordSyncRun } from '../src/core/sync-log.mjs';
import { createPolarisWebServer } from '../src/web/server.mjs';

test('discoverWorkspaceProjects excludes School, POLARIS-Drop, and Sync folders and validates project fields', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-opt-proj-'));
  const ws = path.join(dir, 'ws');
  fs.mkdirSync(path.join(ws, 'POLARIS'), { recursive: true });
  fs.mkdirSync(path.join(ws, 'Python'), { recursive: true });
  fs.mkdirSync(path.join(ws, 'School'), { recursive: true });
  fs.mkdirSync(path.join(ws, 'POLARIS-Drop'), { recursive: true });
  fs.mkdirSync(path.join(ws, 'Sync'), { recursive: true });
  fs.mkdirSync(path.join(ws, 'Systemprompt'), { recursive: true });

  const db = openDatabase('', { memory: true });
  try {
    const res = discoverWorkspaceProjects(db, { workspaceRoot: ws });
    assert.equal(res.discovered, 2);
    const ids = listProjects(db).map((p) => p.id).sort();
    assert.deepEqual(ids, ['polaris', 'python']);

    assert.throws(() => upsertProject(db, { name: 'Bad', status: 'bogus' }), /Invalid project status/);
    assert.throws(() => upsertProject(db, { name: 'Bad', priority: 'P9' }), /Invalid project priority/);

    // Verify batched hydration (openTasks, doneTasks, decisions) across multiple projects
    upsertTask(db, { title: 'P1 open', projectId: 'polaris', status: 'todo' });
    upsertTask(db, { title: 'P1 done', projectId: 'polaris', status: 'done' });
    upsertTask(db, { title: 'Py open', projectId: 'python', status: 'in_progress' });
    logProjectDecision(db, { projectId: 'polaris', decision: 'Use SQLite WAL' });

    const hydrated = listProjects(db);
    const polaris = hydrated.find((p) => p.id === 'polaris');
    const python = hydrated.find((p) => p.id === 'python');
    assert.equal(polaris.openTasks, 1);
    assert.equal(polaris.doneTasks, 1);
    assert.equal(polaris.decisions.length, 1);
    assert.equal(python.openTasks, 1);
    assert.equal(python.doneTasks, 0);
    assert.equal(python.decisions.length, 0);
  } finally {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('computeNextDueIso advances deeply overdue recurring tasks into the future instead of the past', () => {
  const now = new Date('2026-12-21T12:00:00Z'); // Monday
  // Overdue by 11 days: daily next should be tomorrow (2026-12-22), never 2026-12-11
  assert.equal(
    computeNextDueIso('2026-12-10T09:00:00+01:00', 'daily', now),
    '2026-12-22T09:00:00+01:00',
  );
  // Overdue by 20 days: weekly next should be +7d from today (2026-12-28)
  assert.equal(
    computeNextDueIso('2026-12-01T18:00:00+01:00', 'weekly', now),
    '2026-12-28T18:00:00+01:00',
  );
  // Future due date still advances from the due date cleanly
  assert.equal(
    computeNextDueIso('2026-12-24T09:00:00+01:00', 'daily', now),
    '2026-12-25T09:00:00+01:00',
  );
});

test('upsertSchoolResult rejects non-object scores payloads cleanly', () => {
  const db = openDatabase('', { memory: true });
  try {
    assert.throws(
      () => upsertSchoolResult(db, { code: 'KM5', category: 'kennismeting', title: 'KM5', scores: ['bad'] }),
      /JSON object/,
    );
    assert.throws(
      () => upsertSchoolResult(db, { code: 'KM5', category: 'kennismeting', title: 'KM5', scores: null }),
      /JSON object/,
    );
  } finally {
    db.close();
  }
});

test('syncWindesheimTimetable deduplicates concurrent calls via single-flight lock and getSchedule clamps inputs', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-opt-ical-'));
  const db = openDatabase(dir);
  try {
    setTimetableUrl(dir, 'https://ical.windesheim.nl/api/Rooster-v10?key=single-flight-secret-key-1234');
    const sampleIcs = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      'UID:1',
      'DTSTART;TZID=Europe/Amsterdam:20270112T090000',
      'DTEND;TZID=Europe/Amsterdam:20270112T103000',
      'SUMMARY:Les 3.1 Hardware Interfacing',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    let fetchCalls = 0;
    const slowFetch = async () => {
      fetchCalls += 1;
      await new Promise((r) => setTimeout(r, 40));
      return new Response(sampleIcs, { status: 200 });
    };

    const [r1, r2, r3] = await Promise.all([
      syncWindesheimTimetable(db, dir, { fetchImpl: slowFetch }),
      syncWindesheimTimetable(db, dir, { fetchImpl: slowFetch }),
      syncWindesheimTimetable(db, dir, { fetchImpl: slowFetch }),
    ]);

    assert.equal(fetchCalls, 1, 'Expected only one HTTP fetch for 3 concurrent sync calls');
    assert.equal(r1.ok, true);
    assert.equal(r2.ok, true);
    assert.equal(r3.ok, true);

    // Invalid days and fromDate never throw RangeError
    const clamped = getSchedule(db, { fromDate: 'invalid-date', days: 999999 });
    assert.ok(Array.isArray(clamped));
    const exactDay = getSchedule(db, { fromDate: '2027-01-12', toDate: '2027-01-12' });
    assert.equal(exactDay.length, 1);
    assert.equal(exactDay[0].summary, 'Les 3.1 Hardware Interfacing');
  } finally {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('buildFtsQuery safely quotes FTS5 operators, hyphens, symbols, and NUL bytes', () => {
  assert.equal(buildFtsQuery('DP-23 NOT C++'), '"DP-23"* AND "NOT"* AND "C++"*');
  assert.equal(buildFtsQuery('*** "" () : ^ ~ \0'), '');
  assert.equal(buildFtsQuery('  MQTT   broker  '), '"MQTT"* AND "broker"*');
  // Token cap prevents pathological FTS queries
  const many = Array.from({ length: 20 }, (_, i) => `tok${i}`).join(' ');
  assert.equal(buildFtsQuery(many).split(' AND ').length, 12);
});

test('searchSchoolDocuments page-scoped duplicate detection and includeBlocks=false option work accurately', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-opt-docs-'));
  const rootA = path.join(dir, 'RootA');
  fs.mkdirSync(rootA, { recursive: true });
  fs.writeFileSync(path.join(rootA, 'dup1.txt'), 'identical payload', 'utf8');
  fs.writeFileSync(path.join(rootA, 'dup2.txt'), 'identical payload', 'utf8');
  fs.writeFileSync(path.join(rootA, 'unique-mqtt.txt'), 'unique mqtt notes', 'utf8');

  const db = openDatabase('', { memory: true });
  try {
    scanSchoolDocuments(db, { roots: [{ name: 'Brightspace Mirror', path: rootA }] });

    const withBlocks = searchSchoolDocuments(db, { query: 'dup', includeBlocks: true });
    assert.equal(withBlocks.documents.length, 2);
    assert.equal(withBlocks.documents.every((d) => d.isDuplicateContent), true);
    assert.ok(withBlocks.blocks.length > 0);

    const noBlocks = searchSchoolDocuments(db, { query: 'unique', includeBlocks: false });
    assert.equal(noBlocks.documents.length, 1);
    assert.equal(noBlocks.documents[0].isDuplicateContent, false);
    assert.deepEqual(noBlocks.blocks, []);
  } finally {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('getHomeDashboard embeds latestKennismeting and inRepairMastery to avoid extra Home roundtrips', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-opt-dash-'));
  const db = openDatabase('', { memory: true });
  try {
    upsertSchoolResult(db, {
      code: 'KM5',
      category: 'kennismeting',
      courseBlock: 'Infrastructuur',
      title: 'Kennismeting 5',
      overallStatus: 'Op niveau',
      scores: { Analyseren: { score: '12/14', level: 'Boven niveau' } },
      sortOrder: 5,
    });
    upsertMastery(db, {
      topic: 'CIDR Subnetting',
      course: 'Infrastructuur',
      state: 'In Repair',
      evidenceNotes: 'Working through /26 examples',
    });

    const dash = getHomeDashboard(db, dir);
    assert.equal(dash.latestKennismeting?.code, 'KM5');
    assert.equal(dash.inRepairMastery.length, 1);
    assert.equal(dash.inRepairMastery[0].topic, 'CIDR Subnetting');
  } finally {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('pruneAuditHistory retains newest N sync_runs and activity_log entries', () => {
  const db = openDatabase('', { memory: true });
  try {
    for (let i = 0; i < 15; i += 1) {
      recordSyncRun(db, { source: 'windesheim_ical', status: 'ok', addedCount: i });
      logActivity(db, { category: 'sync', action: 'test', summary: `Entry ${i}` });
    }
    const res = pruneAuditHistory(db, { maxSyncRuns: 5, maxActivityLogs: 7 });
    assert.equal(res.prunedSyncRuns, 10);
    assert.equal(res.prunedActivityLogs, 8);
    assert.equal(db.prepare('SELECT COUNT(*) c FROM sync_runs').get().c, 5);
    assert.equal(db.prepare('SELECT COUNT(*) c FROM activity_log').get().c, 7);
  } finally {
    db.close();
  }
});

test('PolarisRemoteClient retries transient GET network failure once, preserves cause.code, and never retries POST', async () => {
  let getCalls = 0;
  const flakyGetFetch = async () => {
    getCalls += 1;
    if (getCalls === 1) {
      const err = new TypeError('fetch failed');
      err.cause = { code: 'ECONNRESET' };
      throw err;
    }
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  };

  const client = new PolarisRemoteClient({
    url: 'http://127.0.0.1:4310',
    token: 'test-token-1234567890abcdef',
    fetchImpl: flakyGetFetch,
    retryDelayMs: 5,
  });
  const res = await client.request('GET', '/api/health');
  assert.equal(res.ok, true);
  assert.equal(getCalls, 2);

  let postCalls = 0;
  const failingPostFetch = async () => {
    postCalls += 1;
    const err = new TypeError('fetch failed');
    err.cause = { code: 'ECONNREFUSED' };
    throw err;
  };
  const postClient = new PolarisRemoteClient({
    url: 'http://127.0.0.1:4310',
    token: 'test-token-1234567890abcdef',
    fetchImpl: failingPostFetch,
    retryDelayMs: 5,
  });
  await assert.rejects(
    () => postClient.request('POST', '/api/tasks', { body: { title: 'No dupes' } }),
    /ECONNREFUSED/,
  );
  assert.equal(postCalls, 1, 'POST must not be retried automatically');
});

test('web server enforces login rate limit, returns 304 on matching ETag, and handles malformed % encoding cleanly', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-opt-web-'));
  const token = 'rate-limit-test-token-1234567890';
  const srv = createPolarisWebServer({
    dataDir: dir,
    host: '127.0.0.1',
    port: 0,
    apiToken: token,
    memoryDb: true,
    loginRateLimit: { maxFailures: 3, windowMs: 60000 },
  });

  const info = await srv.start();
  const base = `http://${info.host}:${info.port}`;

  try {
    // 1. Static asset ETag + 304 Not Modified
    const rCss1 = await fetch(`${base}/styles.css`);
    assert.equal(rCss1.status, 200);
    const etag = rCss1.headers.get('etag');
    assert.ok(etag && etag.startsWith('W/"'));
    const rCss2 = await fetch(`${base}/styles.css`, { headers: { 'If-None-Match': etag } });
    assert.equal(rCss2.status, 304);

    // 2. Malformed percent-encoding in route param & cookie returns clean 400 / never crashes server
    const rBadParam = await fetch(`${base}/api/projects/%E0%A4%A`, {
      headers: { Authorization: `Bearer ${token}`, Cookie: 'bad=%ZZ' },
    });
    assert.equal(rBadParam.status, 400);
    const badBody = await rBadParam.json();
    assert.match(badBody.error, /Invalid URL encoding/i);

    // 3. Login rate limiting: 3 failures -> 4th attempt blocked with 429 + Retry-After
    for (let i = 0; i < 3; i += 1) {
      const rFail = await fetch(`${base}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': '10.0.0.99' },
        body: JSON.stringify({ token: 'wrong-token' }),
      });
      assert.equal(rFail.status, 401);
    }
    const rBlocked = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': '10.0.0.99' },
      body: JSON.stringify({ token }),
    });
    assert.equal(rBlocked.status, 429);
    assert.ok(Number(rBlocked.headers.get('retry-after')) >= 1);

    // Different client IP can still authenticate and clears its counter on success
    const rOk = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': '10.0.0.100' },
      body: JSON.stringify({ token }),
    });
    assert.equal(rOk.status, 200);
  } finally {
    await srv.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
