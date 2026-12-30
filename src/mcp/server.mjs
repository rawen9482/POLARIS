import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  RESOURCE_MIME_TYPE,
  registerAppResource,
  registerAppTool,
} from '@modelcontextprotocol/ext-apps/server';
import { z } from 'zod';

import { getDefaultSchoolRoots, getDefaultTineNotesRoot, getDefaultWorkspaceRoot, resolveDataDir } from '../core/config.mjs';
import { createMatrixBackup, getDefaultMatrixConfig, getMatrixStatus } from '../core/matrix.mjs';
import { scanTineNotes } from '../core/tine-indexer.mjs';
import { checkIntegrity, createBackup, listBackups, openDatabase } from '../core/db.mjs';
import {
  getSchedule,
  getTodayDateInZone,
  syncWindesheimTimetable,
  updateEventPrepNotes,
} from '../core/ical-sync.mjs';
import { PolarisRemoteClient } from '../core/remote-client.mjs';
import { scanSchoolDocuments, searchSchoolDocuments } from '../core/school-indexer.mjs';
import { getServerVitals } from '../core/server-vitals.mjs';
import {
  getSyncthingStatus,
  listDropFiles,
  resolveDropDir,
  transferFileToDrop,
} from '../core/syncthing-drop.mjs';
import {
  getRemoteServerConfigInternal,
  getSecretsPath,
  getTimetableUrlStatus,
  setTimetableUrl,
} from '../core/secrets.mjs';
import { getHomeDashboard } from '../core/services/dashboard.mjs';
import {
  getDrivingDashboard,
  getLessonDetail,
  getMockExamDetail,
  getPracticeSet,
  listDrivingMistakes,
  saveLessonProgress,
  searchDrivingContent,
  setTopicConfidence,
  startMockExam,
  submitMockExam,
  submitPracticeAnswer,
} from '../core/services/driving.mjs';
import {
  deleteProject,
  discoverWorkspaceProjects,
  getProject,
  listProjects,
  logProjectDecision,
  upsertProject,
} from '../core/services/projects.mjs';
import { listSchoolResults, upsertSchoolResult } from '../core/services/results.mjs';
import { completeTask, deleteTask, listTasks, upsertTask } from '../core/services/tasks.mjs';
import {
  deleteNote,
  exportSnapshot,
  listMastery,
  listNotes,
  upsertMastery,
  upsertNote,
} from '../core/services/vault.mjs';
import { getSyncStatus, logActivity } from '../core/sync-log.mjs';

export const APP_RESOURCE_URI = 'ui://polaris/app.html';

function loadAppHtml(customHtmlPath) {
  const candidates = [
    customHtmlPath,
    process.env.POLARIS_APP_HTML,
    path.join(path.dirname(fileURLToPath(import.meta.url)), 'app.html'),
    path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'dist', 'app.html'),
  ].filter(Boolean);

  for (const p of candidates) {
    if (fs.existsSync(p)) {
      return fs.readFileSync(p, 'utf8');
    }
  }

  return `<!doctype html><html><body style="font-family:system-ui;padding:24px;"><h2>POLARIS UI bundle missing</h2><p>Run <code>node scripts/build.mjs</code> to generate <code>dist/app.html</code>.</p></body></html>`;
}

function okResult(text, structuredContent) {
  return {
    content: [{ type: 'text', text }],
    structuredContent,
  };
}

function errResult(err) {
  const msg = err instanceof Error ? err.message : String(err);
  return {
    isError: true,
    content: [{ type: 'text', text: `Error: ${msg}` }],
  };
}

