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
  hasEmbeddedAlie: false,
  hasMatrixBots: false,
  canAttachContext: false,
  canOpenFile: true,
  canOpenLocalPath: false,
  canEmbedElement: true,
  canLogout: true,
  modeLabel: 'WEB // PWA',

  openFile(_absPath, toast, docId) {
    if (!docId) {
      toast('Only indexed school documents can be opened on mobile.', 'info');
      return;
    }
    const url = `/api/school/docs/${encodeURIComponent(docId)}/file`;
    const win = window.open(url, '_blank', 'noopener');
    if (!win) {
      window.location.href = url;
    }
  },

  async login(token) {
    const res = await api('/api/auth/login', { method: 'POST', body: { token } });
    const hasAlie = Boolean(res?.alieAvailable);
    const hasBots = Boolean(res?.matrixBotsAvailable);
    bridge.hasEmbeddedAlie = hasAlie;
    bridge.hasMatrixBots = hasBots;
    bridge.canMessageAlie = hasAlie || hasBots;
    return res;
  },
  async logout() {
    bridge.hasEmbeddedAlie = false;
    bridge.hasMatrixBots = false;
    bridge.canMessageAlie = false;
    return api('/api/auth/logout', { method: 'POST' });
  },

  getAlieStatus: () => api('/api/alie/status'),
  listAlieSessions: () => api('/api/alie/sessions'),
  getAlieSession: (id) => api(`/api/alie/sessions/${encodeURIComponent(id)}`),
  deleteAlieSession: (id) => api(`/api/alie/sessions/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  cancelAlieTurn: () => api('/api/alie/cancel', { method: 'POST' }),

  async streamAlieChat({ sessionId = null, prompt, mode = 'general', onEvent = () => {} }) {
    const resp = await fetch('/api/alie/chat', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
      body: JSON.stringify({ sessionId, prompt, mode }),
    });

    if (resp.status === 401) {
      if (uiRef) uiRef.setAuthState({ authenticated: false, checkingAuth: false });
      throw new Error('Session expired. Sign in again.');
    }
    if (!resp.ok) {
      const data = await resp.json().catch(() => ({}));
      throw new Error(data.error || `ALIE request failed (HTTP ${resp.status})`);
    }
    if (!resp.body || typeof resp.body.getReader !== 'function') {
      throw new Error('Streaming is not supported by this browser.');
    }

    const reader = resp.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let donePayload = null;

    const flushFrame = (frame) => {
      if (!frame.trim() || frame.trim().startsWith(':')) return;
      let eventName = 'message';
      const dataLines = [];
      for (const line of frame.split(/\r?\n/)) {
        if (line.startsWith('event:')) eventName = line.slice(6).trim();
        else if (line.startsWith('data:')) dataLines.push(line.slice(5).trim());
      }
      if (dataLines.length === 0) return;
      try {
        const payload = JSON.parse(dataLines.join('\n'));
        onEvent(eventName, payload);
        if (eventName === 'done') donePayload = payload;
      } catch {
        // ignore malformed chunk
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const parts = buffer.split(/\r?\n\r?\n/);
      buffer = parts.pop() || '';
      for (const frame of parts) flushFrame(frame);
    }
    if (buffer.trim()) flushFrame(buffer);
    return donePayload;
  },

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
  syncTineNotes: (body = {}) => api('/api/vault/sync-tine', { method: 'POST', body }),
  getSyncStatus: (query) => api('/api/sync/status', { query }),
  getServerVitals: () => api('/api/system/vitals'),
  getSyncthingInfo: () => api('/api/system/syncthing'),
  setTimetableUrl: (url) => api('/api/system/timetable-url', { method: 'POST', body: { url } }),
  createBackup: () => api('/api/system/backup', { method: 'POST', body: {} }),
  exportSnapshot: () => api('/api/system/export', { method: 'POST' }),

  getDrivingDashboard: () => api('/api/driving/dashboard'),
  searchDriving: (query) => api('/api/driving/search', { query: { query } }),
  getDrivingLesson: (lessonId) => api(`/api/driving/lessons/${encodeURIComponent(lessonId)}`),
  saveDrivingLesson: (lessonId, body) =>
    api(`/api/driving/lessons/${encodeURIComponent(lessonId)}`, { method: 'POST', body }),
  getDrivingPractice: (query) =>
    api('/api/driving/practice', {
      query: {
        ...query,
        excludeIds: Array.isArray(query?.excludeIds) ? query.excludeIds.join(',') : '',
      },
    }),
  submitDrivingAnswer: (body) => api('/api/driving/answer', { method: 'POST', body }),
  setDrivingConfidence: (body) => api('/api/driving/confidence', { method: 'POST', body }),
  listDrivingMistakes: (query) => api('/api/driving/mistakes', { query }),
  startDrivingExam: (body = {}) => api('/api/driving/exam/start', { method: 'POST', body }),
  submitDrivingExam: (examId, body) => api(`/api/driving/exam/${examId}/submit`, { method: 'POST', body }),
  getDrivingExam: (examId) => api(`/api/driving/exam/${examId}`),

  getMatrixStatus: () => api('/api/matrix/status'),
  createMatrixBackup: () => api('/api/matrix/backup', { method: 'POST', body: {} }),
  dispatchMatrixAgent: (body) => api('/api/matrix/dispatch', { method: 'POST', body }),
};

const ui = createPolarisApp({ root, bridge });
uiRef = ui;

async function boot() {
  document.documentElement.dataset.theme = 'dark';
  ui.render();
  try {
    const res = await fetch('/api/ping', { credentials: 'same-origin' });
    const data = await res.json();
    const hasAlie = Boolean(data.authenticated && data.alieAvailable);
    const hasBots = Boolean(data.authenticated && data.matrixBotsAvailable);
    bridge.hasEmbeddedAlie = hasAlie;
    bridge.hasMatrixBots = hasBots;
    bridge.canMessageAlie = hasAlie || hasBots;
    ui.setAuthState({ authenticated: Boolean(data.authenticated), checkingAuth: false });
    if (data.authenticated) {
      await ui.loadTabData('home');
    }
  } catch {
    ui.setAuthState({ authenticated: false, checkingAuth: false });
  }
}

boot();
