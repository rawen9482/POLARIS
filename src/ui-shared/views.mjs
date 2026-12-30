import { mountOrbitCore, mountWaveformSignal } from './canvas-fx.mjs';
import {
  buildAmsterdamDueIso,
  esc,
  formatDateTime,
  getAmsterdamClock,
  renderSafeMarkdown,
} from './format.mjs';
import { icon } from './icons.mjs';
import { renderAlieConsole } from './workspaces/alie.mjs';
import { renderCoreWorkspace } from './workspaces/core.mjs';
import { renderDrivingWorkspace } from './workspaces/driving.mjs';
import { renderExecutionWorkspace } from './workspaces/execution.mjs';
import { renderMessagesWorkspace } from './workspaces/messages.mjs';
import { renderSchoolWorkspace } from './workspaces/school.mjs';
import { renderTelemetryWorkspace } from './workspaces/telemetry.mjs';
import { renderVaultWorkspace } from './workspaces/vault.mjs';

export { esc, renderSafeMarkdown };

export function createPolarisApp({ root, bridge }) {
  let cleanupCanvas = () => {};
  let loadSeq = 0;
  let examTimer = null;

  const state = {
    requiresAuth: Boolean(bridge.requiresAuth),
    authenticated: !bridge.requiresAuth,
    checkingAuth: Boolean(bridge.requiresAuth),
    loginError: '',
    showToken: false,

    tab: 'home', // 'home' | 'school' | 'projects' | 'vault' | 'sync' | 'driving' | 'alie'
    schoolSubTab: 'schedule', // 'schedule' | 'results' | 'docs'
    selectedKmCode: 'KM5',
    loading: false,
    syncing: false,
    toast: null,
    confirmModal: null,

    cmdInput: '',
    cmdResults: null, // { query, docs, notes }

    dashboard: null,
    schedule: [],
    showHolidays: false,
    showCompletedDeadlines: false,
    schoolResults: [],
    resultsBlockFilter: '',
    schoolDocs: { totalCount: 0, blocks: [], documents: [] },
    schoolFilter: { query: '', courseBlock: '' },

    projects: [],
    tasks: [],
    taskFilter: { includeDone: false, projectId: '' },
    editingProjectId: null,
    decisionProjectId: null,
    editingEventUid: null,

    notes: [],
    noteQuery: '',
    noteTag: '',
    editingNoteId: null,
    expandedNoteIds: new Set(),
    showNoteComposer: false,
    showMasteryForm: false,
    mastery: [],
    syncStatus: null,
    serverVitals: null,
    syncthingInfo: null,

    alieSessions: [],
    alieActiveSession: null,
    alieMode: 'general',
    alieStreaming: false,
    alieStreamText: '',
    alieStreamTools: [],
    alieDraft: '',

    drivingSubTab: 'overzicht',
    drivingDashboard: null,
    drivingLesson: null,
    drivingSearchQuery: '',
    drivingSearchResults: null,
    drivingPracticeTopic: '',
    drivingPracticeDiff: '',
    drivingPracticeMode: 'practice',
    drivingPracticeQuestions: [],
    drivingPracticeIndex: 0,
    drivingLastFeedback: null,
    drivingMistakes: [],
    drivingMistakeTopic: '',
    drivingMistakeOpenOnly: false,
    drivingActiveExam: null,
    drivingExamIndex: 0,
    drivingExamAnswers: {},
    drivingExamElapsedSec: 0,
    drivingExamReview: null,

    messagesSubTab: 'client',
    messagesExpanded: false,
    messagesRoomId: '',
    matrixStatus: null,
    matrixUnreadCount: 0,
    matrixBackingUp: false,
  };

  function stopExamTimer() {
    if (examTimer) {
      clearInterval(examTimer);
      examTimer = null;
    }
  }

  function formatExamCountdown(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  async function submitActiveDrivingExam() {
    if (!state.drivingActiveExam) return;
    stopExamTimer();
    const examId = state.drivingActiveExam.id;
    const answers = { ...state.drivingExamAnswers };
    const elapsedSeconds = state.drivingExamElapsedSec || 0;
    try {
      const res = await bridge.submitDrivingExam(examId, { answers, elapsedSeconds });
      state.drivingActiveExam = null;
      state.drivingExamAnswers = {};
      state.drivingExamIndex = 0;
      state.drivingExamElapsedSec = 0;
      state.drivingExamReview = res.exam;
      showToast(
        res.exam.passedStrict
          ? `Foutloos! ${res.exam.score}/${res.exam.questionCount} (Strenge norm)`
          : res.exam.passedCbr
            ? `CBR-norm gehaald: ${res.exam.score}/${res.exam.questionCount}`
            : `Uitslag: ${res.exam.score}/${res.exam.questionCount} — extra training nodig`,
        res.exam.passedStrict ? 'ok' : res.exam.passedCbr ? 'info' : 'error',
      );
      await reloadDrivingDataOnly();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  function startExamTimer() {
    stopExamTimer();
    examTimer = setInterval(() => {
      const active = state.drivingActiveExam;
      if (!active || active.status !== 'in_progress') {
        stopExamTimer();
        return;
      }
      state.drivingExamElapsedSec = (state.drivingExamElapsedSec || 0) + 1;
      const remaining = Math.max(0, active.durationSeconds - state.drivingExamElapsedSec);
      const timerEl = document.getElementById('driving-exam-timer');
      if (timerEl) {
        timerEl.textContent = formatExamCountdown(remaining);
        timerEl.classList.toggle('is-low', remaining <= 300);
      }
      if (remaining <= 0) {
        showToast('Tijd is om — oefenexamen wordt automatisch nagekeken.', 'info');
        submitActiveDrivingExam();
      }
    }, 1000);
  }

  async function reloadDrivingDataOnly() {
    if (!bridge.getDrivingDashboard) return;
    const [dash, mistRes] = await Promise.all([
      bridge.getDrivingDashboard(),
      bridge.listDrivingMistakes({
        topicId: state.drivingMistakeTopic || '',
        unresolvedOnly: state.drivingMistakeOpenOnly ? 'true' : 'false',
        limit: 80,
      }),
    ]);
    state.drivingDashboard = dash;
    state.drivingMistakes = mistRes.mistakes || [];
    render();
  }

  async function loadDrivingPracticeSet({ topicId = '', lessonId = '', difficulty = '', mode = 'practice', limit = 10 } = {}) {
    const res = await bridge.getDrivingPractice({ topicId, lessonId, difficulty, mode, limit });
    state.drivingPracticeMode = mode;
    state.drivingPracticeQuestions = res.questions || [];
    state.drivingPracticeIndex = 0;
    state.drivingLastFeedback = null;
    if (state.drivingPracticeQuestions.length === 0) {
      showToast('Geen oefenvragen gevonden voor dit filter.', 'info');
    }
    render();
  }

  function renderToastLayer() {
    const slot = root.querySelector('#polaris-toast-slot');
    if (!slot) return;
    slot.innerHTML = state.toast
      ? `<div class="toast is-${state.toast.kind}" role="status">
          ${icon(state.toast.kind === 'error' ? 'alert' : state.toast.kind === 'ok' ? 'check' : 'spark', { size: 14 })}
          <span>${esc(state.toast.message)}</span>
        </div>`
      : '';
  }

  function showToast(message, kind = 'info') {
    state.toast = { message, kind };
    renderToastLayer();
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      state.toast = null;
      renderToastLayer();
    }, 3500);
  }

  function openConfirm({ title, desc, confirmLabel = 'Confirm', danger = true, onConfirm }) {
    state.confirmModal = { title, desc, confirmLabel, danger, onConfirm };
    render();
  }

  function getCoreStatus() {
    if (state.alieStreaming) return 'thinking';
    if (state.syncing || state.loading) return 'syncing';
    const sh = state.dashboard?.syncHealth;
    if (!sh) return 'nominal';
    if (sh.timetableLatest?.status === 'error') return 'error';
    if (!sh.timetableConfigured || sh.timetableStale) return 'attention';
    return 'nominal';
  }

  async function hydrateHomeContext() {
    if (state.dashboard && 'latestKennismeting' in state.dashboard && 'inRepairMastery' in state.dashboard) {
      if (state.dashboard.latestKennismeting?.code) {
        state.selectedKmCode = state.dashboard.latestKennismeting.code;
      }
      return;
    }
    const [masteryRes, resList] = await Promise.all([
      bridge.listMastery({}).catch(() => ({ items: [] })),
      bridge.listResults({ category: 'kennismeting' }).catch(() => ({ results: [] })),
    ]);
    state.mastery = masteryRes.items || [];
    if (resList.results?.length) {
      state.schoolResults = resList.results;
      const latestKm = resList.results[resList.results.length - 1];
      if (latestKm) state.selectedKmCode = latestKm.code;
    }
    render();
  }

  // Targeted single-endpoint reloaders prevent unnecessary 4-way fan-outs on filters/toggles
  async function reloadScheduleOnly() {
    const seq = ++loadSeq;
    try {
      const sched = await bridge.getSchedule({
        days: 60,
        includeAllDay: state.showHolidays,
        includeHolidays: state.showHolidays,
      });
      if (seq !== loadSeq) return;
      state.schedule = sched.events || [];
      render();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function reloadSchoolDocsOnly() {
    const seq = ++loadSeq;
    try {
      const docs = await bridge.searchSchoolDocs({ ...state.schoolFilter, limit: 60 });
      if (seq !== loadSeq) return;
      state.schoolDocs = docs;
      render();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function reloadTasksOnly() {
    const seq = ++loadSeq;
    try {
      const taskRes = await bridge.listTasks({
        includeDone: state.taskFilter.includeDone,
        projectId: state.taskFilter.projectId || undefined,
        limit: 150,
      });
      if (seq !== loadSeq) return;
      state.tasks = taskRes.tasks || [];
      render();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function reloadNotesOnly() {
    const seq = ++loadSeq;
    try {
      const notesRes = await bridge.searchNotes({
        query: state.noteQuery || undefined,
        tag: state.noteTag || undefined,
        limit: 60,
      });
      if (seq !== loadSeq) return;
      state.notes = notesRes.notes || [];
      render();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function loadTabData(tab = state.tab) {
    if (!state.authenticated) return;
    const seq = ++loadSeq;
    state.loading = true;
    render();
    try {
      if (tab === 'home') {
        const dashRes = await bridge.getDashboard('home');
        if (seq !== loadSeq) return;
        state.dashboard = dashRes.dashboard;
        if (state.dashboard?.latestKennismeting?.code) {
          state.selectedKmCode = state.dashboard.latestKennismeting.code;
        } else if (state.dashboard && !('latestKennismeting' in state.dashboard)) {
          await hydrateHomeContext();
        }
      } else if (tab === 'school') {
        const [sched, docs, dlTasks, resList] = await Promise.all([
          bridge.getSchedule({
            days: 60,
            includeAllDay: state.showHolidays,
            includeHolidays: state.showHolidays,
          }),
          bridge.searchSchoolDocs({ ...state.schoolFilter, limit: 60 }),
          bridge.listTasks({ includeDone: true, limit: 150 }),
          bridge.listResults({}),
        ]);
        if (seq !== loadSeq) return;
        state.schedule = sched.events || [];
        state.schoolDocs = docs;
        state.tasks = dlTasks.tasks || [];
        state.schoolResults = resList.results || [];
        const kms = state.schoolResults.filter((r) => r.category === 'kennismeting');
        if (kms.length > 0 && !kms.some((k) => k.code === state.selectedKmCode)) {
          state.selectedKmCode = kms[kms.length - 1].code;
        }
      } else if (tab === 'projects') {
        const [projRes, taskRes] = await Promise.all([
          bridge.listProjects({}),
          bridge.listTasks({
            includeDone: state.taskFilter.includeDone,
            projectId: state.taskFilter.projectId || undefined,
            limit: 150,
          }),
        ]);
        if (seq !== loadSeq) return;
        state.projects = projRes.projects || [];
        state.tasks = taskRes.tasks || [];
      } else if (tab === 'vault') {
        const [notesRes, masteryRes] = await Promise.all([
          bridge.searchNotes({
            query: state.noteQuery || undefined,
            tag: state.noteTag || undefined,
            limit: 60,
          }),
          bridge.listMastery({}),
        ]);
        if (seq !== loadSeq) return;
        state.notes = notesRes.notes || [];
        state.mastery = masteryRes.items || [];
      } else if (tab === 'sync') {
        const [syncRes, vitalsRes, stRes, matrixRes] = await Promise.all([
          bridge.getSyncStatus({ historyLimit: 20 }),
          bridge.getServerVitals ? bridge.getServerVitals().catch(() => null) : Promise.resolve(null),
          bridge.getSyncthingInfo ? bridge.getSyncthingInfo().catch(() => null) : Promise.resolve(null),
          bridge.getMatrixStatus ? bridge.getMatrixStatus().catch(() => null) : Promise.resolve(null),
        ]);
        if (seq !== loadSeq) return;
        state.syncStatus = syncRes;
        state.serverVitals = vitalsRes?.vitals || null;
        state.syncthingInfo = stRes || null;
        if (matrixRes?.matrix) state.matrixStatus = matrixRes.matrix;
      } else if (tab === 'messages' && bridge.getMatrixStatus) {
        const matrixRes = await bridge.getMatrixStatus().catch(() => null);
        if (seq !== loadSeq) return;
        state.matrixStatus = matrixRes?.matrix || null;
      } else if (tab === 'driving' && bridge.getDrivingDashboard) {
        const [dash, mistRes] = await Promise.all([
          bridge.getDrivingDashboard(),
          bridge.listDrivingMistakes({
            topicId: state.drivingMistakeTopic || '',
            unresolvedOnly: state.drivingMistakeOpenOnly ? 'true' : 'false',
            limit: 80,
          }),
        ]);
        if (seq !== loadSeq) return;
        state.drivingDashboard = dash;
        state.drivingMistakes = mistRes.mistakes || [];
        if (state.drivingSubTab === 'cursus' && !state.drivingLesson && dash?.currentLesson?.id) {
          const lRes = await bridge.getDrivingLesson(dash.currentLesson.id).catch(() => null);
          if (seq === loadSeq && lRes?.lesson) state.drivingLesson = lRes.lesson;
        }
      } else if (tab === 'alie' && bridge.hasEmbeddedAlie) {
        const res = await bridge.listAlieSessions();
        if (seq !== loadSeq) return;
        state.alieSessions = res.sessions || [];
        const targetId = state.alieActiveSession?.id || state.alieSessions[0]?.id || null;
        if (targetId) {
          const full = await bridge.getAlieSession(targetId).catch(() => null);
          if (seq !== loadSeq) return;
          state.alieActiveSession = full?.session || null;
        }
      }
    } catch (err) {
      if (seq === loadSeq) showToast(err.message, 'error');
    } finally {
      if (seq === loadSeq) {
        state.loading = false;
        render();
        if (tab === 'alie') scrollAlieToBottom();
      }
    }
  }

  function scrollAlieToBottom() {
    const box = document.getElementById('alie-msg-scroll');
    if (box) box.scrollTop = box.scrollHeight;
  }

  function updateAlieStreamDom() {
    const bodyEl = document.getElementById('alie-stream-body');
    if (bodyEl) {
      bodyEl.innerHTML = state.alieStreamText
        ? `${renderSafeMarkdown(state.alieStreamText)}<span class="alie-cursor"></span>`
        : `<span class="band-meta">CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>`;
    }
    const toolsEl = document.getElementById('alie-stream-tools');
    if (toolsEl && state.alieStreamTools.length > 0) {
      toolsEl.innerHTML = state.alieStreamTools
        .map((t) => `<span class="tag tag-info">${esc(t)}</span>`)
        .join('');
    }
    scrollAlieToBottom();
  }

  async function sendEmbeddedAliePrompt(rawPrompt, { newSession = false, mode = null } = {}) {
    const prompt = String(rawPrompt || '').trim();
    if (!prompt || !bridge.hasEmbeddedAlie) return;
    if (state.alieStreaming) {
      showToast('ALIE is already responding. Wait a moment or tap Stop.', 'info');
      return;
    }

    const effectiveMode = mode || state.alieMode || 'general';
    state.tab = 'alie';
    state.alieDraft = '';
    if (newSession) state.alieActiveSession = null;

    let sessionId = state.alieActiveSession?.id || null;
    if (!state.alieActiveSession) {
      state.alieActiveSession = {
        id: null,
        title: prompt.slice(0, 72),
        mode: effectiveMode,
        agyConversationId: '',
        messages: [],
      };
    }
    state.alieActiveSession.messages.push({
      id: Date.now(),
      role: 'user',
      content: prompt,
      tools: [],
      createdAt: new Date().toISOString(),
    });
    state.alieStreaming = true;
    state.alieStreamText = '';
    state.alieStreamTools = [];
    render();
    scrollAlieToBottom();

    try {
      const done = await bridge.streamAlieChat({
        sessionId,
        prompt,
        mode: effectiveMode,
        onEvent: (ev, payload) => {
          if (ev === 'session' && payload?.sessionId) {
            sessionId = payload.sessionId;
            if (state.alieActiveSession) {
              state.alieActiveSession.id = payload.sessionId;
              state.alieActiveSession.title = payload.title || state.alieActiveSession.title;
            }
          } else if (ev === 'tool' && payload?.toolName) {
            if (!state.alieStreamTools.includes(payload.toolName)) {
              state.alieStreamTools.push(payload.toolName);
              updateAlieStreamDom();
            }
          } else if (ev === 'delta' && payload?.text) {
            state.alieStreamText += payload.text;
            updateAlieStreamDom();
          }
        },
      });

      if (done?.message && state.alieActiveSession) {
        state.alieActiveSession.messages.push(done.message);
        if (done.conversationId) state.alieActiveSession.agyConversationId = done.conversationId;
      } else if (sessionId) {
        const refreshed = await bridge.getAlieSession(sessionId).catch(() => null);
        if (refreshed?.session) state.alieActiveSession = refreshed.session;
      }

      const listRes = await bridge.listAlieSessions().catch(() => null);
      if (listRes?.sessions) state.alieSessions = listRes.sessions;
    } catch (err) {
      let recovered = false;
      if (sessionId) {
        const refreshed = await bridge.getAlieSession(sessionId).catch(() => null);
        if (refreshed?.session && refreshed.session.messages.length > state.alieActiveSession.messages.length) {
          state.alieActiveSession = refreshed.session;
          recovered = true;
        }
      }
      if (!recovered) {
        showToast(err.message, 'error');
        if (state.alieActiveSession) {
          state.alieActiveSession.messages.push({
            id: Date.now() + 2,
            role: 'error',
            content: err.message,
            tools: [],
            createdAt: new Date().toISOString(),
          });
        }
      }
      const listRes = await bridge.listAlieSessions().catch(() => null);
      if (listRes?.sessions) state.alieSessions = listRes.sessions;
    } finally {
      state.alieStreaming = false;
      state.alieStreamText = '';
      state.alieStreamTools = [];
      render();
      scrollAlieToBottom();
    }
  }

  async function dispatchAliePrompt(prompt, { mode = 'general', newSession = false, label = '' } = {}) {
    if (bridge.hasMatrixBots && bridge.dispatchMatrixAgent) {
      const res = await bridge.dispatchMatrixAgent({
        agent: 'alie',
        prompt,
        mode,
        label,
        newSession,
      });
      if (res?.ok && res.roomId) {
        state.messagesRoomId = res.roomId;
        state.tab = 'messages';
        state.messagesSubTab = 'client';
        showToast('Verstuurd naar ✦ ALIE in Element!', 'ok');
        await loadTabData('messages');
        return res;
      }
    }
    if (bridge.hasEmbeddedAlie) {
      return sendEmbeddedAliePrompt(prompt, { newSession, mode });
    }
    if (bridge.askAlie) {
      return bridge.askAlie(prompt, showToast);
    }
    showToast('ALIE chat is not available on this surface.', 'info');
  }

  async function executeCommandInput(raw) {
    const cmd = String(raw || '').trim();
    if (!cmd) return;
    state.cmdInput = '';

    const lower = cmd.toLowerCase();
    if (lower === '/school' || lower === '/schedule') {
      state.tab = 'school';
      state.schoolSubTab = 'schedule';
      state.cmdResults = null;
      return loadTabData('school');
    }
    if (lower === '/results' || lower === '/scores' || lower === '/km') {
      state.tab = 'school';
      state.schoolSubTab = 'results';
      state.cmdResults = null;
      return loadTabData('school');
    }
    if (lower === '/python') {
      state.tab = 'projects';
      state.taskFilter.projectId = 'python';
      state.cmdResults = null;
      return loadTabData('projects');
    }
    if (lower === '/projects' || lower === '/tasks') {
      state.tab = 'projects';
      state.cmdResults = null;
      return loadTabData('projects');
    }
    if (lower === '/vault' || lower === '/dojo') {
      state.tab = 'vault';
      state.cmdResults = null;
      return loadTabData('vault');
    }
    if (lower === '/rijbewijs' || lower === '/auto' || lower === '/theorie' || lower === '/driving') {
      state.tab = 'driving';
      state.cmdResults = null;
      return loadTabData('driving');
    }
    if (lower === '/messages' || lower === '/chat' || lower === '/element' || lower === '/matrix') {
      state.tab = 'messages';
      state.cmdResults = null;
      return loadTabData('messages');
    }
    if (lower === '/sync' || lower === '/telemetry') {
      state.syncing = true;
      render();
      try {
        const res = await bridge.syncTimetable();
        showToast(res.ok ? `Synced ${res.totalParsed} events.` : res.error || 'Sync failed.', res.ok ? 'ok' : 'error');
      } finally {
        state.syncing = false;
      }
      return loadTabData(state.tab);
    }
    if (lower.startsWith('/task ')) {
      const title = cmd.slice(6).trim();
      if (title) {
        await bridge.upsertTask({ title, priority: 'P2' });
        showToast(`Queued task: ${title}`, 'ok');
        return loadTabData('home');
      }
    }
    if (lower === '/alie' && bridge.hasEmbeddedAlie) {
      state.tab = 'alie';
      state.cmdResults = null;
      return loadTabData('alie');
    }

    if (lower.startsWith('/search ') || !bridge.canMessageAlie) {
      const q = lower.startsWith('/search ') ? cmd.slice(8).trim() : cmd;
      if (!q) return;
      const [docsRes, notesRes] = await Promise.all([
        bridge.searchSchoolDocs({ query: q, limit: 6, includeBlocks: false }).catch(() => ({ documents: [] })),
        bridge.searchNotes({ query: q, limit: 4 }).catch(() => ({ notes: [] })),
      ]);
      state.cmdResults = {
        query: q,
        docs: docsRes.documents || [],
        notes: notesRes.notes || [],
      };
      render();
      return;
    }

    await dispatchAliePrompt(cmd, { newSession: true, mode: 'general' });
  }

  function renderLoginGate() {
    return `
      <div class="login-gate">
        <div class="login-panel">
          <canvas id="loginCoreCanvas" style="width:176px;height:176px;display:block;"></canvas>
          <h1>POLARIS</h1>
          <div class="band-meta">PERSONAL AI OPERATING SYSTEM // PRIVATE LINK</div>
          ${state.loginError ? `<div class="alert-strip danger" style="width:100%;padding:8px 10px;border:1px solid var(--crimson-line);"><span>${esc(state.loginError)}</span></div>` : ''}
          <div style="width:100%;display:flex;flex-direction:column;gap:8px;margin-top:6px;text-align:left;">
            <label for="login-token" class="band-meta">SERVER ACCESS TOKEN</label>
            <div class="form-row">
              <input id="login-token" class="grow" type="${state.showToken ? 'text' : 'password'}" placeholder="Paste access token..." autocomplete="current-password" />
              <button class="btn" type="button" data-action="toggle-show-token" aria-label="Toggle visibility">${icon('eye', { size: 14 })}</button>
            </div>
            <button class="btn btn-primary" style="width:100%;min-height:40px;" data-action="login">${icon('shield', { size: 14 })} Authenticate Device</button>
            <div class="band-meta" style="text-align:center;font-family:var(--font-sans);">Paired once via 30-day HttpOnly session cookie.</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderModal() {
    if (!state.confirmModal) return '';
    const m = state.confirmModal;
    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
        <div class="modal-box">
          <h3 id="modal-heading" class="modal-title">${icon('alert', { size: 16 })} ${esc(m.title)}</h3>
          <p class="modal-desc">${esc(m.desc)}</p>
          <div class="modal-actions">
            <button class="btn btn-ghost" data-action="modal-cancel">Cancel</button>
            <button class="btn ${m.danger ? 'btn-danger' : 'btn-primary'}" data-action="modal-confirm">${esc(m.confirmLabel)}</button>
          </div>
        </div>
      </div>
    `;
  }

  function mountActiveCanvases() {
    cleanupCanvas();
    cleanupCanvas = () => {};

    const coreStatus = getCoreStatus();
    const orbitEl = document.getElementById('orbitCoreCanvas');
    if (orbitEl) {
      cleanupCanvas = mountOrbitCore(orbitEl, {
        status: coreStatus,
        interactive: true,
        onPulse: () => {
          const inp = document.getElementById('home-cmd-input');
          if (inp) inp.focus();
        },
      });
      return;
    }

    const loginEl = document.getElementById('loginCoreCanvas');
    if (loginEl) {
      cleanupCanvas = mountOrbitCore(loginEl, { status: 'nominal', interactive: false });
      return;
    }

    const waveEl = document.getElementById('telemetryWaveform');
    if (waveEl) {
      cleanupCanvas = mountWaveformSignal(waveEl, { status: coreStatus });
    }
  }

  function render() {
    cleanupCanvas();
    cleanupCanvas = () => {};

    if (state.checkingAuth) {
      root.innerHTML = `<div class="login-gate"><div style="display:flex;flex-direction:column;align-items:center;gap:12px;"><canvas id="loginCoreCanvas" style="width:156px;height:156px;"></canvas><div class="band-meta">ESTABLISHING LINK TO POLARIS...</div></div></div>`;
      mountActiveCanvases();
      return;
    }

    if (state.requiresAuth && !state.authenticated) {
      root.innerHTML = renderLoginGate();
      mountActiveCanvases();
      return;
    }

    const navItems = [
      { id: 'home', idx: '00', label: 'Core', short: 'Core', ico: 'spark', badge: null },
      { id: 'school', idx: '01', label: 'School', short: 'School', ico: 'school', badge: null },
      { id: 'projects', idx: '02', label: 'Execution', short: 'Exec', ico: 'projects', badge: state.dashboard?.counts?.openTasks ?? null },
      { id: 'vault', idx: '03', label: 'Vault', short: 'Vault', ico: 'vault', badge: state.dashboard?.counts?.notes ?? null },
      { id: 'sync', idx: '04', label: 'Telemetry', short: 'Sync', ico: 'sync', badge: null },
      { id: 'driving', idx: '05', label: 'Rijbewijs', short: 'Auto B', ico: 'car', badge: null },
      {
        id: 'messages',
        idx: '06',
        label: 'Messages',
        short: 'Msgs',
        ico: 'message',
        badge: state.matrixUnreadCount > 0 ? state.matrixUnreadCount : null,
      },
    ];

    const coreStatus = getCoreStatus();
    const dotCls =
      coreStatus === 'error'
        ? ''
        : coreStatus === 'thinking'
          ? 'thinking'
          : coreStatus === 'attention'
            ? 'warn'
            : 'ok';
    const pillCls =
      coreStatus === 'error'
        ? 'is-error'
        : coreStatus === 'attention'
          ? 'is-warn'
          : 'is-active';
    const statusText =
      coreStatus === 'thinking'
        ? 'ALIE ACTIVE'
        : coreStatus === 'syncing'
          ? 'SYNCING'
          : coreStatus === 'error'
            ? 'ERROR'
            : coreStatus === 'attention'
              ? 'STALE'
              : 'NOMINAL';

    let stageBody = '';
    if (state.tab === 'home') stageBody = renderCoreWorkspace({ state, bridge, coreStatus });
    else if (state.tab === 'school') stageBody = renderSchoolWorkspace({ state, bridge });
    else if (state.tab === 'projects') stageBody = renderExecutionWorkspace({ state, bridge });
    else if (state.tab === 'vault') stageBody = renderVaultWorkspace({ state, bridge });
    else if (state.tab === 'sync') stageBody = renderTelemetryWorkspace({ state, bridge });
    else if (state.tab === 'driving') stageBody = renderDrivingWorkspace({ state });
    else if (state.tab === 'messages') stageBody = renderMessagesWorkspace({ state, bridge });
    else if (state.tab === 'alie') stageBody = renderAlieConsole({ state });

    root.innerHTML = `
      <div class="os-frame">
        <header class="top-strip">
          <button class="strip-brand" data-action="go-tab" data-tab="home" title="Return to 00 Core">
            <span class="pulse-dot ${dotCls}"></span>
            <span>POLARIS</span>
            <span class="sep">// OS</span>
          </button>

          <nav class="top-nav" aria-label="Primary workspaces">
            ${navItems
              .map(
                (item) => `
              <button class="top-nav-btn ${state.tab === item.id ? 'active' : ''}" data-action="go-tab" data-tab="${item.id}">
                <span class="idx">${item.idx}</span>
                <span>${item.label}</span>
                ${item.badge !== null && item.badge !== undefined ? `<span class="cnt">${item.badge}</span>` : ''}
              </button>`,
              )
              .join('')}
          </nav>

          <div class="strip-right">
            <span class="live-clock-text" id="liveAmsterdamClock">${esc(getAmsterdamClock())}</span>
            <span class="live-status-pill ${pillCls}"><span class="pulse-dot ${dotCls}"></span>${statusText}</span>
            ${
              bridge.hasEmbeddedAlie
                ? `<button class="alie-launch-btn ${state.tab === 'alie' ? 'active' : ''}" data-action="go-tab" data-tab="alie" title="Open ALIE Neural Console">${icon('spark', { size: 12 })} ALIE</button>`
                : ''
            }
            <button class="btn btn-sm btn-ghost" data-action="refresh" ${state.loading ? 'disabled' : ''} title="Refresh workspace" aria-label="Refresh">${icon('sync', { size: 13 })}</button>
          </div>
        </header>

        <main class="os-stage">${stageBody}</main>
      </div>

      <nav class="mobile-dock" aria-label="Mobile navigation">
        ${navItems
          .map(
            (item) => `
          <button class="dock-btn ${state.tab === item.id ? 'active' : ''}" data-action="go-tab" data-tab="${item.id}">
            ${icon(item.ico, { size: 17 })}
            <span>${item.short}</span>
            ${item.id === 'messages' && item.badge ? `<span class="dock-badge" id="mobile-msg-badge">${item.badge}</span>` : ''}
          </button>`,
          )
          .join('')}
      </nav>

      ${renderModal()}
      <div id="polaris-toast-slot">${
        state.toast
          ? `<div class="toast is-${state.toast.kind}" role="status">
              ${icon(state.toast.kind === 'error' ? 'alert' : state.toast.kind === 'ok' ? 'check' : 'spark', { size: 14 })}
              <span>${esc(state.toast.message)}</span>
            </div>`
          : ''
      }</div>
    `;

    mountActiveCanvases();
  }

  const clockTimer = setInterval(() => {
    const el = document.getElementById('liveAmsterdamClock');
    if (el) el.textContent = getAmsterdamClock();
  }, 30000);

  // Safely poll same-origin Element Web document.title for unread counts (e.g., "Element [3] | Room")
  // without touching any E2EE message content or reloading the embedded iframe.
  const elementUnreadTimer = setInterval(() => {
    if (state.tab !== 'messages' || state.messagesSubTab !== 'client') return;
    const frame = document.getElementById('polaris-element-frame');
    if (!frame) return;
    try {
      const title = frame.contentDocument?.title || '';
      const m = title.match(/[\[(](\d+)[\])]/);
      const count = m ? Number(m[1]) : 0;
      if (Number.isFinite(count) && count !== state.matrixUnreadCount) {
        state.matrixUnreadCount = count;
        const navBtn = root.querySelector('.top-nav-btn[data-tab="messages"]');
        if (navBtn) {
          let cntEl = navBtn.querySelector('.cnt');
          if (count > 0) {
            if (!cntEl) {
              cntEl = document.createElement('span');
              cntEl.className = 'cnt';
              navBtn.appendChild(cntEl);
            }
            cntEl.textContent = String(count);
          } else if (cntEl) {
            cntEl.remove();
          }
        }
      }
    } catch {
      // Cross-origin or iframe still loading — ignore safely
    }
  }, 3000);

  async function handleLogin() {
    const token = document.getElementById('login-token')?.value?.trim();
    if (!token) {
      state.loginError = 'Enter your server access token.';
      render();
      return;
    }
    state.loginError = '';
    try {
      await bridge.login(token);
      state.authenticated = true;
      await loadTabData('home');
    } catch (err) {
      state.loginError = err.message;
      render();
    }
  }

  root.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;

    try {
      if (action === 'toggle-show-token') {
        state.showToken = !state.showToken;
        const cur = document.getElementById('login-token')?.value || '';
        render();
        const inp = document.getElementById('login-token');
        if (inp) inp.value = cur;
      } else if (action === 'login') {
        await handleLogin();
      } else if (action === 'logout') {
        await bridge.logout();
        state.authenticated = false;
        render();
      } else if (action === 'modal-cancel') {
        state.confirmModal = null;
        render();
      } else if (action === 'modal-confirm') {
        const fn = state.confirmModal?.onConfirm;
        state.confirmModal = null;
        render();
        if (fn) await fn();
      } else if (action === 'close-cmd-results') {
        state.cmdResults = null;
        render();
      } else if (action === 'run-cmd') {
        const val = document.getElementById('home-cmd-input')?.value || '';
        await executeCommandInput(val);
      } else if (action === 'go-tab') {
        state.tab = btn.dataset.tab;
        state.cmdResults = null;
        await loadTabData(state.tab);
      } else if (action === 'school-subtab') {
        state.schoolSubTab = btn.dataset.sub;
        render();
      } else if (action === 'select-km') {
        state.selectedKmCode = btn.dataset.code;
        render();
      } else if (action === 'go-school-results') {
        state.tab = 'school';
        state.schoolSubTab = 'results';
        await loadTabData('school');
      } else if (action === 'open-python-course') {
        state.tab = 'projects';
        state.taskFilter.projectId = 'python';
        await loadTabData('projects');
      } else if (action === 'refresh') {
        await loadTabData(state.tab);
      } else if (action === 'sync-timetable') {
        state.syncing = true;
        render();
        try {
          const res = await bridge.syncTimetable();
          showToast(
            res.ok ? `Synced ${res.totalParsed} timetable events.` : res.error || 'Timetable sync failed.',
            res.ok ? 'ok' : 'error',
          );
        } finally {
          state.syncing = false;
        }
        await loadTabData(state.tab);
      } else if (action === 'scan-school') {
        state.syncing = true;
        render();
        try {
          const res = await bridge.scanSchoolDocs();
          showToast(`Indexed ${res.totalIndexed} school docs (${res.deadlinesImported} deadlines).`, 'ok');
        } finally {
          state.syncing = false;
        }
        await loadTabData(state.tab);
      } else if (action === 'filter-school') {
        state.schoolFilter.query = document.getElementById('school-search-input')?.value || '';
        state.schoolFilter.courseBlock = document.getElementById('school-block-select')?.value || '';
        await reloadSchoolDocsOnly();
      } else if (action === 'pick-school-block') {
        state.schoolFilter.courseBlock = btn.dataset.block || '';
        await reloadSchoolDocsOnly();
      } else if (action === 'open-file') {
        if (bridge.openFile) await bridge.openFile(btn.dataset.path, showToast, btn.dataset.docId);
      } else if (action === 'edit-prep') {
        state.editingEventUid = state.editingEventUid === btn.dataset.uid ? null : btn.dataset.uid;
        render();
      } else if (action === 'save-prep') {
        const uid = btn.dataset.uid;
        const notes = document.getElementById('prep-note-input')?.value ?? '';
        await bridge.updateEventNotes(uid, notes);
        state.editingEventUid = null;
        showToast('Saved class prep note.', 'ok');
        await reloadScheduleOnly();
      } else if (action === 'discover-projects') {
        const res = await bridge.discoverProjects();
        showToast(`Workspace scan complete (${res.discovered} checked, +${res.added} new).`, 'ok');
        await loadTabData('projects');
      } else if (action === 'toggle-edit-project') {
        state.editingProjectId = state.editingProjectId === btn.dataset.id ? null : btn.dataset.id;
        state.decisionProjectId = null;
        render();
      } else if (action === 'toggle-decision-form') {
        state.decisionProjectId = state.decisionProjectId === btn.dataset.id ? null : btn.dataset.id;
        state.editingProjectId = null;
        render();
      } else if (action === 'save-decision') {
        const id = btn.dataset.id;
        const decision = document.getElementById(`dec-title-${id}`)?.value?.trim();
        const rationale = document.getElementById(`dec-why-${id}`)?.value?.trim() || '';
        if (!decision) return showToast('Enter a decision summary first.', 'error');
        await bridge.logDecision({ projectId: id, decision, rationale });
        state.decisionProjectId = null;
        showToast('Decision logged.', 'ok');
        await loadTabData('projects');
      } else if (action === 'save-project') {
        const id = btn.dataset.id;
        await bridge.upsertProject({
          id,
          status: document.getElementById(`ep-status-${id}`)?.value,
          priority: document.getElementById(`ep-priority-${id}`)?.value,
          currentPhase: document.getElementById(`ep-phase-${id}`)?.value,
          nextStep: document.getElementById(`ep-next-${id}`)?.value,
          blocker: document.getElementById(`ep-blocker-${id}`)?.value,
        });
        state.editingProjectId = null;
        showToast('Project updated.', 'ok');
        await loadTabData('projects');
      } else if (action === 'confirm-delete-project') {
        const id = btn.dataset.id;
        const name = btn.dataset.name;
        openConfirm({
          title: `Remove "${name}" from POLARIS`,
          desc: 'Removes this project from POLARIS tracking and ignores it on future workspace discovery. Files on disk are untouched.',
          confirmLabel: 'Remove',
          danger: true,
          onConfirm: async () => {
            await bridge.deleteProject(id);
            state.editingProjectId = null;
            showToast(`Removed "${name}".`, 'ok');
            await loadTabData('projects');
          },
        });
      } else if (action === 'add-task') {
        const title = document.getElementById('new-task-title')?.value?.trim();
        if (!title) return showToast('Enter a task title first.', 'error');
        const dueDate = document.getElementById('new-task-due')?.value || '';
        await bridge.upsertTask({
          title,
          priority: document.getElementById('new-task-priority')?.value || 'P2',
          projectId: document.getElementById('new-task-project')?.value || null,
          dueIso: buildAmsterdamDueIso(dueDate, 17, 0),
          recurrenceRule: document.getElementById('new-task-recur')?.value || '',
        });
        showToast('Task queued.', 'ok');
        await loadTabData('projects');
      } else if (action === 'toggle-task-focus') {
        const id = Number(btn.dataset.id);
        const nextStatus = btn.dataset.status === 'in_progress' ? 'todo' : 'in_progress';
        await bridge.upsertTask({ id, status: nextStatus });
        showToast(nextStatus === 'in_progress' ? 'Marked as Working On.' : 'Returned to queue.', 'ok');
        await loadTabData(state.tab);
      } else if (action === 'complete-task') {
        const res = await bridge.completeTask(Number(btn.dataset.id));
        showToast(res.nextRecurringTask ? 'Done — next recurring task scheduled.' : 'Marked done.', 'ok');
        await loadTabData(state.tab);
      } else if (action === 'confirm-delete-task') {
        const id = Number(btn.dataset.id);
        const title = btn.dataset.title;
        openConfirm({
          title: 'Delete Task',
          desc: `Permanently delete "${title}"?`,
          confirmLabel: 'Delete',
          danger: true,
          onConfirm: async () => {
            await bridge.deleteTask(id);
            showToast('Task deleted.', 'ok');
            await loadTabData('projects');
          },
        });
      } else if (action === 'toggle-note-composer') {
        state.showNoteComposer = !state.showNoteComposer;
        if (!state.showNoteComposer) state.editingNoteId = null;
        render();
      } else if (action === 'edit-note') {
        state.editingNoteId = Number(btn.dataset.id);
        state.showNoteComposer = true;
        render();
        document.getElementById('note-title')?.focus();
      } else if (action === 'cancel-note-edit') {
        state.editingNoteId = null;
        state.showNoteComposer = false;
        render();
      } else if (action === 'filter-note-tag') {
        state.noteTag = btn.dataset.tag || '';
        await reloadNotesOnly();
      } else if (action === 'clear-note-tag') {
        state.noteTag = '';
        await reloadNotesOnly();
      } else if (action === 'toggle-mastery-form') {
        state.showMasteryForm = !state.showMasteryForm;
        render();
      } else if (action === 'toggle-note-expand') {
        const id = Number(btn.dataset.id);
        if (state.expandedNoteIds.has(id)) state.expandedNoteIds.delete(id);
        else state.expandedNoteIds.add(id);
        render();
      } else if (action === 'search-notes') {
        state.noteQuery = document.getElementById('vault-search')?.value || '';
        await reloadNotesOnly();
      } else if (action === 'sync-tine') {
        const res = await bridge.syncTineNotes({});
        if (!res.available) {
          showToast('Tine folder not found on this host (cached notes preserved).', 'info');
        } else {
          showToast(`Synced Tine: ${res.scannedCount} notes (+${res.addedCount} new, ${res.updatedCount} updated).`, 'ok');
        }
        await reloadNotesOnly();
      } else if (action === 'add-note') {
        const title = document.getElementById('note-title')?.value?.trim();
        const bodyMd = document.getElementById('note-body')?.value || '';
        const rawTags = document.getElementById('note-tags')?.value || '';
        if (!title) return showToast('Enter a note title first.', 'error');
        const tags = rawTags.split(',').map((t) => t.trim()).filter(Boolean);
        const payload = state.editingNoteId
          ? { id: state.editingNoteId, title, bodyMd, tags }
          : { title, bodyMd, tags };
        await bridge.upsertNote(payload);
        const wasEdit = Boolean(state.editingNoteId);
        state.editingNoteId = null;
        state.showNoteComposer = false;
        showToast(wasEdit ? 'Knowledge note updated.' : 'Saved to Knowledge Vault.', 'ok');
        await reloadNotesOnly();
      } else if (action === 'confirm-delete-note') {
        const id = Number(btn.dataset.id);
        const title = btn.dataset.title;
        openConfirm({
          title: 'Delete Knowledge Note',
          desc: `Permanently delete "${title}"?`,
          confirmLabel: 'Delete',
          danger: true,
          onConfirm: async () => {
            await bridge.deleteNote(id);
            if (state.editingNoteId === id) {
              state.editingNoteId = null;
              state.showNoteComposer = false;
            }
            showToast('Note deleted.', 'ok');
            await reloadNotesOnly();
          },
        });
      } else if (action === 'save-mastery') {
        const topic = document.getElementById('m-topic')?.value?.trim();
        const course = document.getElementById('m-course')?.value?.trim() || '';
        const mState = document.getElementById('m-state')?.value || 'Blind Spots';
        const evidenceNotes = document.getElementById('m-evidence')?.value?.trim() || '';
        if (!topic) return showToast('Enter a topic first.', 'error');
        await bridge.upsertMastery({ topic, course, state: mState, evidenceNotes });
        state.showMasteryForm = false;
        showToast(`Saved mastery: ${topic} (${mState}).`, 'ok');
        await loadTabData('vault');
      } else if (action === 'save-ical-url') {
        const url = document.getElementById('secret-ical-url')?.value?.trim();
        if (!url) return showToast('Paste your HTTPS Windesheim iCal URL first.', 'error');
        await bridge.setTimetableUrl(url);
        showToast('Saved timetable secret.', 'ok');
        await loadTabData('sync');
      } else if (action === 'create-backup') {
        const res = await bridge.createBackup();
        showToast(`Verified backup: ${res.filename}`, 'ok');
        await loadTabData('sync');
      } else if (action === 'export-snapshot') {
        const res = await bridge.exportSnapshot();
        showToast(`Exported snapshot (${res.counts.tasks} tasks, ${res.counts.notes} notes).`, 'ok');
        await loadTabData('sync');
      } else if (action === 'ask-briefing') {
        await dispatchAliePrompt(
          'ALIE, geef me een korte POLARIS-briefing in het Nederlands: actieve Datapunt-focus, eerstvolgende lessen, Python-voortgang en de belangrijkste volgende stap.',
          { newSession: true, mode: 'briefing' },
        );
      } else if (action === 'ask-next-prep') {
        const nextEv = [...(state.dashboard?.todayClasses || []), ...(state.dashboard?.upcomingClasses || [])][0];
        const detail = nextEv
          ? `les "${nextEv.summary}" (${formatDateTime(nextEv.startIso)}${nextEv.location ? `, lokaal ${nextEv.location}` : ''})`
          : 'mijn eerstvolgende Windesheim-les';
        await dispatchAliePrompt(
          `ALIE, gebruik Voorbereidingsmodus voor ${detail}. Check mijn Brightspace-documenten, resultaten en Study Dojo mastery in POLARIS en geef een korte sneak peek: waar gaat de les over, wat kan ik verwachten, welke documenten zijn handig en 1 snelle warm-up vraag.`,
          { newSession: true, mode: 'prep' },
        );
      } else if (action === 'ask-prep') {
        const topic = btn.dataset.topic || 'deze les';
        const when = btn.dataset.when || '';
        const loc = btn.dataset.loc || '';
        const notes = btn.dataset.notes || '';
        await dispatchAliePrompt(
          `ALIE, gebruik Voorbereidingsmodus voor les "${topic}"${when ? ` (${when}${loc ? `, lokaal ${loc}` : ''})` : ''}${notes ? `. Mijn eigen notities: ${notes}` : ''}. Check mijn Brightspace-documenten en Study Dojo mastery in POLARIS en geef een korte sneak peek: waar gaat de les over, wat kan ik verwachten, welke documenten zijn relevant en 1 snelle warm-up vraag.`,
          { newSession: true, mode: 'prep' },
        );
      } else if (action === 'ask-dojo') {
        await dispatchAliePrompt(
          `ALIE, start een AI Study Dojo sessie over "${btn.dataset.topic}". Check eerst mijn POLARIS mastery status en relevante schooldocumenten.`,
          { newSession: true, mode: 'dojo' },
        );
      } else if (action === 'alie-set-mode') {
        state.alieMode = btn.dataset.mode || 'general';
        render();
      } else if (action === 'alie-new-session') {
        state.alieActiveSession = null;
        state.alieDraft = '';
        render();
        document.getElementById('alie-chat-input')?.focus();
      } else if (action === 'alie-pick-session') {
        const res = await bridge.getAlieSession(btn.dataset.id);
        state.alieActiveSession = res.session || null;
        render();
        scrollAlieToBottom();
      } else if (action === 'alie-delete-session') {
        const sid = btn.dataset.id;
        const title = btn.dataset.title || 'this thread';
        openConfirm({
          title: 'Delete ALIE Thread',
          desc: `Remove "${title}" from POLARIS history?`,
          confirmLabel: 'Delete',
          danger: true,
          onConfirm: async () => {
            await bridge.deleteAlieSession(sid);
            if (state.alieActiveSession?.id === sid) state.alieActiveSession = null;
            showToast('Deleted thread.', 'ok');
            await loadTabData('alie');
          },
        });
      } else if (action === 'alie-send') {
        const val = document.getElementById('alie-chat-input')?.value || state.alieDraft;
        await sendEmbeddedAliePrompt(val, { newSession: !state.alieActiveSession?.id });
      } else if (action === 'alie-stop') {
        await bridge.cancelAlieTurn();
        showToast('Stopping ALIE...', 'info');
      } else if (action === 'alie-quick-prompt') {
        await sendEmbeddedAliePrompt(btn.dataset.prompt, {
          newSession: true,
          mode: btn.dataset.mode || 'general',
        });
      } else if (action === 'driving-subtab') {
        state.drivingSubTab = btn.dataset.sub || 'overzicht';
        if (state.drivingSubTab === 'cursus' && !state.drivingLesson && state.drivingDashboard?.currentLesson?.id) {
          const lRes = await bridge.getDrivingLesson(state.drivingDashboard.currentLesson.id);
          state.drivingLesson = lRes.lesson || null;
        } else if (state.drivingSubTab === 'fouten') {
          const mistRes = await bridge.listDrivingMistakes({
            topicId: state.drivingMistakeTopic || '',
            unresolvedOnly: state.drivingMistakeOpenOnly ? 'true' : 'false',
            limit: 80,
          });
          state.drivingMistakes = mistRes.mistakes || [];
        }
        render();
      } else if (action === 'driving-rec-go') {
        const recAct = btn.dataset.recAction;
        if (recAct === 'open_lesson' && btn.dataset.lessonId) {
          state.drivingSubTab = 'cursus';
          const lRes = await bridge.getDrivingLesson(btn.dataset.lessonId);
          state.drivingLesson = lRes.lesson || null;
          render();
        } else if (recAct === 'practice_topic' || recAct === 'review_topic') {
          state.drivingSubTab = 'oefenen';
          state.drivingPracticeTopic = btn.dataset.topicId || '';
          state.drivingPracticeDiff = '';
          await loadDrivingPracticeSet({
            topicId: state.drivingPracticeTopic,
            mode: recAct === 'review_topic' ? 'review' : 'practice',
            limit: 10,
          });
        } else if (recAct === 'start_exam') {
          state.drivingSubTab = 'eind';
          render();
        }
      } else if (action === 'driving-search') {
        const q = document.getElementById('driving-search-input')?.value?.trim() || '';
        state.drivingSearchQuery = q;
        if (!q) {
          state.drivingSearchResults = null;
          render();
        } else {
          state.drivingSearchResults = await bridge.searchDriving(q);
          render();
        }
      } else if (action === 'driving-clear-search') {
        state.drivingSearchQuery = '';
        state.drivingSearchResults = null;
        render();
      } else if (action === 'driving-open-lesson') {
        const id = btn.dataset.id;
        if (!id) return;
        state.drivingSubTab = 'cursus';
        const lRes = await bridge.getDrivingLesson(id);
        state.drivingLesson = lRes.lesson || null;
        render();
      } else if (action === 'driving-save-lesson-notes') {
        const id = btn.dataset.id;
        const notes = document.getElementById('driving-lesson-note')?.value ?? '';
        await bridge.saveDrivingLesson(id, { notes });
        if (state.drivingLesson?.id === id) state.drivingLesson.userNotes = notes;
        showToast('Lesnotitie opgeslagen.', 'ok');
        await reloadDrivingDataOnly();
      } else if (action === 'driving-toggle-lesson-complete') {
        const id = btn.dataset.id;
        const nextCompleted = btn.dataset.completed !== '1';
        const notes = document.getElementById('driving-lesson-note')?.value ?? state.drivingLesson?.userNotes ?? '';
        await bridge.saveDrivingLesson(id, { completed: nextCompleted, notes });
        if (state.drivingLesson?.id === id) {
          state.drivingLesson.completed = nextCompleted;
          state.drivingLesson.userNotes = notes;
        }
        showToast(nextCompleted ? 'Les afgerond! Start nu de korte lestoets.' : 'Les weer geopend.', 'ok');
        await reloadDrivingDataOnly();
      } else if (action === 'driving-start-practice') {
        const topicId = btn.dataset.topic || '';
        const lessonId = btn.dataset.lesson || '';
        const mode = btn.dataset.mode || 'practice';
        state.drivingSubTab = 'oefenen';
        state.drivingPracticeTopic = topicId;
        state.drivingPracticeDiff = '';
        await loadDrivingPracticeSet({ topicId, lessonId, mode, limit: lessonId ? 10 : 10 });
      } else if (action === 'driving-load-practice') {
        const mode = btn.dataset.mode || 'practice';
        const topicId = mode === 'mixed' ? '' : (document.getElementById('driving-practice-topic')?.value ?? state.drivingPracticeTopic);
        const difficulty = document.getElementById('driving-practice-diff')?.value ?? state.drivingPracticeDiff;
        state.drivingPracticeTopic = topicId;
        state.drivingPracticeDiff = difficulty;
        await loadDrivingPracticeSet({
          topicId,
          difficulty,
          mode,
          limit: mode === 'mixed' ? 15 : 10,
        });
      } else if (action === 'driving-answer') {
        const questionId = btn.dataset.qid;
        const selectedIndex = Number(btn.dataset.idx);
        const fb = await bridge.submitDrivingAnswer({
          questionId,
          selectedIndex,
          mode: state.drivingPracticeMode || 'practice',
        });
        state.drivingLastFeedback = fb;
        await reloadDrivingDataOnly();
      } else if (action === 'driving-load-followup') {
        const followUp = state.drivingLastFeedback?.followUpQuestion;
        if (followUp) {
          const insertAt = (state.drivingPracticeIndex || 0) + 1;
          state.drivingPracticeQuestions.splice(insertAt, 0, followUp);
          state.drivingPracticeIndex = insertAt;
          state.drivingLastFeedback = null;
          render();
        }
      } else if (action === 'driving-next-question') {
        if (state.drivingPracticeIndex + 1 < state.drivingPracticeQuestions.length) {
          state.drivingPracticeIndex += 1;
          state.drivingLastFeedback = null;
          render();
        }
      } else if (action === 'driving-start-exam') {
        const questionCount = Number(btn.dataset.count || 50);
        const durationSeconds = Number(btn.dataset.duration || 1800);
        const res = await bridge.startDrivingExam({ questionCount, durationSeconds });
        state.drivingSubTab = 'eind';
        state.drivingActiveExam = res.exam;
        state.drivingExamIndex = 0;
        state.drivingExamAnswers = {};
        state.drivingExamElapsedSec = 0;
        state.drivingExamReview = null;
        startExamTimer();
        render();
      } else if (action === 'driving-exam-jump') {
        state.drivingExamIndex = Number(btn.dataset.idx || 0);
        render();
      } else if (action === 'driving-exam-pick') {
        const qid = btn.dataset.qid;
        const idx = Number(btn.dataset.idx);
        state.drivingExamAnswers[qid] = idx;
        render();
      } else if (action === 'driving-submit-exam') {
        const active = state.drivingActiveExam;
        if (!active) return;
        const unanswered = active.questionCount - Object.keys(state.drivingExamAnswers).length;
        if (unanswered > 0) {
          openConfirm({
            title: 'Oefenexamen inleveren',
            desc: `Je hebt nog ${unanswered} van de ${active.questionCount} vragen niet beantwoord. Onbeantwoorde vragen tellen als fout. Toch inleveren?`,
            confirmLabel: 'Inleveren & Nakijken',
            danger: false,
            onConfirm: () => submitActiveDrivingExam(),
          });
        } else {
          await submitActiveDrivingExam();
        }
      } else if (action === 'driving-view-exam') {
        const res = await bridge.getDrivingExam(Number(btn.dataset.id));
        state.drivingExamReview = res.exam || null;
        state.drivingSubTab = 'eind';
        render();
      } else if (action === 'driving-close-exam-review') {
        state.drivingExamReview = null;
        render();
      } else if (action === 'messages-subtab') {
        state.messagesSubTab = btn.dataset.sub || 'client';
        render();
      } else if (action === 'messages-toggle-expand') {
        state.messagesExpanded = !state.messagesExpanded;
        const shell = root.querySelector('.messages-client-shell');
        if (shell) {
          shell.classList.toggle('is-expanded', state.messagesExpanded);
          btn.textContent = state.messagesExpanded ? 'Compact View' : 'Focus Height';
        } else {
          render();
        }
      } else if (action === 'messages-reload-frame') {
        const frame = document.getElementById('polaris-element-frame');
        if (frame) {
          const hash = state.messagesRoomId ? `#/room/${encodeURIComponent(state.messagesRoomId)}` : '';
          frame.src = `/element/${hash}`;
          showToast('Reloading Element client...', 'info');
        }
      } else if (action === 'messages-open-room') {
        const roomId = btn.dataset.room || '';
        if (!roomId) return;
        state.messagesRoomId = roomId;
        const frame = document.getElementById('polaris-element-frame');
        const nextHash = `#/room/${encodeURIComponent(roomId)}`;
        if (frame) {
          try {
            if (frame.contentWindow?.location) {
              frame.contentWindow.location.hash = nextHash;
            } else {
              frame.src = `/element/${nextHash}`;
            }
          } catch {
            frame.src = `/element/${nextHash}`;
          }
        } else {
          render();
        }
      } else if (action === 'matrix-backup' && bridge.createMatrixBackup) {
        state.matrixBackingUp = true;
        render();
        try {
          const res = await bridge.createMatrixBackup();
          showToast(`Matrix backup saved: ${res.filename}`, 'ok');
          const matrixRes = await bridge.getMatrixStatus().catch(() => null);
          if (matrixRes?.matrix) state.matrixStatus = matrixRes.matrix;
        } finally {
          state.matrixBackingUp = false;
          render();
        }
      } else if (action === 'attach-project' && bridge.attachContext) {
        const res = await bridge.getProject(btn.dataset.id);
        if (res.project) {
          await bridge.attachContext(`Project: ${res.project.name}`, JSON.stringify(res.project, null, 2), showToast);
        }
      } else if (action === 'attach-note' && bridge.attachContext) {
        const note = state.notes.find((n) => n.id === Number(btn.dataset.id));
        if (note) {
          await bridge.attachContext(`Note: ${note.title}`, `# ${note.title}\n\n${note.bodyMd}`, showToast);
        }
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  root.addEventListener('input', (e) => {
    if (e.target.id === 'home-cmd-input') {
      state.cmdInput = e.target.value;
    } else if (e.target.id === 'alie-chat-input') {
      state.alieDraft = e.target.value;
    } else if (e.target.id === 'driving-search-input') {
      state.drivingSearchQuery = e.target.value;
    }
  });

  root.addEventListener('change', async (e) => {
    if (e.target.id === 'toggle-done-tasks') {
      state.taskFilter.includeDone = e.target.checked;
      await reloadTasksOnly();
    } else if (e.target.id === 'filter-task-project') {
      state.taskFilter.projectId = e.target.value;
      await reloadTasksOnly();
    } else if (e.target.id === 'toggle-holidays') {
      state.showHolidays = e.target.checked;
      await reloadScheduleOnly();
    } else if (e.target.id === 'toggle-done-deadlines') {
      state.showCompletedDeadlines = e.target.checked;
      render();
    } else if (e.target.id === 'results-block-filter') {
      state.resultsBlockFilter = e.target.value;
      render();
    } else if (e.target.id === 'driving-practice-topic') {
      state.drivingPracticeTopic = e.target.value;
    } else if (e.target.id === 'driving-practice-diff') {
      state.drivingPracticeDiff = e.target.value;
    } else if (e.target.id === 'driving-mistake-topic') {
      state.drivingMistakeTopic = e.target.value;
      await reloadDrivingDataOnly();
    } else if (e.target.id === 'driving-mistake-open-only') {
      state.drivingMistakeOpenOnly = e.target.checked;
      await reloadDrivingDataOnly();
    } else if (e.target.classList?.contains('driving-conf-select')) {
      const topicId = e.target.dataset.topicId;
      const confidence = e.target.value;
      try {
        await bridge.setDrivingConfidence({ topicId, confidence });
        showToast('Zekerheidsniveau bijgewerkt.', 'ok');
        await reloadDrivingDataOnly();
      } catch (err) {
        showToast(err.message, 'error');
      }
    } else if (e.target.id === 'alie-mobile-select') {
      const sid = e.target.value;
      if (!sid) {
        state.alieActiveSession = null;
        render();
      } else {
        const res = await bridge.getAlieSession(sid);
        state.alieActiveSession = res.session || null;
        render();
        scrollAlieToBottom();
      }
    }
  });

  root.addEventListener('keydown', async (e) => {
    if (e.key === 'Escape') {
      if (state.confirmModal) {
        state.confirmModal = null;
        render();
      } else if (state.cmdResults) {
        state.cmdResults = null;
        render();
      }
      return;
    }
    if (e.key === 'Enter') {
      if (e.target.id === 'login-token') {
        e.preventDefault();
        await handleLogin();
      } else if (e.target.id === 'home-cmd-input') {
        e.preventDefault();
        await executeCommandInput(e.target.value);
      } else if (e.target.id === 'alie-chat-input' && !e.shiftKey) {
        e.preventDefault();
        await sendEmbeddedAliePrompt(e.target.value, { newSession: !state.alieActiveSession?.id });
      } else if (e.target.id === 'school-search-input') {
        e.preventDefault();
        state.schoolFilter.query = e.target.value;
        state.schoolFilter.courseBlock = document.getElementById('school-block-select')?.value || '';
        await reloadSchoolDocsOnly();
      } else if (e.target.id === 'vault-search') {
        e.preventDefault();
        state.noteQuery = e.target.value;
        await reloadNotesOnly();
      } else if (e.target.id === 'new-task-title') {
        e.preventDefault();
        root.querySelector('[data-action="add-task"]')?.click();
      } else if (e.target.id === 'driving-search-input') {
        e.preventDefault();
        root.querySelector('[data-action="driving-search"]')?.click();
      }
    }
  });

  function handleGlobalKeydown(e) {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const cmdInput = document.getElementById('home-cmd-input');
    if (cmdInput) {
      e.preventDefault();
      cmdInput.focus();
    }
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleGlobalKeydown);
  }

  return {
    state,
    render,
    loadTabData,
    setAuthState({ authenticated, checkingAuth = false }) {
      state.authenticated = authenticated;
      state.checkingAuth = checkingAuth;
      render();
    },
    applyExternalDashboard(dashboard, tab) {
      state.dashboard = dashboard;
      if (tab) state.tab = tab;
      state.loading = false;
      render();
      if (state.tab === 'home') {
        hydrateHomeContext();
      } else {
        loadTabData(state.tab);
      }
    },
    destroy() {
      clearInterval(clockTimer);
      clearInterval(elementUnreadTimer);
      stopExamTimer();
      clearTimeout(showToast._t);
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', handleGlobalKeydown);
      }
      cleanupCanvas();
      cleanupCanvas = () => {};
    },
  };
}