export function createPolarisServer({
  dataDir = resolveDataDir(),
  workspaceRoot = getDefaultWorkspaceRoot(),
  schoolRoots = getDefaultSchoolRoots(workspaceRoot),
  appHtmlPath = null,
  memoryDb = false,
  remoteConfig = null,
} = {}) {
  const db = openDatabase(dataDir, { memory: memoryDb });
  const server = new McpServer({
    name: 'polaris',
    version: '0.1.0',
  });

  const fixedRemoteClient = remoteConfig ? new PolarisRemoteClient(remoteConfig) : null;
  let cachedSecretsMtimeMs = -1;
  let cachedRemoteClient = null;

  function getRemote() {
    if (fixedRemoteClient) return fixedRemoteClient;
    if (memoryDb) return null;

    const secretsPath = getSecretsPath(dataDir);
    let mtimeMs = 0;
    try {
      mtimeMs = fs.statSync(secretsPath).mtimeMs;
    } catch {
      cachedSecretsMtimeMs = 0;
      cachedRemoteClient = null;
      return null;
    }

    if (mtimeMs === cachedSecretsMtimeMs) {
      return cachedRemoteClient;
    }
    cachedSecretsMtimeMs = mtimeMs;
    const cfg = getRemoteServerConfigInternal(dataDir);
    cachedRemoteClient = cfg ? new PolarisRemoteClient(cfg) : null;
    return cachedRemoteClient;
  }

  // Register MCP App HTML resource (served fresh on each open)
  registerAppResource(
    server,
    'POLARIS Command Center UI',
    APP_RESOURCE_URI,
    {
      description: 'Interactive POLARIS personal Command Center dashboard (Home, School Hub, Projects & Tasks, Knowledge Vault, Sync & System).',
      mimeType: RESOURCE_MIME_TYPE,
      _meta: {
        ui: {
          prefersBorder: false,
        },
      },
    },
    async () => ({
      contents: [
        {
          uri: APP_RESOURCE_URI,
          mimeType: RESOURCE_MIME_TYPE,
          text: loadAppHtml(appHtmlPath),
          _meta: {
            ui: {
              prefersBorder: false,
            },
          },
        },
      ],
    }),
  );

  // Primary entrypoint tool: opens POLARIS in side pane (aux_pane) or full-page left sidebar (global)
  registerAppTool(
    server,
    'polaris_open_dashboard',
    {
      title: 'POLARIS Command Center',
      description:
        'Open or refresh the interactive POLARIS Command Center dashboard showing upcoming Windesheim classes, deadlines, active projects, tasks, and sync status.',
      inputSchema: z.object({
        tab: z
          .enum(['home', 'school', 'projects', 'vault', 'sync', 'driving', 'messages'])
          .optional()
          .describe('Optional initial tab to focus when opening POLARIS (including "driving" for Rijbewijsacademie and "messages" for Element/Matrix).'),
      }),
      _meta: {
        ui: { resourceUri: APP_RESOURCE_URI },
        'com.google.antigravity/ui': {
          entrypoints: [
            { type: 'aux_pane', title: 'POLARIS', hideFloatingComposer: true },
            { type: 'global', title: 'POLARIS' },
          ],
        },
      },
    },
    async (args = {}) => {
      try {
        const tab = args?.tab || 'home';
        const remote = getRemote();
        const dashboard = remote
          ? (await remote.request('GET', '/api/dashboard', { query: { tab } })).dashboard
          : getHomeDashboard(db, dataDir);
        const lines = [
          `POLARIS Command Center (${dashboard.todayDate}, ${dashboard.timeZone})${remote ? ' [Remote Sync]' : ''}`,
          `- Classes today: ${dashboard.todayClasses.length} | Next upcoming classes (60d, holidays hidden): ${dashboard.upcomingClasses.length}`,
          `- Open tasks: ${dashboard.counts.openTasks} (${dashboard.urgentTasks.length} urgent/deadlines)`,
          `- Active projects: ${dashboard.counts.activeProjects} | Indexed school docs: ${dashboard.counts.schoolDocuments} | Notes: ${dashboard.counts.notes}`,
          `- Timetable sync: ${dashboard.syncHealth.timetableLastSuccess ? dashboard.syncHealth.timetableLastSuccess.finishedAt : 'not synced yet'}${dashboard.syncHealth.timetableStale ? ' (stale)' : ''}`,
        ];
        return okResult(lines.join('\n'), { tab, dashboard });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  // Health & diagnostics
  server.registerTool(
    'polaris_health',
    {
      title: 'POLARIS Health Check',
      description: 'Verify SQLite integrity, schema status, secret configuration (redacted), and counts.',
      inputSchema: z.object({}),
    },
    async () => {
      try {
        const remote = getRemote();
        if (remote) {
          const payload = await remote.request('GET', '/api/health');
          return okResult(
            `POLARIS health [REMOTE ${remote.host}]: ${payload.ok ? 'OK' : 'ISSUE'} | Migrations: ${payload.migrations?.length ?? 0} | Timetable configured: ${payload.timetableSecret?.configured} | Events: ${payload.counts?.timetableEvents}, School docs: ${payload.counts?.schoolDocuments}, Open tasks: ${payload.counts?.openTasks}, Projects: ${payload.counts?.activeProjects}.`,
            { ...payload, mode: 'remote', remoteHost: remote.host },
          );
        }
        const integrity = checkIntegrity(db);
        const migrations = db.prepare('SELECT name, applied_at FROM schema_migrations ORDER BY name').all();
        const secretStatus = getTimetableUrlStatus(dataDir);
        const backups = listBackups(dataDir);
        const dashboard = getHomeDashboard(db, dataDir);
        const payload = {
          mode: 'local',
          ok: integrity.ok,
          integrity,
          migrations,
          timetableSecret: secretStatus,
          counts: dashboard.counts,
          recentBackups: backups.slice(0, 5),
        };
        return okResult(
          `POLARIS health [LOCAL]: ${integrity.ok ? 'OK' : 'ISSUE'} | DB tables ready (${migrations.length} migrations) | Timetable URL configured: ${secretStatus.configured} | Events: ${dashboard.counts.timetableEvents}, School docs: ${dashboard.counts.schoolDocuments}, Open tasks: ${dashboard.counts.openTasks}, Projects: ${dashboard.counts.activeProjects}.`,
          payload,
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  // Timetable tools
  server.registerTool(
    'polaris_sync_timetable',
    {
      title: 'Sync Windesheim Timetable',
      description: 'Fetch the latest read-only Windesheim iCalendar feed from local secret storage and update cached classes.',
      inputSchema: z.object({}),
    },
    async () => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('POST', '/api/sync/timetable')
          : await syncWindesheimTimetable(db, dataDir);
        if (!res.ok) {
          return okResult(`Timetable sync failed (cached data preserved): ${res.error}`, res);
        }
        return okResult(
          `Timetable synced (HTTP ${res.httpStatus}): ${res.totalParsed} events (+${res.addedCount} added, ${res.updatedCount} updated, ${res.removedCount} removed).`,
          res,
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_get_schedule',
    {
      title: 'Get Windesheim Schedule',
      description: 'Read cached Windesheim classes in Europe/Amsterdam time (holidays and college-free days hidden by default).',
      inputSchema: z.object({
        fromDate: z.string().optional().describe('Start date YYYY-MM-DD (defaults to today in Europe/Amsterdam).'),
        days: z.number().int().min(1).max(180).optional().describe('Number of days ahead to include (default 60).'),
        includeAllDay: z.boolean().optional().describe('Include all-day events (default false).'),
        includeHolidays: z.boolean().optional().describe('Include holidays and college-free days (default false).'),
      }),
    },
    async (args = {}) => {
      try {
        const fromDate = args.fromDate || getTodayDateInZone();
        const days = args.days ?? 60;
        const remote = getRemote();
        const events = remote
          ? (
              await remote.request('GET', '/api/schedule', {
                query: {
                  fromDate,
                  days,
                  includeAllDay: args.includeAllDay ?? false,
                  includeHolidays: args.includeHolidays ?? false,
                },
              })
            ).events
          : getSchedule(db, {
              fromDate,
              days,
              includeAllDay: args.includeAllDay ?? false,
              includeHolidays: args.includeHolidays ?? false,
            });
        const summary =
          events.length === 0
            ? `No scheduled classes between ${fromDate} and +${days} days.`
            : events
                .slice(0, 20)
                .map(
                  (e) =>
                    `- ${e.startIso} | ${e.summary}${e.location ? ` (${e.location})` : ''}${e.teacher ? ` — ${e.teacher}` : ''}`,
                )
                .join('\n');
        return okResult(`Schedule from ${fromDate} (+${days}d): ${events.length} events.\n${summary}`, {
          fromDate,
          days,
          events,
        });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  // School results (Kennismetingen & Datapunten scores)
  server.registerTool(
    'polaris_list_results',
    {
      title: 'List Windesheim Results',
      description: 'List recorded Windesheim Kennismeting (KM1–KM5) and Datapunt (DP1–DP25) competency scores and statuses.',
      inputSchema: z.object({
        category: z.enum(['kennismeting', 'datapunt']).optional(),
        courseBlock: z.string().optional(),
      }),
    },
    async (args = {}) => {
      try {
        const remote = getRemote();
        const results = remote
          ? (await remote.request('GET', '/api/school/results', { query: args })).results
          : listSchoolResults(db, args);
        const lines = results.map((r) => `- ${r.code} (${r.courseBlock}): ${r.overallStatus}`);
        return okResult(`Windesheim results (${results.length}):\n${lines.join('\n')}`, { results });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_upsert_result',
    {
      title: 'Record Windesheim Result',
      description: 'Create or update a Kennismeting (KM) or Datapunt (DP) assessment result and competency breakdown.',
      inputSchema: z.object({
        code: z.string().min(1),
        category: z.enum(['kennismeting', 'datapunt']),
        courseBlock: z.string().optional(),
        title: z.string().min(1),
        overallStatus: z.string().optional(),
        scores: z.record(z.string(), z.any()).optional(),
        notes: z.string().optional(),
        sortOrder: z.number().int().optional(),
      }),
    },
    async (args) => {
      try {
        const remote = getRemote();
        const result = remote
          ? (await remote.request('POST', '/api/school/results', { body: args })).result
          : upsertSchoolResult(db, args);
        return okResult(`Recorded result ${result.code}: ${result.overallStatus}.`, { result });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  // School document tools
  server.registerTool(
    'polaris_scan_school_docs',
    {
      title: 'Scan Local School Documents',
      description:
        'Scan Brightspace Mirror, Personal, and School Datapunten read-only; parse Table of Contents.html and Datapuntenoverzicht*.html deadlines.',
      inputSchema: z.object({}),
    },
    async () => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('POST', '/api/sync/school-docs')
          : scanSchoolDocuments(db, { roots: schoolRoots });
        return okResult(
          `Indexed ${res.totalIndexed} school files (+${res.addedCount} new, ${res.updatedCount} updated, ${res.removedCount} missing) and synced ${res.deadlinesImported} Datapunt deadlines.`,
          res,
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_sync_tine_notes',
    {
      title: 'Sync Tine Markdown Notes',
      description:
        'Read-only index local Tine/Logseq Markdown notes from POLARIS-Notes into 03 Knowledge Vault (FTS5 searchable, never modifies Tine files or manual Vault notes).',
      inputSchema: z.object({
        includeGuideDocs: z.boolean().optional(),
      }),
    },
    async (args = {}) => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('POST', '/api/vault/sync-tine', { body: args })
          : scanTineNotes(db, {
              notesRoot: getDefaultTineNotesRoot(workspaceRoot),
              includeGuideDocs: Boolean(args.includeGuideDocs),
            });
        if (!res.available) {
          return okResult(`Tine folder not found on host (${res.rootPath}); cached Vault notes preserved.`, res);
        }
        return okResult(
          `Synced Tine notes (${res.scannedCount} scanned, +${res.addedCount} new, ${res.updatedCount} updated, ${res.unchangedCount} unchanged).`,
          res,
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_search_school_docs',
    {
      title: 'Search School Documents',
      description: 'Search indexed Windesheim school files (Brightspace Mirror, Personal, School Datapunten) by keyword, course block, or extension.',
      inputSchema: z.object({
        query: z.string().optional().describe('Search keywords (filename, Brightspace title, DP tag, or topic).'),
        courseBlock: z.string().optional().describe('Filter by block (e.g., Hardware Interfacing, Infrastructuur, Software).'),
        rootName: z.string().optional().describe('Filter by root (Brightspace Mirror, Personal, School Datapunten).'),
        ext: z.string().optional().describe('Filter by file extension (e.g., .pdf, .docx, .pptx, .py).'),
        limit: z.number().int().min(1).max(200).optional(),
        includeBlocks: z.boolean().optional(),
      }),
    },
    async (args = {}) => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('GET', '/api/school/docs', { query: args })
          : searchSchoolDocuments(db, args);
        const top = res.documents
          .slice(0, 15)
          .map((d) => `- [${d.courseBlock}] ${d.tocTitle || d.filename} (${d.rootName}/${d.relPath})`)
          .join('\n');
        return okResult(
          `Found ${res.documents.length} matching school docs (out of ${res.totalCount} indexed).\n${top}`,
          res,
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_transfer_file',
    {
      title: 'Transfer File via Syncthing Drop',
      description:
        'Safely copy (never move/delete) a local document into POLARIS-Drop so Syncthing transfers it through polaris-server to your school laptop. Blocks secrets and database files.',
      inputSchema: z.object({
        sourcePath: z.string().describe('Absolute path of the local file to copy into POLARIS-Drop.'),
        subdir: z.string().optional().describe('Optional subfolder inside POLARIS-Drop (e.g. "DP23" or "Les 3.1").'),
      }),
    },
    async ({ sourcePath, subdir = '' }) => {
      try {
        const res = transferFileToDrop(sourcePath, { dropDir: resolveDropDir(), subdir });
        return okResult(
          `Copied "${res.filename}" (${(res.sizeBytes / 1024).toFixed(1)} KB, SHA-256 ${res.sha256.slice(0, 12)}…) into ${res.destPath}. Syncthing will sync it via polaris-server to your school laptop.`,
          res,
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_list_drop',
    {
      title: 'List POLARIS-Drop Transfers',
      description: 'List files currently staged in the local Syncthing POLARIS-Drop transfer folder.',
      inputSchema: z.object({
        limit: z.number().int().min(1).max(100).optional(),
      }),
    },
    async ({ limit = 40 } = {}) => {
      try {
        const res = listDropFiles({ dropDir: resolveDropDir(), limit });
        if (!res.exists || res.files.length === 0) {
          return okResult(`POLARIS-Drop (${res.dropDir}) is empty.`, res);
        }
        const lines = res.files.map((f) => `- ${f.relPath} (${(f.sizeBytes / 1024).toFixed(1)} KB)`).join('\n');
        return okResult(`POLARIS-Drop (${res.dropDir}) — ${res.files.length} file(s):\n${lines}`, res);
      } catch (err) {
        return errResult(err);
      }
    },
  );

  // Project tools
  server.registerTool(
    'polaris_discover_projects',
    {
      title: 'Discover Workspace Projects',
      description: 'Scan top-level workspace project folders read-only and seed missing entries in POLARIS.',
      inputSchema: z.object({}),
    },
    async () => {
      try {
        const remote = getRemote();
        if (remote) {
          const data = await remote.request('POST', '/api/projects/discover');
          return okResult(`Discovered ${data.discovered} projects (+${data.added} added).`, data);
        }
        const res = discoverWorkspaceProjects(db, { workspaceRoot });
        const projects = listProjects(db);
        return okResult(
          `Discovered ${res.discovered} workspace projects (+${res.added} added, ${res.updatedDocs} doc indexes refreshed).`,
          { ...res, projects },
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_list_projects',
    {
      title: 'List Projects',
      description: 'List POLARIS projects with current phase, priority, blockers, next steps, open task counts, and recent decisions.',
      inputSchema: z.object({
        status: z.enum(['active', 'paused', 'planned', 'completed', 'archived']).optional(),
      }),
    },
    async (args = {}) => {
      try {
        const remote = getRemote();
        const projects = remote
          ? (await remote.request('GET', '/api/projects', { query: { status: args.status || '' } })).projects
          : listProjects(db, { status: args.status || '' });
        const lines = projects.map(
          (p) =>
            `- ${p.name} [${p.status}/${p.priority}]${p.currentPhase ? ` — ${p.currentPhase}` : ''} | Open tasks: ${p.openTasks}${p.blocker ? ` | Blocker: ${p.blocker}` : ''}${p.nextStep ? ` | Next: ${p.nextStep}` : ''}`,
        );
        return okResult(`Projects (${projects.length}):\n${lines.join('\n')}`, { projects });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_upsert_project',
    {
      title: 'Create or Update Project',
      description: 'Create a project or update its status, priority, phase, blocker, next step, or description.',
      inputSchema: z.object({
        id: z.string().optional().describe('Project slug ID (e.g., polaris, python).'),
        name: z.string().optional().describe('Display name (required when creating a new project).'),
        workspacePath: z.string().optional(),
        status: z.enum(['active', 'paused', 'planned', 'completed', 'archived']).optional(),
        priority: z.enum(['P1', 'P2', 'P3']).optional(),
        currentPhase: z.string().optional(),
        nextStep: z.string().optional(),
        blocker: z.string().optional(),
        description: z.string().optional(),
      }),
    },
    async (args) => {
      try {
        const remote = getRemote();
        const project = remote
          ? (await remote.request('POST', '/api/projects', { body: args })).project
          : upsertProject(db, args);
        return okResult(`Saved project "${project.name}" (${project.status}, ${project.priority}).`, { project });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_log_decision',
    {
      title: 'Log Project Decision',
      description: 'Record an architectural or planning decision, rationale, and rejected alternatives for a project.',
      inputSchema: z.object({
        projectId: z.string().describe('Project ID (e.g., polaris, python).'),
        decision: z.string().min(1),
        rationale: z.string().optional(),
        rejectedAlternatives: z.string().optional(),
      }),
    },
    async (args) => {
      try {
        const remote = getRemote();
        const entry = remote
          ? (
              await remote.request('POST', `/api/projects/${encodeURIComponent(args.projectId)}/decisions`, {
                body: args,
              })
            ).decision
          : logProjectDecision(db, args);
        return okResult(`Logged decision #${entry.id} for project "${entry.projectId}".`, { decision: entry });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_delete_project',
    {
      title: 'Remove Project from POLARIS',
      description: 'Remove a project from POLARIS tracking (never deletes files on disk) and ignore it on future workspace scans.',
      inputSchema: z.object({
        id: z.string().min(1),
        ignoreFutureDiscovery: z.boolean().optional(),
      }),
    },
    async (args) => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('DELETE', `/api/projects/${encodeURIComponent(args.id)}`, {
              query: { ignoreFutureDiscovery: args.ignoreFutureDiscovery ?? true },
            })
          : deleteProject(db, args.id, {
              ignoreFutureDiscovery: args.ignoreFutureDiscovery ?? true,
            });
        return okResult(
          res.deleted
            ? `Removed project "${res.name}" from POLARIS (files on disk untouched).`
            : `Project "${res.id}" not found (added to ignore list=${res.ignored}).`,
          res,
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  // Task tools
  server.registerTool(
    'polaris_list_tasks',
    {
      title: 'List Tasks & Deadlines',
      description: 'List personal, project, and imported Brightspace school deadline tasks.',
      inputSchema: z.object({
        status: z.enum(['todo', 'in_progress', 'blocked', 'done']).optional(),
        priority: z.enum(['P1', 'P2', 'P3']).optional(),
        projectId: z.string().optional(),
        courseBlock: z.string().optional(),
        includeDone: z.boolean().optional(),
        limit: z.number().int().min(1).max(300).optional(),
      }),
    },
    async (args = {}) => {
      try {
        const remote = getRemote();
        const tasks = remote
          ? (await remote.request('GET', '/api/tasks', { query: args })).tasks
          : listTasks(db, args);
        const lines = tasks
          .slice(0, 25)
          .map(
            (t) =>
              `- #${t.id} [${t.status}/${t.priority}] ${t.title}${t.dueIso ? ` (Due: ${t.dueIso})` : t.deadlineLabel ? ` (${t.deadlineLabel})` : ''}`,
          );
        return okResult(`Tasks (${tasks.length}):\n${lines.join('\n')}`, { tasks });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_upsert_task',
    {
      title: 'Create or Update Task',
      description: 'Create a new task or update an existing task by ID.',
      inputSchema: z.object({
        id: z.number().int().optional(),
        title: z.string().optional(),
        status: z.enum(['todo', 'in_progress', 'blocked', 'done']).optional(),
        priority: z.enum(['P1', 'P2', 'P3']).optional(),
        dueIso: z.string().nullable().optional(),
        deadlineLabel: z.string().optional(),
        projectId: z.string().nullable().optional(),
        courseBlock: z.string().optional(),
        recurrenceRule: z.enum(['', 'daily', 'weekdays', 'weekly']).optional(),
        notes: z.string().optional(),
      }),
    },
    async (args) => {
      try {
        const remote = getRemote();
        const task = remote
          ? (await remote.request('POST', '/api/tasks', { body: args })).task
          : upsertTask(db, args);
        return okResult(`Saved task #${task.id}: "${task.title}" [${task.status}/${task.priority}].`, { task });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_complete_task',
    {
      title: 'Complete Task',
      description: 'Mark a task done (and schedule its next instance automatically if recurring).',
      inputSchema: z.object({
        id: z.number().int(),
      }),
    },
    async (args) => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('POST', `/api/tasks/${args.id}/complete`)
          : completeTask(db, args.id);
        return okResult(
          `Completed task #${res.completed.id}: "${res.completed.title}"${res.nextRecurringTask ? `. Next recurring task #${res.nextRecurringTask.id} due ${res.nextRecurringTask.dueIso}.` : '.'}`,
          res,
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_delete_task',
    {
      title: 'Delete Task',
      description: 'Delete a task by ID.',
      inputSchema: z.object({
        id: z.number().int(),
      }),
    },
    async (args) => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('DELETE', `/api/tasks/${args.id}`)
          : deleteTask(db, args.id);
        return okResult(res.deleted ? `Deleted task #${args.id}.` : `Task #${args.id} not found.`, res);
      } catch (err) {
        return errResult(err);
      }
    },
  );

  // Knowledge Vault & Study Dojo Mastery tools
  server.registerTool(
    'polaris_search_notes',
    {
      title: 'Search Knowledge Vault',
      description: 'Search personal Markdown notes in POLARIS using SQLite FTS5 full-text search or filters.',
      inputSchema: z.object({
        query: z.string().optional(),
        tag: z.string().optional(),
        projectId: z.string().optional(),
        courseBlock: z.string().optional(),
        limit: z.number().int().min(1).max(200).optional(),
      }),
    },
    async (args = {}) => {
      try {
        const remote = getRemote();
        const notes = remote
          ? (await remote.request('GET', '/api/vault/notes', { query: args })).notes
          : listNotes(db, args);
        const lines = notes.slice(0, 15).map((n) => `- #${n.id} ${n.title} [${n.tags.join(', ')}]`);
        return okResult(`Knowledge notes (${notes.length}):\n${lines.join('\n')}`, { notes });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_upsert_note',
    {
      title: 'Save Knowledge Note',
      description: 'Create or update a Markdown note in the POLARIS Knowledge Vault.',
      inputSchema: z.object({
        id: z.number().int().optional(),
        title: z.string().optional(),
        bodyMd: z.string().optional(),
        tags: z.array(z.string()).optional(),
        projectId: z.string().nullable().optional(),
        courseBlock: z.string().optional(),
        sourceRef: z.string().optional(),
      }),
    },
    async (args) => {
      try {
        const remote = getRemote();
        const note = remote
          ? (await remote.request('POST', '/api/vault/notes', { body: args })).note
          : upsertNote(db, args);
        return okResult(`Saved note #${note.id}: "${note.title}".`, { note });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_delete_note',
    {
      title: 'Delete Knowledge Note',
      description: 'Delete a note from the Knowledge Vault by ID.',
      inputSchema: z.object({
        id: z.number().int(),
      }),
    },
    async (args) => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('DELETE', `/api/vault/notes/${args.id}`)
          : deleteNote(db, args.id);
        return okResult(res.deleted ? `Deleted note #${args.id}.` : `Note #${args.id} not found.`, res);
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_list_mastery',
    {
      title: 'List Study Dojo Mastery',
      description: 'List Study Dojo mastery states (Blind Spots, In Repair, Verified) across courses and topics.',
      inputSchema: z.object({
        course: z.string().optional(),
        state: z.enum(['Blind Spots', 'In Repair', 'Verified']).optional(),
      }),
    },
    async (args = {}) => {
      try {
        const remote = getRemote();
        const items = remote
          ? (await remote.request('GET', '/api/vault/mastery', { query: args })).items
          : listMastery(db, args);
        const lines = items.map((m) => `- ${m.topic} (${m.course || 'General'}): ${m.state}`);
        return okResult(`Study Dojo mastery (${items.length} topics):\n${lines.join('\n')}`, { items });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_upsert_mastery',
    {
      title: 'Update Study Dojo Mastery',
      description:
        'Update a topic mastery state (Blind Spots, In Repair, Verified). Verified requires concrete evidenceNotes proving independent mastery.',
      inputSchema: z.object({
        topic: z.string().min(1),
        course: z.string().optional(),
        state: z.enum(['Blind Spots', 'In Repair', 'Verified']),
        evidenceNotes: z.string().optional(),
      }),
    },
    async (args) => {
      try {
        const remote = getRemote();
        const item = remote
          ? (await remote.request('POST', '/api/vault/mastery', { body: args })).item
          : upsertMastery(db, args);
        return okResult(`Updated mastery for "${item.topic}" -> ${item.state}.`, { item });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  // Sync, Backup & Export tools
  server.registerTool(
    'polaris_sync_status',
    {
      title: 'Get Sync & Activity Status',
      description: 'View last refresh timestamps, sync run audit history, errors, backups, and recent POLARIS activity.',
      inputSchema: z.object({
        historyLimit: z.number().int().min(1).max(50).optional(),
      }),
    },
    async (args = {}) => {
      try {
        const remote = getRemote();
        if (remote) {
          const data = await remote.request('GET', '/api/sync/status', {
            query: { historyLimit: args.historyLimit ?? 20 },
          });
          return okResult(
            `[REMOTE] Sync runs: ${data.recentRuns?.length ?? 0} | Backups: ${data.backups?.length ?? 0} | Timetable configured: ${data.timetableSecret?.configured}.`,
            data,
          );
        }
        const status = getSyncStatus(db, { historyLimit: args.historyLimit ?? 20 });
        const backups = listBackups(dataDir);
        const secretStatus = getTimetableUrlStatus(dataDir);
        return okResult(
          `Sync runs recorded: ${status.recentRuns.length} | Backups retained: ${backups.length} | Timetable secret configured: ${secretStatus.configured}.`,
          { ...status, backups, timetableSecret: secretStatus },
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_backup',
    {
      title: 'Create SQLite Backup',
      description: 'Create an integrity-checked point-in-time SQLite backup (excludes secrets.json) with rolling retention.',
      inputSchema: z.object({
        label: z.string().optional(),
      }),
    },
    async (args = {}) => {
      try {
        const remote = getRemote();
        if (remote) {
          const res = await remote.request('POST', '/api/system/backup', { body: args });
          return okResult(`Remote backup verified: ${res.filename} (${res.sizeBytes} bytes).`, res);
        }
        const res = await createBackup(db, dataDir, { label: args.label || '' });
        logActivity(db, {
          category: 'system',
          action: 'backup',
          summary: `Created verified SQLite backup ${res.filename} (${res.sizeBytes} bytes).`,
          entityType: 'backup',
        });
        return okResult(`Backup created & verified: ${res.filename} (${res.sizeBytes} bytes, ${res.retainedCount} retained).`, res);
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_export_snapshot',
    {
      title: 'Export Continuity Snapshot',
      description: 'Export readable JSON and Markdown snapshots of projects, tasks, decisions, notes, and mastery (excluding secrets).',
      inputSchema: z.object({}),
    },
    async () => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('POST', '/api/system/export')
          : exportSnapshot(db, dataDir);
        return okResult(`Exported snapshot to ${res.mdPath} and ${res.jsonPath}.`, res);
      } catch (err) {
        return errResult(err);
      }
    },
  );

  // ---- APP-ONLY TOOLS (hidden from the model; callable only by the MCP App UI) ----

  server.registerTool(
    'polaris_app_set_timetable_url',
    {
      title: 'Configure Timetable URL (App Only)',
      description: 'Save the personal Windesheim iCal URL directly into local owner-only secret storage without exposing it to the LLM.',
      inputSchema: z.object({
        url: z.string().min(10),
      }),
      _meta: { ui: { visibility: ['app'] } },
    },
    async (args) => {
      try {
        const remote = getRemote();
        const saved = remote
          ? await remote.request('POST', '/api/system/timetable-url', { body: args })
          : setTimetableUrl(dataDir, args.url);
        if (!remote) {
          logActivity(db, {
            category: 'security',
            action: 'update_timetable_secret',
            summary: `Updated Windesheim timetable URL in protected local storage (${saved.host}).`,
            entityType: 'secret',
          });
        }
        return okResult('Timetable URL saved safely to secret storage.', saved);
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_app_update_event_notes',
    {
      title: 'Update Class Prep Notes (App Only)',
      description: 'Save personal prep notes on a cached timetable event.',
      inputSchema: z.object({
        uid: z.string().min(1),
        notes: z.string(),
      }),
      _meta: { ui: { visibility: ['app'] } },
    },
    async (args) => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('PATCH', `/api/schedule/${encodeURIComponent(args.uid)}/notes`, {
              body: { notes: args.notes },
            })
          : updateEventPrepNotes(db, args.uid, args.notes);
        return okResult(res.updated ? 'Saved prep notes.' : 'Event not found.', res);
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_app_get_project',
    {
      title: 'Get Project Detail (App Only)',
      description: 'Fetch a single project including its decision log and docs.',
      inputSchema: z.object({
        id: z.string().min(1),
      }),
      _meta: { ui: { visibility: ['app'] } },
    },
    async (args) => {
      try {
        const remote = getRemote();
        const project = remote
          ? (await remote.request('GET', `/api/projects/${encodeURIComponent(args.id)}`)).project
          : getProject(db, args.id);
        return okResult(project ? `Loaded ${project.name}` : 'Project not found', { project });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_app_get_vitals',
    {
      title: 'Get Server Vitals (App Only)',
      description: 'Read live fleet host vitals (RAM, disk, uptime, services) for the Telemetry dashboard.',
      inputSchema: z.object({}),
      _meta: { ui: { visibility: ['app'] } },
    },
    async () => {
      try {
        const remote = getRemote();
        if (remote) {
          const data = await remote.request('GET', '/api/system/vitals');
          return okResult(`Vitals loaded from ${remote.host}.`, data);
        }
        const vitals = getServerVitals({ dataDir });
        return okResult(`Vitals loaded from ${vitals.hostname}.`, { ok: true, vitals });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_app_get_syncthing',
    {
      title: 'Get Syncthing & Drop Status (App Only)',
      description: 'Read Syncthing status and POLARIS-Drop file list for the Telemetry dashboard.',
      inputSchema: z.object({}),
      _meta: { ui: { visibility: ['app'] } },
    },
    async () => {
      try {
        const remote = getRemote();
        if (remote) {
          const data = await remote.request('GET', '/api/system/syncthing');
          return okResult('Loaded remote Syncthing status.', data);
        }
        const [syncthing, drop] = await Promise.all([
          getSyncthingStatus(),
          Promise.resolve(listDropFiles({ dropDir: resolveDropDir(), limit: 20 })),
        ]);
        return okResult('Loaded local Syncthing status.', { ok: true, syncthing, drop });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_driving_dashboard',
    {
      title: 'POLARIS Rijbewijsacademie Dashboard',
      description:
        'View current Dutch CBR Category B theory progress, mastery levels across all 10 modules, weak topics, mistake count, mock exam streak, and adaptive next step.',
      inputSchema: z.object({}),
    },
    async () => {
      try {
        const remote = getRemote();
        const data = remote
          ? await remote.request('GET', '/api/driving/dashboard')
          : getDrivingDashboard(db);
        const p = data.progress;
        return okResult(
          `POLARIS Rijbewijsacademie (${data.readiness.statusLabel}): ${p.completedLessons}/${p.totalLessons} lessen, ${p.masteredTopics}/${p.totalTopics} onderwerpen beheerst, ${p.overallAccuracyPct}% goed (${p.unresolvedMistakes} open fouten), strenge 50/50-reeks: ${data.examStats.consecutiveStrictStreak}/${data.examStats.strictTarget}. Volgende stap: ${data.recommendation.title}.`,
          data,
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_driving_search',
    {
      title: 'Search Rijbewijsacademie Content',
      description: 'Search verified Dutch RVV 1990 lessons, traffic signs, legal rules, and CBR Category B practice questions.',
      inputSchema: z.object({
        query: z.string().min(1),
      }),
    },
    async ({ query }) => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('GET', '/api/driving/search', { query: { query } })
          : searchDrivingContent(query);
        return okResult(
          `Rijbewijsacademie zoekresultaat "${query}": ${res.lessons.length} les(sen), ${res.questions.length} oefenvraag/vragen.`,
          res,
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_app_driving_lesson',
    {
      title: 'Get or Save Rijbewijsacademie Lesson (App Only)',
      description: 'Read or update a Rijbewijsacademie lesson (completion & notes).',
      inputSchema: z.object({
        lessonId: z.string().min(1),
        save: z.boolean().optional(),
        completed: z.boolean().optional(),
        notes: z.string().optional(),
      }),
      _meta: { ui: { visibility: ['app'] } },
    },
    async ({ lessonId, save = false, completed, notes }) => {
      try {
        const remote = getRemote();
        if (save) {
          const res = remote
            ? await remote.request('POST', `/api/driving/lessons/${encodeURIComponent(lessonId)}`, {
                body: { completed, notes },
              })
            : saveLessonProgress(db, lessonId, { completed, notes });
          return okResult('Saved lesson progress.', res);
        }
        const lesson = remote
          ? (await remote.request('GET', `/api/driving/lessons/${encodeURIComponent(lessonId)}`)).lesson
          : getLessonDetail(db, lessonId);
        return okResult(`Loaded lesson ${lesson.code}.`, { lesson });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_app_driving_practice',
    {
      title: 'Get Rijbewijsacademie Practice Set (App Only)',
      description: 'Fetch adaptive practice questions for Rijbewijsacademie.',
      inputSchema: z.object({
        topicId: z.string().optional(),
        lessonId: z.string().optional(),
        difficulty: z.string().optional(),
        mode: z.string().optional(),
        excludeIds: z.array(z.string()).optional(),
        limit: z.number().int().min(1).max(50).optional(),
      }),
      _meta: { ui: { visibility: ['app'] } },
    },
    async (args = {}) => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('GET', '/api/driving/practice', {
              query: {
                ...args,
                excludeIds: Array.isArray(args.excludeIds) ? args.excludeIds.join(',') : '',
              },
            })
          : getPracticeSet(db, args);
        return okResult(`Loaded ${res.questions.length} questions.`, res);
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_app_driving_answer',
    {
      title: 'Submit Rijbewijsacademie Answer (App Only)',
      description: 'Grade a practice answer, update adaptive mastery, and log mistakes.',
      inputSchema: z.object({
        questionId: z.string().min(1),
        selectedIndex: z.number().int(),
        mode: z.string().optional(),
      }),
      _meta: { ui: { visibility: ['app'] } },
    },
    async (args) => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('POST', '/api/driving/answer', { body: args })
          : submitPracticeAnswer(db, args);
        return okResult(res.isCorrect ? 'Correct.' : 'Incorrect.', res);
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_app_driving_confidence',
    {
      title: 'Set Rijbewijsacademie Confidence (App Only)',
      description: 'Save self-reported confidence for a topic.',
      inputSchema: z.object({
        topicId: z.string().min(1),
        confidence: z.enum(['onzeker', 'gemiddeld', 'zeker']),
      }),
      _meta: { ui: { visibility: ['app'] } },
    },
    async (args) => {
      try {
        const remote = getRemote();
        const topic = remote
          ? (await remote.request('POST', '/api/driving/confidence', { body: args })).topic
          : setTopicConfidence(db, args.topicId, args.confidence);
        return okResult('Confidence updated.', { topic });
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_app_driving_mistakes',
    {
      title: 'List Rijbewijsacademie Mistakes (App Only)',
      description: 'Fetch personal mistake log entries.',
      inputSchema: z.object({
        topicId: z.string().optional(),
        unresolvedOnly: z.boolean().optional(),
        limit: z.number().int().min(1).max(200).optional(),
      }),
      _meta: { ui: { visibility: ['app'] } },
    },
    async (args = {}) => {
      try {
        const remote = getRemote();
        const data = remote
          ? await remote.request('GET', '/api/driving/mistakes', { query: args })
          : { mistakes: listDrivingMistakes(db, args) };
        return okResult(`Loaded ${data.mistakes.length} mistakes.`, data);
      } catch (err) {
        return errResult(err);
      }
    },
  );

  server.registerTool(
    'polaris_app_driving_exam',
    {
      title: 'Manage Rijbewijsacademie Mock Exam (App Only)',
      description: 'Start, submit, or review a 50-question timed CBR mock exam.',
      inputSchema: z.object({
        action: z.enum(['start', 'submit', 'get']),
        examId: z.number().int().optional(),
        questionCount: z.number().int().optional(),
        durationSeconds: z.number().int().optional(),
        answers: z.record(z.string(), z.number().int()).optional(),
        elapsedSeconds: z.number().int().optional(),
      }),
      _meta: { ui: { visibility: ['app'] } },
    },
    async (args) => {
      try {
        const remote = getRemote();
        if (args.action === 'start') {
          const data = remote
            ? await remote.request('POST', '/api/driving/exam/start', {
                body: { questionCount: args.questionCount, durationSeconds: args.durationSeconds },
              })
            : { exam: startMockExam(db, args) };
          return okResult(`Started exam #${data.exam.id}.`, data);
        }
        if (args.action === 'submit') {
          const data = remote
            ? await remote.request('POST', `/api/driving/exam/${args.examId}/submit`, {
                body: { answers: args.answers || {}, elapsedSeconds: args.elapsedSeconds || 0 },
              })
            : { exam: submitMockExam(db, args.examId, args) };
          return okResult(`Submitted exam #${data.exam.id}.`, data);
        }
        const data = remote
          ? await remote.request('GET', `/api/driving/exam/${args.examId}`)
          : { exam: getMockExamDetail(db, args.examId) };
        return okResult(`Loaded exam #${data.exam.id}.`, data);
      } catch (err) {
        return errResult(err);
      }
    },
  );

  // Matrix / Element messaging diagnostics & backups
  server.registerTool(
    'polaris_matrix_status',
    {
      title: 'POLARIS Matrix & Element Status',
      description:
        'Check live status of the private POLARIS Matrix homeserver (Tuwunel), Element Web client, E2EE/federation policy, and recent Matrix backups.',
      inputSchema: z.object({}),
    },
    async () => {
      try {
        const remote = getRemote();
        const data = remote
          ? await remote.request('GET', '/api/matrix/status')
          : { ok: true, matrix: await getMatrixStatus(getDefaultMatrixConfig(dataDir)) };
        const m = data.matrix;
        return okResult(
          `Matrix (${m.serverName}): ${m.online ? `ONLINE (${m.serverSoftware}, spec ${m.latestMatrixVersion || '?'})` : `OFFLINE (${m.error || 'unreachable'})`} | Element Web: ${m.elementInstalled ? `v${m.elementVersion || 'installed'}` : 'missing'} | Federation: ${m.federationEnabled === false ? 'disabled' : String(m.federationEnabled)} | Registration: ${m.registrationEnabled === false ? 'closed' : String(m.registrationEnabled)} | Backups: ${m.backupCount}.`,
          data,
        );
      } catch (err) {
        return errResult(err);
      }
    },
  );

  registerAppTool(
    server,
    'polaris_app_matrix_backup',
    {
      title: 'Create Matrix Backup (App)',
      description: 'Create an archive backup of the Matrix homeserver data directory and configuration.',
      inputSchema: z.object({}),
      _meta: { ui: { visibility: ['app'] } },
    },
    async () => {
      try {
        const remote = getRemote();
        const res = remote
          ? await remote.request('POST', '/api/matrix/backup', { body: {} })
          : await createMatrixBackup(getDefaultMatrixConfig(dataDir));
        return okResult(`Created Matrix backup ${res.filename}.`, res);
      } catch (err) {
        return errResult(err);
      }
    },
  );

  return {
    server,
    db,
    close: async () => {
      await server.close();
      db.close();
    },
  };
}

// Run stdio transport when launched directly as a server binary
const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const { server, db } = createPolarisServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);

  const shutdown = () => {
    try {
      db.close();
    } catch {
      // ignore
    }
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
