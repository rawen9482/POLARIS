import { createPolarisApp } from '../ui-shared/views.mjs';

const root = document.getElementById('root');
let uiRef = null;

async function api(path, { method = 'GET', query = null, body = null } = {}) {
  let url = path;
  if (query) {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
    }
    const str = qs.toString();
    if (str) url += `?${str}`;
  }

  const opts = { method, credentials: 'same-origin', headers: {} };
  if (body !== null) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }

  const resp = await fetch(url, opts);
  const data = await resp.json().catch(() => ({}));
  if (resp.status === 401 && path !== '/api/auth/login') {
    if (uiRef) uiRef.setAuthState({ authenticated: false, checkingAuth: false });
    throw new Error(data.error || 'Session expired. Sign in again.');
  }
  if (!resp.ok) {
    throw new Error(data.error || `Request failed (HTTP ${resp.status})`);
  }
  return data;
}

const bridge = {
  requiresAuth: true,
  canMessageAlie: false,
  canAttachContext: false,
  canOpenFile: false,
  canLogout: true,
  modeLabel: 'WEB // PWA',

  login: (token) => api('/api/auth/login', { method: 'POST', body: { token } }),
  logout: () => api('/api/auth/logout', { method: 'POST' }),

  getDashboard: (tab) => api('/api/dashboard', { query: { tab } }),
  getSchedule: (query) => api('/api/schedule', { query }),
  syncTimetable: () => api('/api/sync/timetable', { method: 'POST' }),
  updateEventNotes: (uid, notes) =>
    api(`/api/schedule/${encodeURIComponent(uid)}/notes`, { method: 'PATCH', body: { notes } }),
  scanSchoolDocs: () => api('/api/sync/school-docs', { method: 'POST' }),
  searchSchoolDocs: (query) => api('/api/school/docs', { query }),
  listResults: (query) => api('/api/school/results', { query }),
  listProjects: (query) => api('/api/projects', { query }),
  getProject: (id) => api(`/api/projects/${encodeURIComponent(id)}`),
  discoverProjects: () => api('/api/projects/discover', { method: 'POST' }),
  upsertProject: (body) => api('/api/projects', { method: 'POST', body }),
  deleteProject: (id) =>
    api(`/api/projects/${encodeURIComponent(id)}`, { method: 'DELETE', query: { ignoreFutureDiscovery: 'true' } }),
  logDecision: (body) =>
    api(`/api/projects/${encodeURIComponent(body.projectId)}/decisions`, { method: 'POST', body }),
  listTasks: (query) => api('/api/tasks', { query }),
  upsertTask: (body) => api('/api/tasks', { method: 'POST', body }),
  completeTask: (id) => api(`/api/tasks/${id}/complete`, { method: 'POST' }),
  deleteTask: (id) => api(`/api/tasks/${id}`, { method: 'DELETE' }),
  searchNotes: (query) => api('/api/vault/notes', { query }),
  upsertNote: (body) => api('/api/vault/notes', { method: 'POST', body }),
  deleteNote: (id) => api(`/api/vault/notes/${id}`, { method: 'DELETE' }),
  listMastery: (query) => api('/api/vault/mastery', { query }),
  upsertMastery: (body) => api('/api/vault/mastery', { method: 'POST', body }),
  getSyncStatus: (query) => api('/api/sync/status', { query }),
  setTimetableUrl: (url) => api('/api/system/timetable-url', { method: 'POST', body: { url } }),
  createBackup: () => api('/api/system/backup', { method: 'POST', body: {} }),
  exportSnapshot: () => api('/api/system/export', { method: 'POST' }),
};

const ui = createPolarisApp({ root, bridge });
uiRef = ui;

async function boot() {
  document.documentElement.dataset.theme = 'dark';
  ui.render();
  try {
    const res = await fetch('/api/ping', { credentials: 'same-origin' });
    const data = await res.json();
    ui.setAuthState({ authenticated: Boolean(data.authenticated), checkingAuth: false });
    if (data.authenticated) {
      await ui.loadTabData('home');
    }
  } catch {
    ui.setAuthState({ authenticated: false, checkingAuth: false });
  }
}

boot();
