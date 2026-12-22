import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { openDatabase } from '../src/core/db.mjs';
import { setTimetableUrl } from '../src/core/secrets.mjs';
import {
  deleteProject,
  discoverWorkspaceProjects,
  getProject,
  logProjectDecision,
  upsertProject,
} from '../src/core/services/projects.mjs';
import { completeTask, computeNextDueIso, listTasks, upsertTask } from '../src/core/services/tasks.mjs';
import {
  exportSnapshot,
  listMastery,
  listNotes,
  upsertMastery,
  upsertNote,
} from '../src/core/services/vault.mjs';
import { listSchoolResults, upsertSchoolResult } from '../src/core/services/results.mjs';

test('projects discovery seeds folders without clobbering user updates and logs decisions', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-test-proj-'));
  const db = openDatabase(dir);
  try {
    const ws = path.join(dir, 'ws');
    fs.mkdirSync(path.join(ws, 'AnimeRPG'), { recursive: true });
    fs.writeFileSync(path.join(ws, 'AnimeRPG', 'README.md'), '# AnimeRPG', 'utf8');
    fs.mkdirSync(path.join(ws, 'Brightspace Mirror'), { recursive: true });

    const r1 = discoverWorkspaceProjects(db, { workspaceRoot: ws });
    assert.equal(r1.discovered, 1);
    assert.equal(r1.added, 1);

    upsertProject(db, { id: 'animerpg', priority: 'P1', nextStep: 'Build Unity scene', blocker: 'Needs art' });
    logProjectDecision(db, {
      projectId: 'animerpg',
      decision: 'Keep simulation headless in netstandard2.1',
      rationale: 'Fast deterministic NUnit tests',
      rejectedAlternatives: 'MonoBehaviour-coupled logic',
    });

    // Re-running discovery keeps user-managed priority/nextStep/blocker
    discoverWorkspaceProjects(db, { workspaceRoot: ws });
    const proj = getProject(db, 'animerpg');
    assert.equal(proj.priority, 'P1');
    assert.equal(proj.nextStep, 'Build Unity scene');
    assert.equal(proj.decisions.length, 1);

    // Deleting a project adds it to ignored_project_ids so re-discovery won't bring it back
    const del = deleteProject(db, 'animerpg', { ignoreFutureDiscovery: true });
    assert.equal(del.deleted, true);
    assert.equal(getProject(db, 'animerpg'), null);
    const r2 = discoverWorkspaceProjects(db, { workspaceRoot: ws });
    assert.equal(r2.added, 0);
    assert.equal(getProject(db, 'animerpg'), null);
  } finally {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('tasks recurrence computes weekdays skipping weekend and creates next task on complete', () => {
  // 2026-12-18 is Friday -> next weekday is Monday 2026-12-21 (pinned reference clock avoids date rot)
  const refFri = new Date('2026-12-18T12:00:00+01:00');
  assert.equal(computeNextDueIso('2026-12-18T09:00:00+01:00', 'weekdays', refFri), '2026-12-21T09:00:00+01:00');
  assert.equal(computeNextDueIso('2026-12-18T09:00:00+01:00', 'weekly', refFri), '2026-12-25T09:00:00+01:00');

  const db = openDatabase('', { memory: true });
  try {
    // 2030-01-04 is Friday -> next weekday is Monday 2030-01-07
    const t = upsertTask(db, {
      title: 'Review flashcards',
      priority: 'P2',
      dueIso: '2030-01-04T18:00:00+01:00',
      recurrenceRule: 'weekdays',
    });
    const res = completeTask(db, t.id);
    assert.equal(res.completed.status, 'done');
    assert.ok(res.nextRecurringTask);
    assert.equal(res.nextRecurringTask.dueIso, '2030-01-07T18:00:00+01:00');
    assert.equal(listTasks(db, { includeDone: false }).length, 1);
  } finally {
    db.close();
  }
});

test('vault FTS5 search, Study Dojo Verified evidence rule, and secret-free snapshot export', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-test-vault-'));
  const db = openDatabase(dir);
  try {
    const secretKey = 'abcdef12-3456-7890-abcd-ef1234567890';
    setTimetableUrl(dir, `https://ical.windesheim.nl/api/Rooster-v10?key=${secretKey}`);

    upsertNote(db, {
      title: 'ESP32 MQTT Broker Setup',
      bodyMd: 'Publish sensor readings over QoS 1 to Mosquitto broker.',
      tags: ['esp32', 'mqtt'],
      courseBlock: 'Hardware Interfacing',
    });

    const matches = listNotes(db, { query: 'Mosquitto' });
    assert.equal(matches.length, 1);
    assert.equal(matches[0].title, 'ESP32 MQTT Broker Setup');

    // Study Dojo rule: Verified requires non-empty concrete evidence
    assert.throws(
      () => upsertMastery(db, { topic: 'Subnetting', course: 'Infrastructuur', state: 'Verified', evidenceNotes: '' }),
      /evidenceNotes/,
    );

    upsertMastery(db, { topic: 'Subnetting', course: 'Infrastructuur', state: 'In Repair', evidenceNotes: 'Missed VLSM mask' });
    upsertMastery(db, {
      topic: 'Subnetting',
      course: 'Infrastructuur',
      state: 'Verified',
      evidenceNotes: 'Independently solved unseen /26 VLSM exercise and explained broadcast address math.',
    });
    const mastery = listMastery(db);
    assert.equal(mastery[0].state, 'Verified');
    assert.ok(mastery[0].lastVerifiedAt);

    // Export snapshot must NOT contain secret key
    const snap = exportSnapshot(db, dir);
    const jsonText = fs.readFileSync(snap.jsonPath, 'utf8');
    const mdText = fs.readFileSync(snap.mdPath, 'utf8');
    assert.ok(!jsonText.includes(secretKey));
    assert.ok(!mdText.includes(secretKey));
    assert.ok(mdText.includes('ESP32 MQTT Broker Setup'));
  } finally {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('school results upsert and filter cleanly by category and courseBlock', () => {
  const db = openDatabase('', { memory: true });
  try {
    upsertSchoolResult(db, {
      code: 'KM5',
      category: 'kennismeting',
      courseBlock: 'Kennismeting',
      title: 'Kennismeting 5',
      overallStatus: 'Deels in ontwikkeling',
      scores: { Analyseren: { score: '22 (28)', level: 'Boven niveau' } },
      sortOrder: 5,
    });
    upsertSchoolResult(db, {
      code: 'DP21',
      category: 'datapunt',
      courseBlock: 'Hardware Interfacing',
      title: 'Basisopstelling',
      overallStatus: 'Op niveau',
      notes: 'Both criteria Op niveau',
      sortOrder: 21,
    });

    assert.equal(listSchoolResults(db, { category: 'kennismeting' }).length, 1);
    assert.equal(listSchoolResults(db, { courseBlock: 'Hardware Interfacing' })[0].overallStatus, 'Op niveau');
  } finally {
    db.close();
  }
});
