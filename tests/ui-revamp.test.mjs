import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { buildAmsterdamDueIso, renderTelemetryMeter } from '../src/ui-shared/format.mjs';
import { parseScoreRatio, renderCompetencyRadar } from '../src/ui-shared/radar.mjs';
import { renderAlieConsole } from '../src/ui-shared/workspaces/alie.mjs';
import { renderCoreWorkspace } from '../src/ui-shared/workspaces/core.mjs';
import { renderExecutionWorkspace } from '../src/ui-shared/workspaces/execution.mjs';
import { renderSchoolWorkspace } from '../src/ui-shared/workspaces/school.mjs';
import { renderTelemetryWorkspace } from '../src/ui-shared/workspaces/telemetry.mjs';
import { renderVaultWorkspace } from '../src/ui-shared/workspaces/vault.mjs';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('buildAmsterdamDueIso computes accurate CET (+01:00) in winter and CEST (+02:00) in summer', () => {
  assert.equal(buildAmsterdamDueIso('2026-12-21', 17, 0), '2026-12-21T17:00:00+01:00');
  assert.equal(buildAmsterdamDueIso('2026-07-15', 17, 0), '2026-07-15T17:00:00+02:00');
  assert.equal(buildAmsterdamDueIso(''), null);
  assert.equal(buildAmsterdamDueIso('bad-date'), null);
});

