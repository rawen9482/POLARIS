import { App, applyDocumentTheme } from '@modelcontextprotocol/ext-apps';
import { z } from 'zod';
import { createPolarisApp, esc } from '../ui-shared/views.mjs';

const mcpApp = new App({ name: 'POLARIS Command Center', version: '0.2.0' }, {});
const root = document.getElementById('root');

function toFileUri(winOrUnixPath) {
  const norm = String(winOrUnixPath || '').replace(/\\/g, '/');
  if (/^[a-zA-Z]:\//.test(norm)) return `file:///${encodeURI(norm)}`;
  return `file://${encodeURI(norm)}`;
}

async function callTool(name, args = {}) {
  const res = await mcpApp.callServerTool({ name, arguments: args });
  if (res?.isError) {
    throw new Error(res.content?.[0]?.text || 'Tool call failed');
  }
  return res?.structuredContent ?? res;
}

const bridge = {
  requiresAuth: false,
  canMessageAlie: false,
  canAttachContext: false,
  canOpenFile: true,
  canOpenLocalPath: true,
  canLogout: false,
  modeLabel: 'ANTIGRAVITY',

  getDashboard: (tab) => callTool('polaris_open_dashboard', { tab }),
  getSchedule: (args) => callTool('polaris_get_schedule', args),
  syncTimetable: () => callTool('polaris_sync_timetable', {}),
  updateEventNotes: (uid, notes) => callTool('polaris_app_update_event_notes', { uid, notes }),
  scanSchoolDocs: () => callTool('polaris_scan_school_docs', {}),
  searchSchoolDocs: (args) => callTool('polaris_search_school_docs', args),
  listResults: (args) => callTool('polaris_list_results', args),
  listProjects: (args) => callTool('polaris_list_projects', args),
  getProject: (id) => callTool('polaris_app_get_project', { id }),
  discoverProjects: () => callTool('polaris_discover_projects', {}),
  upsertProject: (args) => callTool('polaris_upsert_project', args),
  deleteProject: (id) => callTool('polaris_delete_project', { id, ignoreFutureDiscovery: true }),
  logDecision: (args) => callTool('polaris_log_decision', args),
  listTasks: (args) => callTool('polaris_list_tasks', args),
  upsertTask: (args) => callTool('polaris_upsert_task', args),
  completeTask: (id) => callTool('polaris_complete_task', { id }),
  deleteTask: (id) => callTool('polaris_delete_task', { id }),
  searchNotes: (args) => callTool('polaris_search_notes', args),
  upsertNote: (args) => callTool('polaris_upsert_note', args),
  deleteNote: (id) => callTool('polaris_delete_note', { id }),
  listMastery: (args) => callTool('polaris_list_mastery', args),
  upsertMastery: (args) => callTool('polaris_upsert_mastery', args),
  syncTineNotes: (args = {}) => callTool('polaris_sync_tine_notes', args),
  getSyncStatus: (args) => callTool('polaris_sync_status', args),
  getServerVitals: () => callTool('polaris_app_get_vitals', {}),
  getSyncthingInfo: () => callTool('polaris_app_get_syncthing', {}),
  setTimetableUrl: (url) => callTool('polaris_app_set_timetable_url', { url }),
  createBackup: () => callTool('polaris_backup', {}),
  exportSnapshot: () => callTool('polaris_export_snapshot', {}),

  getDrivingDashboard: () => callTool('polaris_driving_dashboard', {}),
  searchDriving: (query) => callTool('polaris_driving_search', { query }),
  getDrivingLesson: (lessonId) => callTool('polaris_app_driving_lesson', { lessonId, save: false }),
  saveDrivingLesson: (lessonId, body) => callTool('polaris_app_driving_lesson', { lessonId, save: true, ...body }),
  getDrivingPractice: (args) => callTool('polaris_app_driving_practice', args),
  submitDrivingAnswer: (args) => callTool('polaris_app_driving_answer', args),
  setDrivingConfidence: (args) => callTool('polaris_app_driving_confidence', args),
  listDrivingMistakes: (args) => callTool('polaris_app_driving_mistakes', args),
  startDrivingExam: (args = {}) => callTool('polaris_app_driving_exam', { action: 'start', ...args }),
  submitDrivingExam: (examId, body) => callTool('polaris_app_driving_exam', { action: 'submit', examId, ...body }),
  getDrivingExam: (examId) => callTool('polaris_app_driving_exam', { action: 'get', examId }),

  canEmbedElement: false,
  getMatrixStatus: () => callTool('polaris_matrix_status', {}),
  createMatrixBackup: () => callTool('polaris_app_matrix_backup', {}),

  async askAlie(text, toast) {
    if (!bridge.canMessageAlie) {
      toast('Open POLARIS in the side pane to message ALIE directly.', 'info');
      return;
    }
    await mcpApp.sendMessage({ role: 'user', content: [{ type: 'text', text }] });
    toast('Dispatched to ALIE.', 'ok');
  },

  async attachContext(label, text, toast) {
    if (!bridge.canAttachContext) {
      toast('Context attachment is available in the side pane.', 'info');
      return;
    }
    await mcpApp.updateModelContext({
      content: [
        {
          type: 'text',
          text,
          _meta: { 'com.google.antigravity/ui': { label } },
        },
      ],
    });
    toast(`Attached "${label}" to next ALIE prompt.`, 'ok');
  },

  async openFile(absPath, toast) {
    try {
      const res = await mcpApp.request(
        {
          method: 'com.google.antigravity/toggle-aux-pane',
          params: { tabType: 'fileView', uri: toFileUri(absPath) },
        },
        z.object({ isError: z.boolean().optional() }).passthrough(),
      );
      if (res?.isError) toast(`Path: ${absPath}`, 'info');
    } catch {
      toast(`Path: ${absPath}`, 'info');
    }
  },
};

const ui = createPolarisApp({ root, bridge });

// Register handlers BEFORE connect()
mcpApp.ontoolinput = () => {
  ui.state.loading = true;
  ui.render();
};

mcpApp.ontoolresult = (result) => {
  const sc = result?.structuredContent;
  if (sc?.dashboard) {
    ui.applyExternalDashboard(sc.dashboard, sc.tab);
  } else {
    ui.state.loading = false;
    ui.render();
  }
};

mcpApp.onhostcontextchanged = (ctx) => {
  if (ctx?.theme) {
    applyDocumentTheme(ctx.theme);
    document.documentElement.dataset.theme = ctx.theme;
  }
};

async function init() {
  document.documentElement.dataset.theme = 'dark';
  ui.render();
  await mcpApp.connect();

  const ctx = mcpApp.getHostContext();
  if (ctx?.theme) {
    applyDocumentTheme(ctx.theme);
    document.documentElement.dataset.theme = ctx.theme;
  }

  const caps = mcpApp.getHostCapabilities() || {};
  bridge.canMessageAlie = Boolean(caps.message);
  bridge.canAttachContext = Boolean(caps.updateModelContext);

  if (!ui.state.dashboard) {
    await ui.loadTabData('home');
  } else {
    ui.render();
  }
}

init().catch((err) => {
  root.innerHTML = `<div style="padding:24px;color:#fb7185;font-family:system-ui;">POLARIS UI failed to connect: ${esc(err?.message || err)}</div>`;
});