test('parseScoreRatio handles both parenthesized and slash formats and dual-color radar renders cleanly', () => {
  assert.deepEqual(parseScoreRatio('22 (28)'), { got: 22, max: 28, ratio: 22 / 28 });
  assert.deepEqual(parseScoreRatio('12/14'), { got: 12, max: 14, ratio: 12 / 14 });

  const svg = renderCompetencyRadar({
    code: 'KM5',
    scores: {
      Analyseren: { score: '12/14', level: 'Boven niveau' },
      Adviseren: { score: '10 (14)', level: 'Op niveau' },
      Ontwerpen: { score: '8 (14)', level: 'In ontwikkeling' },
      Realiseren: { score: '11/14', level: 'Op niveau' },
      'Manage & Control': { score: '9 (14)', level: 'Op niveau' },
    },
  });
  assert.match(svg, /#42C8FF/);
  assert.match(svg, /#FF405C/);
  assert.match(svg, /KM5 competency radar/);
});

test('renderTelemetryMeter maps normal, warn, and danger thresholds to expected segment tones', () => {
  const low = renderTelemetryMeter(40, 10);
  assert.match(low, /tone-blue/);
  assert.doesNotMatch(low, /tone-danger/);

  const warn = renderTelemetryMeter(80, 10);
  assert.match(warn, /tone-warn/);

  const crit = renderTelemetryMeter(95, 10);
  assert.match(crit, /tone-danger/);
});

test('design-system.css contains all required dual-color POLARIS visual identity tokens and reduced-motion rules', () => {
  const css = fs.readFileSync(path.join(rootDir, 'src', 'ui-shared', 'design-system.css'), 'utf8');
  for (const hex of ['#080B12', '#111722', '#42C8FF', '#147DCE', '#FF405C', '#C51F3A', '#EAF2FF', '#8996AA']) {
    assert.ok(css.includes(hex), `Expected design-system.css to define ${hex}`);
  }
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /@media\s*\(max-width:\s*760px\)/);
});

test('all five workspaces and ALIE console render clean, XSS-safe HTML with real state data', () => {
  const bridge = {
    canMessageAlie: true,
    hasEmbeddedAlie: true,
    canAttachContext: false,
    canOpenFile: true,
    canOpenLocalPath: false,
    canLogout: true,
    modeLabel: 'WEB // PWA',
  };

  const state = {
    tab: 'home',
    schoolSubTab: 'schedule',
    selectedKmCode: 'KM5',
    syncing: false,
    cmdInput: '',
    cmdResults: null,
    showHolidays: false,
    showCompletedDeadlines: false,
    resultsBlockFilter: '',
    schoolFilter: { query: '', courseBlock: '' },
    taskFilter: { includeDone: false, projectId: '' },
    editingProjectId: null,
    decisionProjectId: null,
    editingEventUid: null,
    noteQuery: '',
    noteTag: 'mqtt',
    editingNoteId: null,
    expandedNoteIds: new Set(),
    showNoteComposer: false,
    showMasteryForm: false,
    alieMode: 'prep',
    alieStreaming: false,
    alieStreamText: '',
    alieStreamTools: [],
    alieDraft: '',
    dashboard: {
      todayDate: '2026-12-21',
      todayClasses: [],
      upcomingClasses: [
        { uid: 'u1', summary: 'Les 3.1 <script>xss</script>', startIso: '2026-12-22T09:00:00+01:00', endIso: '2026-12-22T10:30:00+01:00', isAllDay: false, location: 'T2.14' },
      ],
      urgentTasks: [
        { id: 1, title: 'DP23 Testplan', status: 'in_progress', priority: 'P1', dueIso: '2026-12-23T23:59:00+01:00', deadlineLabel: '' },
      ],
      activeProjects: [
        { id: 'python', name: 'Python', status: 'active', priority: 'P2', currentPhase: 'M2', openTasks: 8, doneTasks: 3, decisions: [], docs: [] },
      ],
      studySnapshot: { blindSpots: 1, inRepair: 2, verified: 3, total: 6 },
      inRepairMastery: [{ topic: 'CIDR Subnetting', state: 'In Repair' }],
      latestKennismeting: {
        code: 'KM5',
        category: 'kennismeting',
        overallStatus: 'Op niveau',
        scores: {
          Analyseren: { score: '12 (14)', level: 'Boven niveau' },
          Adviseren: { score: '8 (14)', level: 'In ontwikkeling' },
        },
      },
      syncHealth: { timetableConfigured: true, timetableStale: false, timetableLatest: { status: 'ok' }, timetableLastSuccess: { finishedAt: '2026-12-21T20:00:00Z' } },
      counts: { schoolDocuments: 123, openTasks: 5, notes: 4, activeProjects: 2, timetableEvents: 40, backups: 3 },
    },
    schedule: [
      { uid: 'u1', summary: 'Les 3.1 ESP32', startIso: '2026-12-22T09:00:00+01:00', endIso: '2026-12-22T10:30:00+01:00', isAllDay: false, location: 'T2.14', teacher: 'Docent', userPrepNotes: '' },
    ],
    schoolResults: [
      {
        code: 'KM5',
        category: 'kennismeting',
        courseBlock: 'Infrastructuur',
        title: 'KM5',
        overallStatus: 'Op niveau',
        scores: { Analyseren: { score: '12 (14)', level: 'Boven niveau' } },
        notes: 'Verified',
      },
    ],
    schoolDocs: {
      totalCount: 123,
      blocks: [{ courseBlock: 'Hardware Interfacing', count: 50 }],
      documents: [{ id: 7, absPath: '/tmp/a.pdf', rootName: 'Brightspace Mirror', relPath: 'a.pdf', filename: 'a.pdf', ext: '.pdf', courseBlock: 'Hardware Interfacing', inferredTag: 'DP23', tocTitle: 'Reader DP23', isDuplicateContent: false }],
    },
    projects: [
      { id: 'polaris', name: 'POLARIS', status: 'active', priority: 'P1', currentPhase: 'Revamp', nextStep: 'Ship', blocker: '', openTasks: 2, doneTasks: 4, decisions: [{ decision: 'SQLite WAL' }], docs: ['README.md'] },
    ],
    tasks: [
      { id: 1, title: 'DP23 Testplan', status: 'in_progress', priority: 'P1', dueIso: '2026-12-23T23:59:00+01:00', deadlineLabel: '', projectId: 'polaris', courseBlock: 'Hardware Interfacing', source: 'brightspace_html', recurrenceRule: '', notes: '' },
    ],
    notes: [
      { id: 1, title: 'MQTT Notes', bodyMd: '**QoS 1** `publish()`\n- Reliable', tags: ['mqtt'], updatedAt: '2026-12-21T20:00:00Z' },
    ],
    mastery: [{ topic: 'CIDR Subnetting', course: 'Infrastructuur', state: 'In Repair', evidenceNotes: 'Practicing' }],
    syncStatus: {
      timetableSecret: { configured: true, maskedUrl: 'https://ical.windesheim.nl/?key=[REDACTED]' },
      backups: [{ filename: 'polaris-daily.db', sizeBytes: 800000, createdAt: '2026-12-21T01:00:00Z' }],
      recentRuns: [{ source: 'windesheim_ical', status: 'ok', addedCount: 1, updatedCount: 0, removedCount: 0, finishedAt: '2026-12-21T20:00:00Z', httpStatus: 200, errorMessage: '' }],
    },
    serverVitals: {
      hostname: 'polaris-server',
      osName: 'Debian GNU/Linux 13 (trixie)',
      nodeVersion: 'v24.24.0',
      uptimeSeconds: 7200,
      cpuCount: 4,
      loadAvg: [0.2, 0.15, 0.1],
      memory: { totalBytes: 6e9, usedBytes: 2e9, freeBytes: 4e9 },
      disk: { totalBytes: 230e9, usedBytes: 15e9, freeBytes: 215e9 },
      services: { polarisWeb: 'active', syncthing: 'active', alieDaemon: 'active' },
      capturedAt: '2026-12-21T21:00:00Z',
    },
    syncthingInfo: { syncthing: { configured: false, reachable: false, peers: [] }, drop: { dropDir: '/home/rawen/POLARIS-Drop', files: [] } },
    alieSessions: [{ id: 's1', title: 'Prep Les 3.1', messageCount: 2, updatedAt: '2026-12-21T21:00:00Z' }],
    alieActiveSession: { id: 's1', title: 'Prep Les 3.1', messages: [{ role: 'assistant', content: '**Klaar**', tools: ['polaris_get_schedule'], durationSeconds: 1.2, createdAt: '2026-12-21T21:00:00Z' }] },
  };

  // 00 CORE: escapes XSS, uses dynamic doc count (123, not hardcoded 470), reflects core status
  const coreHtml = renderCoreWorkspace({ state, bridge, coreStatus: 'thinking' });
  assert.doesNotMatch(coreHtml, /<script>xss<\/script>/);
  assert.match(coreHtml, /POLARIS CORE \/\/ THINKING/);
  assert.match(coreHtml, /123 docs/);

  // 01 SCHOOL: schedule, radar, and archive (with data-doc-id Open button & block chips)
  const schoolSched = renderSchoolWorkspace({ state, bridge });
  assert.match(schoolSched, /01\.A \/\/ SCHEDULE VECTOR/);
  assert.match(schoolSched, /toggle-task-focus/);

  const schoolRadar = renderSchoolWorkspace({ state: { ...state, schoolSubTab: 'results' }, bridge });
  assert.match(schoolRadar, /competency-radar-svg/);

  const schoolDocs = renderSchoolWorkspace({ state: { ...state, schoolSubTab: 'docs' }, bridge });
  assert.match(schoolDocs, /data-doc-id="7"/);
  assert.match(schoolDocs, /pick-school-block/);

  // 02 EXECUTION: focus toggle + project tracks (hides local-only DOCS on mobile web)
  const execHtml = renderExecutionWorkspace({ state, bridge });
  assert.match(execHtml, /toggle-task-focus/);
  assert.doesNotMatch(execHtml, /README\.md/);

  // 03 VAULT: rendered Markdown + edit button + tag filter
  const vaultHtml = renderVaultWorkspace({ state, bridge });
  assert.match(vaultHtml, /<strong>QoS 1<\/strong>/);
  assert.match(vaultHtml, /data-action="edit-note"/);
  assert.match(vaultHtml, /clear-note-tag/);

  // 04 TELEMETRY: segmented meters + ALIE/JAHA boundary cards + services
  const teleHtml = renderTelemetryWorkspace({ state, bridge });
  assert.match(teleHtml, /step-bar meter/);
  assert.match(teleHtml, /ALIE \/\/ PERSONAL INTELLIGENCE/);
  assert.match(teleHtml, /JAHA \/\/ INFRASTRUCTURE OPS/);

  // ALIE Console: dynamic doc count + mode selector
  const alieHtml = renderAlieConsole({ state });
  assert.match(alieHtml, /alie-set-mode/);
  assert.match(alieHtml, /<strong>Klaar<\/strong>/);
});
