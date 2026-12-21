import { mountOrbitCore, mountWaveformSignal } from './canvas-fx.mjs';
import { icon } from './icons.mjs';
import { parseScoreRatio, renderCompetencyRadar } from './radar.mjs';

export function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInlineMd(escapedLine) {
  return escapedLine
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
}

export function renderSafeMarkdown(raw) {
  const src = String(raw || '').replace(/\r\n/g, '\n');
  if (!src.trim()) return '';

  // Split around fenced code blocks first so code never gets parsed as prose
  const parts = src.split(/(```[\s\S]*?```)/g);
  const out = [];

  for (const part of parts) {
    if (part.startsWith('```') && part.endsWith('```')) {
      const inner = part.slice(3, -3).replace(/^[a-zA-Z0-9_+-]*\n/, '');
      out.push(`<pre><code>${esc(inner)}</code></pre>`);
      continue;
    }

    const lines = part.split('\n');
    let listType = null; // 'ul' | 'ol'
    let para = [];

    const flushPara = () => {
      if (para.length > 0) {
        out.push(`<p>${para.join('<br/>')}</p>`);
        para = [];
      }
    };
    const closeList = () => {
      if (listType) {
        out.push(`</${listType}>`);
        listType = null;
      }
    };

    for (const rawLine of lines) {
      const trimmed = rawLine.trim();
      if (!trimmed) {
        flushPara();
        closeList();
        continue;
      }
      const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        flushPara();
        closeList();
        const tag = hMatch[1].length <= 2 ? 'h3' : 'h4';
        out.push(`<${tag}>${renderInlineMd(esc(hMatch[2]))}</${tag}>`);
        continue;
      }
      const ulMatch = trimmed.match(/^[-*•]\s+(.+)$/);
      if (ulMatch) {
        flushPara();
        if (listType !== 'ul') {
          closeList();
          listType = 'ul';
          out.push('<ul>');
        }
        out.push(`<li>${renderInlineMd(esc(ulMatch[1]))}</li>`);
        continue;
      }
      const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
      if (olMatch) {
        flushPara();
        if (listType !== 'ol') {
          closeList();
          listType = 'ol';
          out.push('<ol>');
        }
        out.push(`<li>${renderInlineMd(esc(olMatch[1]))}</li>`);
        continue;
      }
      closeList();
      para.push(renderInlineMd(esc(trimmed)));
    }
    flushPara();
    closeList();
  }

  return out.join('');
}

function getAmsterdamGreeting() {
  const h = Number(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Amsterdam',
      hour: '2-digit',
      hour12: false,
    }).format(new Date()),
  );
  if (h >= 5 && h < 12) return 'Good morning';
  if (h >= 12 && h < 18) return 'Good afternoon';
  return 'Good evening';
}

function getAmsterdamClock() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

function formatDateTime(iso) {
  if (!iso) return '—';
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return `${iso} (All day)`;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('nl-NL', {
    timeZone: 'Europe/Amsterdam',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

function formatTimeRange(startIso, endIso, isAllDay) {
  if (isAllDay || /^\d{4}-\d{2}-\d{2}$/.test(startIso || '')) {
    return { day: startIso || '—', time: 'All day' };
  }
  const s = new Date(startIso);
  const e = endIso ? new Date(endIso) : null;
  if (Number.isNaN(s.getTime())) return { day: startIso, time: '' };
  const day = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  }).format(s);
  const fmt = (dt) =>
    new Intl.DateTimeFormat('nl-NL', {
      timeZone: 'Europe/Amsterdam',
      hour: '2-digit',
      minute: '2-digit',
    }).format(dt);
  return {
    day,
    time: e && !Number.isNaN(e.getTime()) ? `${fmt(s)}–${fmt(e)}` : fmt(s),
  };
}

function countdownLabel(dueIso, todayDate) {
  if (!dueIso || !todayDate) return '';
  const ms = Date.parse(`${dueIso.slice(0, 10)}T00:00:00Z`) - Date.parse(`${todayDate}T00:00:00Z`);
  if (Number.isNaN(ms)) return '';
  const days = Math.round(ms / 86400000);
  if (days < 0) return `${Math.abs(days)}d overdue`;
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  return `in ${days}d`;
}

function tagClassForLevel(level) {
  const l = String(level || '').toLowerCase();
  if (l.includes('boven')) return 'tag-boven';
  if (l.includes('op niveau') || l === 'done' || l === 'verified' || l === 'ok') return 'tag-ok';
  if (l.includes('deels') || l.includes('ontwikkeling') || l.includes('progress') || l.includes('repair') || l === 'partial') {
    return 'tag-warn';
  }
  if (l.includes('blind') || l.includes('error') || l.includes('blocked')) return 'tag-danger';
  if (l.includes('niet gepubliceerd')) return '';
  return 'tag-info';
}

function renderSteppedBar(done, total, maxSegs = 11) {
  const steps = Math.max(1, Math.min(total || maxSegs, maxSegs));
  const filled = total > 0 ? Math.round((done / total) * steps) : 0;
  const cells = [];
  for (let i = 0; i < steps; i += 1) {
    const cls = i < filled ? 'done' : i === filled && done < total ? 'active' : '';
    cells.push(`<div class="step-seg ${cls}"></div>`);
  }
  return `<div class="step-bar" style="--steps:${steps}">${cells.join('')}</div>`;
}

export function createPolarisApp({ root, bridge }) {
  let cleanupCanvas = () => {};

  const state = {
    requiresAuth: Boolean(bridge.requiresAuth),
    authenticated: !bridge.requiresAuth,
    checkingAuth: Boolean(bridge.requiresAuth),
    loginError: '',
    showToken: false,

    tab: 'home', // 'home' | 'school' | 'projects' | 'vault' | 'sync'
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
    expandedNoteIds: new Set(),
    showNoteComposer: false,
    showMasteryForm: false,
    mastery: [],
    syncStatus: null,
    serverVitals: null,
    syncthingInfo: null,

    alieSessions: [],
    alieActiveSession: null,
    alieStreaming: false,
    alieStreamText: '',
    alieStreamTools: [],
    alieDraft: '',
  };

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
    if (state.syncing || state.loading) return 'syncing';
    const sh = state.dashboard?.syncHealth;
    if (!sh) return 'nominal';
    if (sh.timetableLatest?.status === 'error') return 'error';
    if (!sh.timetableConfigured || sh.timetableStale) return 'attention';
    return 'nominal';
  }

  async function hydrateHomeContext() {
    // Only needed if an older server payload omitted embedded KM/mastery summaries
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

  async function loadTabData(tab = state.tab) {
    if (!state.authenticated) return;
    state.loading = true;
    render();
    try {
      if (tab === 'home') {
        const dashRes = await bridge.getDashboard('home');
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
        state.projects = projRes.projects || [];
        state.tasks = taskRes.tasks || [];
      } else if (tab === 'vault') {
        const [notesRes, masteryRes] = await Promise.all([
          bridge.searchNotes({ query: state.noteQuery || undefined, limit: 60 }),
          bridge.listMastery({}),
        ]);
        state.notes = notesRes.notes || [];
        state.mastery = masteryRes.items || [];
      } else if (tab === 'sync') {
        const [syncRes, vitalsRes, stRes] = await Promise.all([
          bridge.getSyncStatus({ historyLimit: 20 }),
          bridge.getServerVitals ? bridge.getServerVitals().catch(() => null) : Promise.resolve(null),
          bridge.getSyncthingInfo ? bridge.getSyncthingInfo().catch(() => null) : Promise.resolve(null),
        ]);
        state.syncStatus = syncRes;
        state.serverVitals = vitalsRes?.vitals || null;
        state.syncthingInfo = stRes || null;
      } else if (tab === 'alie' && bridge.hasEmbeddedAlie) {
        const res = await bridge.listAlieSessions();
        state.alieSessions = res.sessions || [];
        const targetId = state.alieActiveSession?.id || state.alieSessions[0]?.id || null;
        if (targetId) {
          const full = await bridge.getAlieSession(targetId).catch(() => null);
          state.alieActiveSession = full?.session || null;
        }
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      state.loading = false;
      render();
      if (tab === 'alie') scrollAlieToBottom();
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
        : `<span class="band-meta">THINKING &amp; CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>`;
    }
    const toolsEl = document.getElementById('alie-stream-tools');
    if (toolsEl && state.alieStreamTools.length > 0) {
      toolsEl.innerHTML = state.alieStreamTools
        .map((t) => `<span class="tag tag-info">${esc(t)}</span>`)
        .join('');
    }
    scrollAlieToBottom();
  }

  async function sendEmbeddedAliePrompt(rawPrompt, { newSession = false, mode = 'general' } = {}) {
    const prompt = String(rawPrompt || '').trim();
    if (!prompt || !bridge.hasEmbeddedAlie) return;
    if (state.alieStreaming) {
      showToast('ALIE is already responding. Wait a moment or tap Stop.', 'info');
      return;
    }

    state.tab = 'alie';
    state.alieDraft = '';
    if (newSession) {
      state.alieActiveSession = null;
    }

    const existingId = state.alieActiveSession?.id || null;
    if (!state.alieActiveSession) {
      state.alieActiveSession = {
        id: '',
        title: prompt.slice(0, 72),
        mode,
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

    let activeSessionId = existingId;
    try {
      const done = await bridge.streamAlieChat({
        sessionId: existingId,
        prompt,
        mode,
        onEvent: (eventName, payload) => {
          if (eventName === 'session' && payload.sessionId) {
            activeSessionId = payload.sessionId;
            if (state.alieActiveSession) {
              state.alieActiveSession.id = payload.sessionId;
              state.alieActiveSession.title = payload.title || state.alieActiveSession.title;
            }
          } else if (eventName === 'tool' && payload.toolName) {
            if (!state.alieStreamTools.includes(payload.toolName)) {
              state.alieStreamTools.push(payload.toolName);
              updateAlieStreamDom();
            }
          } else if (eventName === 'delta' && payload.text) {
            state.alieStreamText += payload.text;
            updateAlieStreamDom();
          }
        },
      });

      if (done?.sessionId) activeSessionId = done.sessionId;
      if (done?.message && state.alieActiveSession) {
        state.alieActiveSession.messages.push(done.message);
      } else if (state.alieStreamText && state.alieActiveSession) {
        state.alieActiveSession.messages.push({
          id: Date.now() + 1,
          role: 'assistant',
          content: state.alieStreamText,
          tools: [...state.alieStreamTools],
          createdAt: new Date().toISOString(),
        });
      }
      const listRes = await bridge.listAlieSessions().catch(() => null);
      if (listRes?.sessions) state.alieSessions = listRes.sessions;
    } catch (err) {
      // If mobile Safari paused the connection mid-turn, poll server until saved response arrives
      let recovered = false;
      if (activeSessionId) {
        showToast('Reconnecting to POLARIS server...', 'info');
        for (let attempt = 0; attempt < 30; attempt += 1) {
          await new Promise((r) => setTimeout(r, 2000));
          const check = await bridge.getAlieSession(activeSessionId).catch(() => null);
          if (check?.session && !check.busy) {
            state.alieActiveSession = check.session;
            recovered = true;
            break;
          }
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

  async function dispatchAliePrompt(prompt, { mode = 'general', newSession = false } = {}) {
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

    // Built-in instant OS navigation & actions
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
    if (lower === '/sync') {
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

    // Search command or fallback unified search when ALIE messaging isn't present on surface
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

    // Dispatch natural language directly to ALIE (embedded server console or Antigravity side-pane)
    await dispatchAliePrompt(cmd, { newSession: true, mode: 'general' });
  }

  function renderOrbitHome() {
    const d = state.dashboard;
    if (!d) {
      return `<div class="orbit-home" style="justify-content:center;align-items:center;"><canvas id="orbitCoreCanvas" class="orbit-canvas"></canvas><div class="core-kicker">INITIALIZING POLARIS CORE...</div></div>`;
    }

    const sh = d.syncHealth;
    const allUpcoming = [...d.todayClasses, ...d.upcomingClasses].slice(0, 4);
    const activeTask = d.urgentTasks.find((t) => t.status === 'in_progress') || d.urgentTasks[0] || null;
    const queuedTasks = d.urgentTasks.filter((t) => t !== activeTask).slice(0, 2);

    const pythonProj = d.activeProjects.find((p) => p.id === 'python') || d.activeProjects[0] || null;
    const polarisProj = d.activeProjects.find((p) => p.id === 'polaris') || null;
    const latestKm =
      d.latestKennismeting ||
      state.schoolResults.filter((r) => r.category === 'kennismeting').slice(-1)[0] ||
      null;
    const kmEntries = latestKm?.scores
      ? Object.entries(latestKm.scores)
          .map(([comp, cell]) => ({ comp, ...cell, ratio: parseScoreRatio(cell.score).ratio }))
          .sort((a, b) => b.ratio - a.ratio)
      : [];
    const topComp = kmEntries[0] || null;
    const focusComp = kmEntries.length > 1 ? kmEntries[kmEntries.length - 1] : null;
    const inRepair = Array.isArray(d.inRepairMastery)
      ? d.inRepairMastery.slice(0, 2)
      : state.mastery.filter((m) => m.state === 'In Repair').slice(0, 2);
    const inRepairCount = d.studySnapshot?.inRepair ?? inRepair.length;

    const activeCd = activeTask ? countdownLabel(activeTask.dueIso, d.todayDate) : '';
    const nextClass = allUpcoming[0] || null;
    const nextClassFmt = nextClass ? formatTimeRange(nextClass.startIso, nextClass.endIso, nextClass.isAllDay) : null;

    let alertStrip = '';
    if (!sh.timetableConfigured) {
      alertStrip = `<div class="alert-strip warn"><span>Windesheim timetable feed is not configured. Add it safely in Telemetry.</span><button class="btn btn-sm" data-action="go-tab" data-tab="sync">Configure</button></div>`;
    } else if (sh.timetableLatest?.status === 'error') {
      alertStrip = `<div class="alert-strip danger"><span>Last timetable sync failed (cached classes preserved): ${esc(sh.timetableLatest.errorMessage)}</span><button class="btn btn-sm" data-action="sync-timetable">Retry</button></div>`;
    } else if (sh.timetableStale) {
      alertStrip = `<div class="alert-strip info"><span>Timetable cache is over 6h old (last sync: ${esc(formatDateTime(sh.timetableLastSuccess?.finishedAt))}).</span><button class="btn btn-sm btn-crimson" data-action="sync-timetable">Refresh</button></div>`;
    }

    const cmdPlaceholder = bridge.canMessageAlie
      ? 'Prompt ALIE directly, or run /search, /task, /sync, /python, /results...'
      : 'Search 470 school docs & vault notes, or run /task <title>, /sync, /python, /results...';

    return `
      ${alertStrip}
      <div class="orbit-home">
        <div class="orbit-grid">
          <!-- UPPER LEFT: 01 // ACTIVE DELIVERABLE LOCK -->
          <section class="hud-bracket">
            <div class="hud-head">
              <span>01 // DELIVERABLE LOCK</span>
              <button class="hud-link" data-action="go-tab" data-tab="school">OPEN &rarr;</button>
            </div>
            ${
              activeTask
                ? `
              <div class="hud-title">${esc(activeTask.title)}</div>
              <div class="hud-line">
                <span>Status</span>
                <strong class="mono" style="color:${activeTask.status === 'in_progress' ? 'var(--warn)' : 'var(--crimson-hot)'};">${activeTask.status === 'in_progress' ? 'WORKING ON' : esc(activeTask.priority)}${activeCd ? ` &middot; ${esc(activeCd.toUpperCase())}` : ''}</strong>
              </div>
              <div class="hud-line">
                <span>Deadline</span>
                <strong class="mono">${esc(activeTask.dueIso ? formatDateTime(activeTask.dueIso) : activeTask.deadlineLabel || 'In class')}</strong>
              </div>
              ${queuedTasks
                .map(
                  (qt) => `<div class="hud-line"><span>${esc(qt.title)}</span><span class="mono">${esc(qt.dueIso ? qt.dueIso.slice(5, 10) : qt.deadlineLabel)}</span></div>`,
                )
                .join('')}
              <div class="form-row" style="margin-top:4px;">
                <button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${activeTask.id}">${icon('check', { size: 12 })} Mark Done</button>
                ${bridge.canMessageAlie ? `<button class="btn btn-sm btn-ghost" data-action="ask-dojo" data-topic="${esc(activeTask.title)}">Ask ALIE</button>` : ''}
              </div>`
                : `<div class="hud-title">No urgent deadlines</div><div class="hud-line"><span>All active deliverables clear</span><span class="mono">${d.counts.openTasks} open</span></div>`
            }
          </section>

          <!-- CENTERPIECE: LIVING ALIE ORBITAL CORE -->
          <div class="orbit-core-column">
            <canvas id="orbitCoreCanvas" class="orbit-canvas" title="Click to pulse ALIE Core"></canvas>
            <div class="core-kicker">ALIE CORE // ${getCoreStatus().toUpperCase()}</div>
            <h2 class="core-greeting">${esc(getAmsterdamGreeting())}.</h2>
            <p class="core-readout">
              ${
                activeTask
                  ? `Focus on <strong>${esc(activeTask.title)}</strong>${activeCd ? ` (${esc(activeCd)})` : ''}. `
                  : ''
              }${
                nextClassFmt
                  ? `Next class: <strong>${esc(nextClass.summary)}</strong> on ${esc(nextClassFmt.day)}.`
                  : `${d.counts.schoolDocuments} school docs &middot; ${d.counts.openTasks} open items.`
              }
            </p>
          </div>

          <!-- UPPER RIGHT: 02 // NEXT SCHEDULE VECTOR -->
          <section class="hud-bracket align-right">
            <div class="hud-head">
              <span>02 // SCHEDULE VECTOR</span>
              <button class="hud-link" data-action="go-tab" data-tab="school">TIMETABLE &rarr;</button>
            </div>
            ${
              allUpcoming.length > 0
                ? `
              <div class="hud-title">${esc(allUpcoming[0].summary)}</div>
              ${allUpcoming
                .map((ev, idx) => {
                  const tf = formatTimeRange(ev.startIso, ev.endIso, ev.isAllDay);
                  const isExam = /kennismeting|datapunt/i.test(ev.summary);
                  return `<div class="hud-line">
                    <strong class="mono" style="color:${isExam ? 'var(--crimson-hot)' : idx === 0 ? 'var(--text)' : 'var(--silver)'};">${esc(tf.day)} ${esc(tf.time.split('–')[0])}</strong>
                    <span>${esc(ev.summary)}${ev.location ? ` [${esc(ev.location)}]` : ''}</span>
                  </div>`;
                })
                .join('')}`
                : `<div class="hud-title">No cached sessions</div><div class="hud-line"><span>Run timetable sync</span><button class="hud-link" data-action="sync-timetable">SYNC NOW</button></div>`
            }
          </section>

          <!-- LOWER LEFT: 03 // EXECUTION TRACKS -->
          <section class="hud-bracket">
            <div class="hud-head">
              <span>03 // EXECUTION TRACKS</span>
              <button class="hud-link" data-action="open-python-course">PYTHON &rarr;</button>
            </div>
            ${
              pythonProj
                ? `
              <div class="hud-title">${esc(pythonProj.name)}</div>
              <div class="hud-line"><span>Phase</span><strong>${esc(pythonProj.currentPhase || 'Active')}</strong></div>
              <div class="hud-line"><span>Modules</span><span class="mono">${pythonProj.doneTasks}/${pythonProj.openTasks + pythonProj.doneTasks} completed &middot; Self-paced</span></div>
              ${renderSteppedBar(pythonProj.doneTasks, pythonProj.openTasks + pythonProj.doneTasks, 11)}
              ${polarisProj ? `<div class="hud-line" style="margin-top:4px;"><span>POLARIS OS</span><span class="mono">${esc(polarisProj.currentPhase || polarisProj.status)}</span></div>` : ''}`
                : `<div class="hud-title">No active tracks</div>`
            }
          </section>

          <!-- LOWER RIGHT: 04 // COMPETENCY & MEMORY -->
          <section class="hud-bracket align-right">
            <div class="hud-head">
              <span>04 // COMPETENCY &amp; MEMORY</span>
              <button class="hud-link" data-action="go-school-results">RADAR &rarr;</button>
            </div>
            <div class="hud-title">${latestKm ? `${esc(latestKm.code)} Signal` : 'Study Dojo'}</div>
            ${
              topComp
                ? `<div class="hud-line"><strong style="color:var(--ok);">${esc(topComp.comp)} ${esc(topComp.score)}</strong><span>${esc(topComp.level)}</span></div>`
                : ''
            }
            ${
              focusComp
                ? `<div class="hud-line"><strong style="color:var(--warn);">${esc(focusComp.comp)} ${esc(focusComp.score)}</strong><span>${esc(focusComp.level)}</span></div>`
                : ''
            }
            ${
              inRepair.length > 0
                ? `<div class="hud-line"><strong style="color:var(--warn);">In Repair (${inRepairCount})</strong><span>${esc(inRepair[0].topic.slice(0, 34))}${inRepair[0].topic.length > 34 ? '…' : ''}</span></div>`
                : `<div class="hud-line"><strong class="mono">${d.studySnapshot.verified}/${d.studySnapshot.total}</strong><span>Study Dojo Verified</span></div>`
            }
            <div class="hud-line">
              <span class="mono">${d.counts.schoolDocuments} docs &middot; ${d.counts.notes} notes</span>
              <span class="mono">${esc(bridge.modeLabel || 'LOCAL')}</span>
            </div>
          </section>
        </div>

        <!-- LIVING ALIE COMMAND BAR -->
        <div class="cmd-dock-wrap">
          ${
            state.cmdResults
              ? `<div class="cmd-results-tray">
                  <div class="band-header">
                    <span class="band-kicker">SEARCH // "${esc(state.cmdResults.query)}"</span>
                    <button class="hud-link" data-action="close-cmd-results">CLOSE [ESC]</button>
                  </div>
                  ${
                    state.cmdResults.docs.length === 0 && state.cmdResults.notes.length === 0
                      ? `<div class="band-meta">No matching school documents or Knowledge Vault notes.</div>`
                      : `
                    ${state.cmdResults.notes
                      .map(
                        (n) => `<div class="hud-line"><strong>[NOTE] ${esc(n.title)}</strong><button class="hud-link" data-action="go-tab" data-tab="vault">OPEN VAULT</button></div>`,
                      )
                      .join('')}
                    ${state.cmdResults.docs
                      .map(
                        (doc) => `<div class="hud-line">
                          <span><strong>[${esc(doc.courseBlock)}]</strong> ${esc(doc.tocTitle || doc.filename)}</span>
                          ${bridge.canOpenFile ? `<button class="hud-link" data-action="open-file" data-doc-id="${esc(doc.id)}" data-path="${esc(doc.absPath)}">OPEN</button>` : `<span class="mono">${esc(doc.rootName)}</span>`}
                        </div>`,
                      )
                      .join('')}`
                  }
                </div>`
              : ''
          }
          <div class="cmd-bar">
            <span class="cmd-prefix">${bridge.canMessageAlie ? 'ALIE>' : 'CMD>'}</span>
            <input id="home-cmd-input" type="text" placeholder="${esc(cmdPlaceholder)}" value="${esc(state.cmdInput)}" />
            <button class="btn btn-sm btn-primary" data-action="run-cmd">Execute</button>
          </div>
          <div class="cmd-chips">
            ${bridge.canMessageAlie ? `<button class="cmd-chip" data-action="ask-next-prep">${icon('target', { size: 11 })} Volgende Les Voorbereiden</button>` : ''}
            ${bridge.canMessageAlie ? `<button class="cmd-chip" data-action="ask-briefing">${icon('spark', { size: 11 })} Dagelijkse Briefing</button>` : ''}
            <button class="cmd-chip" data-action="sync-timetable">${icon('sync', { size: 11 })} Sync Timetable</button>
            <button class="cmd-chip" data-action="go-school-results">${icon('award', { size: 11 })} KM1–KM5 Radar</button>
            <button class="cmd-chip" data-action="open-python-course">${icon('book', { size: 11 })} Python M0–M10</button>
            <button class="cmd-chip" data-action="go-tab" data-tab="vault">${icon('vault', { size: 11 })} Study Dojo</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderSchoolMonolith() {
    const allSchoolDeadlines = state.tasks.filter(
      (t) => t.source === 'brightspace_html' || t.source === 'windesheim_results',
    );
    const visibleDeadlines = state.showCompletedDeadlines
      ? allSchoolDeadlines
      : allSchoolDeadlines.filter((t) => t.status !== 'done');
    const doneCount = allSchoolDeadlines.filter((t) => t.status === 'done').length;

    const kms = state.schoolResults.filter((r) => r.category === 'kennismeting');
    const selectedKm = kms.find((k) => k.code === state.selectedKmCode) || kms[kms.length - 1] || null;
    const dps = state.schoolResults.filter(
      (r) => r.category === 'datapunt' && (!state.resultsBlockFilter || r.courseBlock === state.resultsBlockFilter),
    );
    const resultBlocks = [
      ...new Set(state.schoolResults.filter((r) => r.category === 'datapunt').map((r) => r.courseBlock)),
    ];
    const blockOptions = (state.schoolDocs.blocks || [])
      .map(
        (b) =>
          `<option value="${esc(b.courseBlock)}" ${state.schoolFilter.courseBlock === b.courseBlock ? 'selected' : ''}>${esc(b.courseBlock)} (${b.count})</option>`,
      )
      .join('');

    let body = '';
    if (state.schoolSubTab === 'schedule') {
      body = `
        <div class="mono-split">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${icon('calendar', { size: 14 })} 01.A // POST-HOLIDAY SCHEDULE (60D)</span>
              <div class="stream-actions">
                <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                  <input id="toggle-holidays" type="checkbox" ${state.showHolidays ? 'checked' : ''} /> HOLIDAYS
                </label>
                <button class="btn btn-sm btn-primary" data-action="sync-timetable" ${state.syncing ? 'disabled' : ''}>${icon('sync', { size: 12 })} Sync</button>
              </div>
            </div>
            <div class="stream-list">
              ${
                state.schedule.length === 0
                  ? `<div class="empty-hairline">No upcoming sessions cached. Click Sync to fetch your latest Windesheim schedule.</div>`
                  : state.schedule
                      .map((ev) => {
                        const tf = formatTimeRange(ev.startIso, ev.endIso, ev.isAllDay);
                        const isExam = /kennismeting|datapunt/i.test(ev.summary);
                        return `
                  <div class="stream-row ${isExam ? 'is-focus' : ''}" style="flex-direction:column;">
                    <div class="sched-row">
                      <div class="sched-time">
                        <div class="sched-day">${esc(tf.day)}</div>
                        <div>${esc(tf.time)}</div>
                      </div>
                      <div class="stream-main">
                        <div class="stream-title">${esc(ev.summary)}</div>
                        <div class="stream-sub">
                          ${ev.location ? `<span class="mono">${icon('pin', { size: 11 })} ${esc(ev.location)}</span>` : ''}
                          ${ev.teacher ? `<span>${esc(ev.teacher)}</span>` : ''}
                        </div>
                        ${ev.userPrepNotes ? `<div class="next-callout" style="margin-top:6px;"><strong>Prep:</strong> ${esc(ev.userPrepNotes)}</div>` : ''}
                      </div>
                      <div class="stream-actions">
                        <button class="btn btn-sm" data-action="edit-prep" data-uid="${esc(ev.uid)}">${state.editingEventUid === ev.uid ? 'Close' : 'Note'}</button>
                        ${bridge.canMessageAlie ? `<button class="btn btn-sm btn-primary" data-action="ask-prep" data-topic="${esc(ev.summary)}" data-when="${esc(`${tf.day} ${tf.time}`)}" data-loc="${esc(ev.location || '')}" data-notes="${esc(ev.userPrepNotes || '')}">Voorbereiden</button>` : ''}
                        ${bridge.canMessageAlie ? `<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${esc(ev.summary)}">Dojo</button>` : ''}
                      </div>
                    </div>
                    ${
                      state.editingEventUid === ev.uid
                        ? `<div class="form-row" style="width:100%;margin-top:8px;">
                            <input id="prep-note-input" class="grow" type="text" placeholder="Class preparation notes..." value="${esc(ev.userPrepNotes)}" />
                            <button class="btn btn-sm btn-primary" data-action="save-prep" data-uid="${esc(ev.uid)}">Save</button>
                          </div>`
                        : ''
                    }
                  </div>`;
                      })
                      .join('')
              }
            </div>
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${icon('target', { size: 14 })} 01.B // DATAPUNTEN (${visibleDeadlines.length} SHOWN &middot; ${doneCount} DONE)</span>
              <div class="stream-actions">
                <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                  <input id="toggle-done-deadlines" type="checkbox" ${state.showCompletedDeadlines ? 'checked' : ''} /> DONE
                </label>
                <button class="btn btn-sm" data-action="scan-school">Re-Scan</button>
              </div>
            </div>
            <div class="stream-list">
              ${
                visibleDeadlines.length === 0
                  ? `<div class="empty-hairline">No active Datapunten queued. Toggle DONE to view completed deliverables.</div>`
                  : visibleDeadlines
                      .map(
                        (t) => `
                  <div class="stream-row ${t.status === 'in_progress' ? 'is-focus' : ''}">
                    <div class="stream-main">
                      <div class="stream-title">
                        <span class="tag ${t.status === 'done' ? 'tag-ok' : t.status === 'in_progress' ? 'tag-warn' : 'tag-info'}">${esc(t.status === 'in_progress' ? 'Working On' : t.status)}</span>
                        <span>${esc(t.title)}</span>
                      </div>
                      <div class="stream-sub">
                        <span>${esc(t.courseBlock)}</span>
                        <span class="mono">${esc(t.dueIso ? formatDateTime(t.dueIso) : t.deadlineLabel || 'In class')}</span>
                      </div>
                      ${t.notes ? `<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${esc(t.notes.slice(0, 160))}${t.notes.length > 160 ? '…' : ''}</div>` : ''}
                    </div>
                    <div class="stream-actions">
                      ${t.status !== 'done' ? `<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${t.id}">${icon('check', { size: 12 })} Done</button>` : ''}
                    </div>
                  </div>`,
                      )
                      .join('')
              }
            </div>
          </section>
        </div>
      `;
    } else if (state.schoolSubTab === 'results') {
      const cols = ['Analyseren', 'Adviseren', 'Ontwerpen', 'Realiseren', 'Manage & Control'];
      body = `
        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${icon('award', { size: 14 })} 01.B // COMPETENCY RADAR &amp; KENNISMETING MATRIX</span>
            <div class="km-selector" role="group" aria-label="Select Kennismeting for radar">
              ${kms
                .map(
                  (km) =>
                    `<button class="km-btn ${selectedKm?.code === km.code ? 'active' : ''}" data-action="select-km" data-code="${esc(km.code)}">${esc(km.code)}</button>`,
                )
                .join('')}
            </div>
          </div>

          <div class="radar-shell">
            <div>
              ${renderCompetencyRadar(selectedKm)}
              ${selectedKm?.notes ? `<div class="band-meta" style="text-align:center;font-family:var(--font-sans);margin-top:4px;">${esc(selectedKm.notes)}</div>` : ''}
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Test</th>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
                <tbody>
                  ${kms
                    .map(
                      (km) => `
                    <tr style="${selectedKm?.code === km.code ? 'background:var(--crimson-soft);' : ''}">
                      <td class="mono"><strong>${esc(km.code)}</strong></td>
                      ${cols
                        .map((c) => {
                          const cell = km.scores[c];
                          if (!cell) return `<td class="band-meta">—</td>`;
                          return `<td><span class="tag ${tagClassForLevel(cell.level)}" title="${esc(cell.level)}">${esc(cell.score)}</span></td>`;
                        })
                        .join('')}
                    </tr>`,
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${icon('target', { size: 14 })} DATAPUNTEN ASSESSMENT LEDGER (${dps.length})</span>
            <select id="results-block-filter" aria-label="Filter results by block">
              <option value="">All course blocks</option>
              ${resultBlocks.map((b) => `<option value="${esc(b)}" ${state.resultsBlockFilter === b ? 'selected' : ''}>${esc(b)}</option>`).join('')}
            </select>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Code</th><th>Block</th><th>Status</th><th>Criteria Breakdown</th></tr></thead>
              <tbody>
                ${dps
                  .map(
                    (dp) => `
                  <tr>
                    <td><strong class="mono">${esc(dp.code)}</strong><div class="band-meta" style="font-family:var(--font-sans);">${esc(dp.title)}</div></td>
                    <td>${esc(dp.courseBlock)}</td>
                    <td><span class="tag ${tagClassForLevel(dp.overallStatus)}">${esc(dp.overallStatus)}</span></td>
                    <td style="color:var(--silver);">${esc(dp.notes)}</td>
                  </tr>`,
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>
      `;
    } else {
      body = `
        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${icon('file', { size: 14 })} 01.C // SCHOOL DOCUMENT ARCHIVE (${state.schoolDocs.totalCount} FILES, READ-ONLY)</span>
            <button class="btn btn-sm" data-action="scan-school">${icon('sync', { size: 12 })} Re-Scan Exports</button>
          </div>
          <div class="form-row">
            <input id="school-search-input" class="grow" type="text" placeholder="Search DP23, MQTT, ESP32, SQL, Reader..." value="${esc(state.schoolFilter.query)}" />
            <select id="school-block-select" aria-label="Filter docs by block">
              <option value="">All course blocks</option>
              ${blockOptions}
            </select>
            <button class="btn btn-primary" data-action="filter-school">${icon('search', { size: 13 })} Search</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Document</th><th>Block &amp; Tags</th><th>Root</th>${bridge.canOpenFile || bridge.canMessageAlie ? '<th>Actions</th>' : ''}</tr></thead>
              <tbody>
                ${
                  (state.schoolDocs.documents || []).length === 0
                    ? `<tr><td colspan="4"><div class="empty-hairline">No matching documents found.</div></td></tr>`
                    : state.schoolDocs.documents
                        .map(
                          (doc) => `
                    <tr>
                      <td>
                        <div class="stream-title">
                          <span class="tag">${esc((doc.ext || '').replace('.', '').toUpperCase() || 'FILE')}</span>
                          <span>${esc(doc.tocTitle || doc.filename)}</span>
                          ${doc.isDuplicateContent ? `<span class="tag">DUP</span>` : ''}
                        </div>
                        <div class="band-meta" style="margin-top:2px;">${esc(doc.relPath)}</div>
                      </td>
                      <td>${esc(doc.courseBlock)}${doc.inferredTag ? `<div class="band-meta">${esc(doc.inferredTag)}</div>` : ''}</td>
                      <td class="band-meta">${esc(doc.rootName)}</td>
                      ${
                        bridge.canOpenFile || bridge.canMessageAlie
                          ? `<td><div class="stream-actions">
                              ${bridge.canOpenFile ? `<button class="btn btn-sm" data-action="open-file" data-doc-id="${esc(doc.id)}" data-path="${esc(doc.absPath)}">Open</button>` : ''}
                              ${bridge.canMessageAlie ? `<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${esc(doc.tocTitle || doc.filename)}">Dojo</button>` : ''}
                            </div></td>`
                          : ''
                      }
                    </tr>`,
                        )
                        .join('')
                }
              </tbody>
            </table>
          </div>
        </section>
      `;
    }

    return `
      <div class="monolith-page">
        <div class="sub-strip">
          <div class="sub-tabs" role="tablist">
            <button class="sub-tab ${state.schoolSubTab === 'schedule' ? 'active' : ''}" data-action="school-subtab" data-sub="schedule">A // Schedule &amp; Deadlines</button>
            <button class="sub-tab ${state.schoolSubTab === 'results' ? 'active' : ''}" data-action="school-subtab" data-sub="results">B // Competency Radar &amp; Results (${state.schoolResults.length})</button>
            <button class="sub-tab ${state.schoolSubTab === 'docs' ? 'active' : ''}" data-action="school-subtab" data-sub="docs">C // Archive (${state.schoolDocs.totalCount})</button>
          </div>
          <span class="band-meta">WINDESHEIM HBO-ICT // BC1 26-27</span>
        </div>
        ${body}
      </div>
    `;
  }

  function renderExecutionMonolith() {
    const projOptions = state.projects
      .map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`)
      .join('');

    return `
      <div class="monolith-page">
        <div class="mono-split left-narrow">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${icon('projects', { size: 14 })} 02.A // ACTIVE TRACKS (${state.projects.length})</span>
              <button class="btn btn-sm" data-action="discover-projects">Discover</button>
            </div>

            ${
              state.projects.length === 0
                ? `<div class="empty-hairline">No projects tracked.</div>`
                : state.projects
                    .map((p) => {
                      const total = p.openTasks + p.doneTasks;
                      const isEditing = state.editingProjectId === p.id;
                      const isDec = state.decisionProjectId === p.id;
                      return `
                <div class="track-block">
                  <div class="band-header">
                    <div class="stream-title">
                      <span>${esc(p.name)}</span>
                      <span class="tag tag-crimson">${esc(p.priority)}</span>
                      <span class="tag tag-info">${esc(p.status)}</span>
                    </div>
                    <div class="stream-actions">
                      <button class="btn btn-sm" data-action="toggle-edit-project" data-id="${esc(p.id)}">${isEditing ? 'Close' : 'Edit'}</button>
                      <button class="btn btn-sm" data-action="toggle-decision-form" data-id="${esc(p.id)}">+ Decision</button>
                      ${bridge.canAttachContext ? `<button class="btn btn-sm" data-action="attach-project" data-id="${esc(p.id)}">${icon('attach', { size: 12 })}</button>` : ''}
                    </div>
                  </div>
                  <div class="stream-sub">
                    ${p.currentPhase ? `<span>${esc(p.currentPhase)}</span>` : ''}
                    <span class="mono">${p.doneTasks}/${total} DONE</span>
                    <span class="mono">${p.decisions.length} DECISIONS</span>
                  </div>
                  ${total > 0 ? renderSteppedBar(p.doneTasks, total, 11) : ''}
                  ${p.nextStep ? `<div class="next-callout"><strong>Next:</strong> ${esc(p.nextStep)}</div>` : ''}
                  ${p.blocker ? `<div class="alert-strip danger" style="padding:7px 10px;"><span><strong>Blocker:</strong> ${esc(p.blocker)}</span></div>` : ''}
                  ${
                    p.docs.length > 0 && (bridge.canOpenLocalPath ?? bridge.canOpenFile)
                      ? `<div class="form-row">
                          <span class="band-meta">DOCS:</span>
                          ${p.docs
                            .slice(0, 4)
                            .map(
                              (dp) =>
                                `<button class="btn btn-sm btn-ghost" data-action="open-file" data-path="${esc(dp)}">${icon('file', { size: 11 })} ${esc(dp.split(/[\\/]/).pop())}</button>`,
                            )
                            .join('')}
                        </div>`
                      : ''
                  }
                  ${
                    p.decisions.length > 0
                      ? `<div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);"><strong style="color:var(--text);">Decision:</strong> ${esc(p.decisions[0].decision)}</div>`
                      : ''
                  }
                  ${
                    isDec
                      ? `<div class="form-row" style="flex-direction:column;align-items:stretch;padding-top:6px;">
                          <input id="dec-title-${esc(p.id)}" type="text" placeholder="Decision made..." />
                          <input id="dec-why-${esc(p.id)}" type="text" placeholder="Rationale..." />
                          <div class="form-row">
                            <button class="btn btn-sm btn-primary" data-action="save-decision" data-id="${esc(p.id)}">Record Decision</button>
                          </div>
                        </div>`
                      : ''
                  }
                  ${
                    isEditing
                      ? `<div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid var(--line-faint);">
                          <div class="form-row">
                            <select id="ep-status-${esc(p.id)}">
                              ${['active', 'planned', 'paused', 'completed', 'archived']
                                .map((s) => `<option value="${s}" ${p.status === s ? 'selected' : ''}>${s}</option>`)
                                .join('')}
                            </select>
                            <select id="ep-priority-${esc(p.id)}">
                              ${['P1', 'P2', 'P3'].map((pr) => `<option value="${pr}" ${p.priority === pr ? 'selected' : ''}>${pr}</option>`).join('')}
                            </select>
                            <input id="ep-phase-${esc(p.id)}" class="grow" type="text" placeholder="Phase" value="${esc(p.currentPhase)}" />
                          </div>
                          <input id="ep-next-${esc(p.id)}" type="text" placeholder="Next concrete step" value="${esc(p.nextStep)}" />
                          <input id="ep-blocker-${esc(p.id)}" type="text" placeholder="Blocker (empty if none)" value="${esc(p.blocker)}" />
                          <div class="form-row" style="justify-content:space-between;">
                            <button class="btn btn-sm btn-primary" data-action="save-project" data-id="${esc(p.id)}">Save</button>
                            <button class="btn btn-sm btn-danger" data-action="confirm-delete-project" data-id="${esc(p.id)}" data-name="${esc(p.name)}">Remove</button>
                          </div>
                        </div>`
                      : ''
                  }
                </div>`;
                    })
                    .join('')
            }
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${icon('check', { size: 14 })} 02.B // MISSION QUEUE &amp; MODULES (${state.tasks.length})</span>
              <div class="stream-actions">
                <select id="filter-task-project" aria-label="Filter tasks by project">
                  <option value="">All projects</option>
                  ${state.projects
                    .map(
                      (p) =>
                        `<option value="${esc(p.id)}" ${state.taskFilter.projectId === p.id ? 'selected' : ''}>${esc(p.name)}</option>`,
                    )
                    .join('')}
                </select>
                <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                  <input id="toggle-done-tasks" type="checkbox" ${state.taskFilter.includeDone ? 'checked' : ''} /> DONE
                </label>
              </div>
            </div>

            <div class="form-row">
              <input id="new-task-title" class="grow" type="text" placeholder="Add a concrete task or study milestone..." />
              <select id="new-task-priority" aria-label="Priority"><option value="P1">P1</option><option value="P2" selected>P2</option><option value="P3">P3</option></select>
              <select id="new-task-project" aria-label="Project"><option value="">No project</option>${projOptions}</select>
            </div>
            <div class="form-row">
              <input id="new-task-due" type="date" aria-label="Optional due date" />
              <select id="new-task-recur" aria-label="Recurrence"><option value="">One-off</option><option value="daily">Daily</option><option value="weekdays">Weekdays</option><option value="weekly">Weekly</option></select>
              <button class="btn btn-primary" data-action="add-task">${icon('plus', { size: 13 })} Queue Task</button>
            </div>

            <div class="stream-list">
              ${
                state.tasks.length === 0
                  ? `<div class="empty-hairline">No tasks in this filter.</div>`
                  : state.tasks
                      .map(
                        (t) => `
                  <div class="stream-row ${t.status === 'in_progress' ? 'is-focus' : ''}">
                    <div class="stream-main">
                      <div class="stream-title" style="${t.status === 'done' ? 'text-decoration:line-through;opacity:0.55;' : ''}">
                        <span class="tag ${t.priority === 'P1' ? 'tag-crimson' : t.priority === 'P2' ? 'tag-info' : ''}">${esc(t.priority)}</span>
                        ${t.status === 'in_progress' ? `<span class="tag tag-warn">Working On</span>` : ''}
                        <span>${esc(t.title)}</span>
                      </div>
                      <div class="stream-sub">
                        <span class="mono">${esc(t.dueIso ? formatDateTime(t.dueIso) : t.deadlineLabel || 'Self-paced')}</span>
                        ${t.projectId ? `<span class="tag">${esc(t.projectId)}</span>` : ''}
                        ${t.recurrenceRule ? `<span class="tag">Recurs: ${esc(t.recurrenceRule)}</span>` : ''}
                      </div>
                      ${t.notes ? `<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${esc(t.notes.slice(0, 150))}${t.notes.length > 150 ? '…' : ''}</div>` : ''}
                    </div>
                    <div class="stream-actions">
                      ${t.status !== 'done' ? `<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${t.id}">${icon('check', { size: 12 })} Done</button>` : ''}
                      <button class="btn btn-sm btn-ghost" data-action="confirm-delete-task" data-id="${t.id}" data-title="${esc(t.title)}" aria-label="Delete task">${icon('trash', { size: 13 })}</button>
                    </div>
                  </div>`,
                      )
                      .join('')
              }
            </div>
          </section>
        </div>
      </div>
    `;
  }

  function renderVaultMonolith() {
    const groups = [
      { key: 'In Repair', label: 'IN REPAIR // PRIORITY FOCUS', cls: 'tag-warn' },
      { key: 'Blind Spots', label: 'BLIND SPOTS // QUEUED', cls: 'tag-danger' },
      { key: 'Verified', label: 'VERIFIED MASTERY', cls: 'tag-ok' },
    ];
    const verifiedCount = state.mastery.filter((m) => m.state === 'Verified').length;

    return `
      <div class="monolith-page">
        <div class="mono-split even">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${icon('vault', { size: 14 })} 03.A // KNOWLEDGE VAULT (${state.notes.length})</span>
              <button class="btn btn-sm btn-primary" data-action="toggle-note-composer">${state.showNoteComposer ? 'Close' : '+ New Note'}</button>
            </div>
            <div class="form-row">
              <input id="vault-search" class="grow" type="text" placeholder="Full-text search notes (FTS5)..." value="${esc(state.noteQuery)}" />
              <button class="btn" data-action="search-notes">${icon('search', { size: 13 })} Search</button>
            </div>
            ${
              state.showNoteComposer
                ? `<div class="track-block" style="border-top:1px solid var(--crimson-line);padding-top:12px;">
                    <div class="form-row">
                      <input id="note-title" class="grow" type="text" placeholder="Note title..." />
                      <input id="note-tags" type="text" placeholder="tags (comma-separated)" />
                    </div>
                    <textarea id="note-body" placeholder="Markdown notes, troubleshooting discoveries, summaries..."></textarea>
                    <div class="form-row">
                      <button class="btn btn-sm btn-primary" data-action="add-note">Save Entry</button>
                    </div>
                  </div>`
                : ''
            }
            <div class="stream-list">
              ${
                state.notes.length === 0
                  ? `<div class="empty-hairline">No knowledge entries match this query.</div>`
                  : state.notes
                      .map((n) => {
                        const expanded = state.expandedNoteIds.has(n.id);
                        const body = expanded || n.bodyMd.length <= 260 ? n.bodyMd : `${n.bodyMd.slice(0, 260)}…`;
                        return `
                  <div class="stream-row" style="flex-direction:column;">
                    <div class="band-header" style="width:100%;">
                      <div class="stream-title">${esc(n.title)}</div>
                      <div class="stream-actions">
                        ${n.bodyMd.length > 260 ? `<button class="btn btn-sm btn-ghost" data-action="toggle-note-expand" data-id="${n.id}">${expanded ? 'Collapse' : 'Read Full'}</button>` : ''}
                        ${bridge.canAttachContext ? `<button class="btn btn-sm" data-action="attach-note" data-id="${n.id}">${icon('attach', { size: 12 })}</button>` : ''}
                        <button class="btn btn-sm btn-ghost" data-action="confirm-delete-note" data-id="${n.id}" data-title="${esc(n.title)}" aria-label="Delete note">${icon('trash', { size: 13 })}</button>
                      </div>
                    </div>
                    <div class="stream-sub">
                      ${(n.tags || []).map((tg) => `<span class="tag">${esc(tg)}</span>`).join('')}
                      <span class="mono">${esc(formatDateTime(n.updatedAt))}</span>
                    </div>
                    <div class="note-body">${esc(body)}</div>
                  </div>`;
                      })
                      .join('')
              }
            </div>
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${icon('spark', { size: 14 })} 03.B // STUDY DOJO MASTERY (${verifiedCount}/${state.mastery.length})</span>
              <button class="btn btn-sm" data-action="toggle-mastery-form">${state.showMasteryForm ? 'Close' : '+ Track Topic'}</button>
            </div>
            ${renderSteppedBar(verifiedCount, state.mastery.length, Math.min(state.mastery.length || 9, 12))}
            ${
              state.showMasteryForm
                ? `<div class="track-block" style="border-top:1px solid var(--crimson-line);padding-top:12px;">
                    <div class="form-row">
                      <input id="m-topic" class="grow" type="text" placeholder="Topic name..." />
                      <input id="m-course" type="text" placeholder="Course / Track" />
                    </div>
                    <div class="form-row">
                      <select id="m-state">
                        <option value="Blind Spots">Blind Spots</option>
                        <option value="In Repair">In Repair</option>
                        <option value="Verified">Verified (requires evidence)</option>
                      </select>
                      <input id="m-evidence" class="grow" type="text" placeholder="Concrete evidence of independent mastery..." />
                    </div>
                    <div class="form-row">
                      <button class="btn btn-sm btn-primary" data-action="save-mastery">Save Mastery</button>
                    </div>
                  </div>`
                : ''
            }
            ${groups
              .map((g) => {
                const items = state.mastery.filter((m) => m.state === g.key);
                if (items.length === 0) return '';
                return `
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <div class="band-meta" style="margin-bottom:4px;">${esc(g.label)} (${items.length})</div>
                    <div class="stream-list">
                      ${items
                        .map(
                          (m) => `
                        <div class="stream-row">
                          <div class="stream-main">
                            <div class="stream-title"><span class="tag ${g.cls}">${esc(m.state)}</span> ${esc(m.topic)}</div>
                            <div class="stream-sub">
                              ${m.course ? `<span>${esc(m.course)}</span>` : ''}
                              ${m.evidenceNotes ? `<span>${esc(m.evidenceNotes)}</span>` : ''}
                            </div>
                          </div>
                          ${bridge.canMessageAlie ? `<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${esc(m.topic)}">Practice</button>` : ''}
                        </div>`,
                        )
                        .join('')}
                    </div>
                  </div>`;
              })
              .join('') || `<div class="empty-hairline">No Study Dojo topics tracked yet.</div>`}
          </section>
        </div>
      </div>
    `;
  }

  function renderTelemetryMonolith() {
    const s = state.syncStatus;
    if (!s) return `<div class="mono-band"><div class="empty-hairline">Loading system telemetry...</div></div>`;

    return `
      <div class="monolith-page">
        <div class="mono-split even" style="border-bottom:1px solid var(--line);">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${icon('shield', { size: 14 })} 04.A // ALIE SIGNAL &amp; TIMETABLE SECRET</span>
              <span class="tag ${s.timetableSecret?.configured ? 'tag-ok' : 'tag-warn'}">${s.timetableSecret?.configured ? 'Configured' : 'Unconfigured'}</span>
            </div>
            <canvas id="telemetryWaveform" class="waveform-canvas" aria-hidden="true"></canvas>
            <div class="band-meta" style="font-family:var(--font-sans);">
              Saved strictly inside owner-only <code>secrets.json</code> (outside Git and never exposed to LLM context).
              ${s.timetableSecret?.maskedUrl ? `<div class="mono" style="margin-top:6px;color:var(--text);word-break:break-all;">${esc(s.timetableSecret.maskedUrl)}</div>` : ''}
            </div>
            <div class="form-row">
              <input id="secret-ical-url" class="grow" type="password" placeholder="Update Windesheim HTTPS iCal URL..." />
              <button class="btn btn-primary" data-action="save-ical-url">Save Secret</button>
            </div>
            <div class="form-row">
              <button class="btn btn-crimson" data-action="sync-timetable" ${state.syncing ? 'disabled' : ''}>${icon('sync', { size: 12 })} Sync Timetable</button>
              <button class="btn" data-action="scan-school">${icon('file', { size: 12 })} Scan School Docs</button>
              ${bridge.canLogout ? `<button class="btn btn-danger" data-action="logout">${icon('logout', { size: 12 })} Sign Out</button>` : ''}
            </div>
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${icon('backup', { size: 14 })} 04.B // VERIFIED BACKUPS &amp; SNAPSHOTS</span>
              <span class="band-meta">${(s.backups || []).length} RETAINED</span>
            </div>
            <div class="band-meta" style="font-family:var(--font-sans);">
              Online SQLite snapshots pass <code>PRAGMA integrity_check</code> and strictly exclude <code>secrets.json</code>.
            </div>
            <div class="form-row">
              <button class="btn btn-primary" data-action="create-backup">${icon('backup', { size: 12 })} Create Backup</button>
              <button class="btn" data-action="export-snapshot">${icon('export', { size: 12 })} Export JSON + MD</button>
            </div>
            <div class="stream-list">
              ${
                (s.backups || []).length === 0
                  ? `<div class="empty-hairline">No backups created yet.</div>`
                  : s.backups
                      .slice(0, 5)
                      .map(
                        (b) => `
                  <div class="stream-row">
                    <div class="stream-main">
                      <div class="stream-title mono" style="font-size:11.5px;">${esc(b.filename)}</div>
                      <div class="stream-sub"><span>${(b.sizeBytes / 1024).toFixed(1)} KB</span><span class="mono">${esc(formatDateTime(b.createdAt))}</span></div>
                    </div>
                    <span class="tag tag-ok">Verified</span>
                  </div>`,
                      )
                      .join('')
              }
            </div>
          </section>
        </div>

        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${icon('sync', { size: 14 })} 04.C // SYNCHRONIZATION AUDIT LEDGER</span>
            <span class="band-meta">${(s.recentRuns || []).length} RECORDED RUNS</span>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Source</th><th>Status</th><th>Delta (+ / ~ / -)</th><th>Finished</th><th>Detail</th></tr></thead>
              <tbody>
                ${
                  (s.recentRuns || []).length === 0
                    ? `<tr><td colspan="5"><div class="empty-hairline">No synchronization runs logged yet.</div></td></tr>`
                    : s.recentRuns
                        .map(
                          (r) => `
                    <tr>
                      <td class="mono"><strong>${esc(r.source)}</strong></td>
                      <td><span class="tag ${tagClassForLevel(r.status)}">${esc(r.status)}</span></td>
                      <td class="mono">+${r.addedCount} / ~${r.updatedCount} / -${r.removedCount}</td>
                      <td class="mono">${esc(formatDateTime(r.finishedAt))}</td>
                      <td style="color:var(--silver);">${esc(r.errorMessage || (r.httpStatus ? `HTTP ${r.httpStatus}` : 'OK'))}</td>
                    </tr>`,
                        )
                        .join('')
                }
              </tbody>
            </table>
          </div>
        </section>

        ${
          state.serverVitals
            ? (() => {
                const v = state.serverVitals;
                const fmtGb = (b) => (b / (1024 ** 3)).toFixed(1);
                const fmtUp = (sec) => {
                  const d = Math.floor(sec / 86400);
                  const h = Math.floor((sec % 86400) / 3600);
                  const m = Math.floor((sec % 3600) / 60);
                  return d > 0 ? `${d}d ${h}h ${m}m` : `${h}h ${m}m`;
                };
                const memPct = v.memory.totalBytes > 0 ? Math.round((v.memory.usedBytes / v.memory.totalBytes) * 100) : 0;
                const diskPct = v.disk?.totalBytes ? Math.round((v.disk.usedBytes / v.disk.totalBytes) * 100) : 0;
                const svcTag = (st) =>
                  `<span class="tag ${st === 'active' ? 'tag-ok' : st === 'n/a' ? '' : 'tag-danger'}">${esc(st)}</span>`;
                return `
        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${icon('shield', { size: 14 })} 04.D // LIVE FLEET VITALS (${esc(v.hostname)})</span>
            <span class="band-meta">${esc(v.osName)} &middot; NODE ${esc(v.nodeVersion)} &middot; UP ${esc(fmtUp(v.uptimeSeconds))}</span>
          </div>
          <div class="mono-split even" style="border-top:1px solid var(--line-faint);">
            <div class="mono-col" style="padding:14px 0;">
              <div class="hud-line"><span>CPU Load (1m / 5m / 15m)</span><strong class="mono">${v.loadAvg.join(' / ')} (${v.cpuCount} threads)</strong></div>
              <div class="hud-line"><span>Memory</span><strong class="mono">${fmtGb(v.memory.usedBytes)} / ${fmtGb(v.memory.totalBytes)} GiB (${memPct}%)</strong></div>
              ${
                v.disk
                  ? `<div class="hud-line"><span>Storage (data volume)</span><strong class="mono">${fmtGb(v.disk.freeBytes)} GiB free / ${fmtGb(v.disk.totalBytes)} GiB (${diskPct}% used)</strong></div>`
                  : ''
              }
            </div>
            <div class="mono-col" style="padding:14px 0 14px 20px;">
              ${
                v.services
                  ? `
              <div class="hud-line"><span>polaris-web.service</span>${svcTag(v.services.polarisWeb)}</div>
              <div class="hud-line"><span>syncthing.service</span>${svcTag(v.services.syncthing)}</div>
              <div class="hud-line"><span>antigravity-cli-daemon</span>${svcTag(v.services.alieDaemon)}</div>`
                  : `<div class="hud-line"><span>Service checks</span><span class="band-meta">Available on Linux server host</span></div>`
              }
            </div>
          </div>
        </section>`;
              })()
            : ''
        }

        ${
          state.syncthingInfo
            ? (() => {
                const st = state.syncthingInfo.syncthing || {};
                const drop = state.syncthingInfo.drop || { dropDir: '', files: [] };
                return `
        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${icon('export', { size: 14 })} 04.E // SYNCTHING DROP (${(drop.files || []).length} FILES)</span>
            <span class="band-meta mono">${esc(drop.dropDir || 'POLARIS-Drop')}</span>
          </div>
          ${
            st.configured && st.reachable
              ? `<div class="form-row">${(st.peers || [])
                  .map(
                    (p) =>
                      `<span class="tag ${p.connected ? 'tag-ok' : 'tag-warn'}">${esc(p.name)}: ${p.connected ? 'ONLINE' : 'OFFLINE'}</span>`,
                  )
                  .join('') || '<span class="band-meta">No peers paired yet.</span>'}</div>`
              : `<div class="band-meta" style="font-family:var(--font-sans);">Ask ALIE on your gaming PC <em>&ldquo;transfer this document to my school laptop&rdquo;</em> to copy files into <code>POLARIS-Drop</code>.</div>`
          }
          <div class="stream-list">
            ${
              (drop.files || []).length === 0
                ? `<div class="empty-hairline">No files staged in POLARIS-Drop yet.</div>`
                : drop.files
                    .map(
                      (f) => `
                  <div class="stream-row">
                    <div class="stream-main">
                      <div class="stream-title mono" style="font-size:11.5px;">${esc(f.relPath)}</div>
                      <div class="stream-sub"><span>${(f.sizeBytes / 1024).toFixed(1)} KB</span><span class="mono">${esc(formatDateTime(f.modifiedAt))}</span></div>
                    </div>
                    <span class="tag tag-info">Staged</span>
                  </div>`,
                    )
                    .join('')
            }
          </div>
        </section>`;
              })()
            : ''
        }
      </div>
    `;
  }

  function renderAlieConsole() {
    const active = state.alieActiveSession;
    const msgs = active?.messages || [];

    return `
      <div class="alie-shell">
        <aside class="alie-rail">
          <div class="band-header">
            <span class="band-kicker">${icon('spark', { size: 13 })} ALIE THREADS</span>
            <button class="btn btn-sm btn-primary" data-action="alie-new-session" ${state.alieStreaming ? 'disabled' : ''}>${icon('plus', { size: 12 })} New</button>
          </div>
          <div class="alie-session-list">
            ${
              state.alieSessions.length === 0
                ? `<div class="band-meta" style="padding:10px 4px;">No saved conversations yet.</div>`
                : state.alieSessions
                    .map(
                      (s) => `
                <div class="alie-session-row ${active?.id === s.id ? 'active' : ''}">
                  <button class="alie-session-pick" data-action="alie-pick-session" data-id="${esc(s.id)}">
                    <span class="alie-session-title">${esc(s.title)}</span>
                    <span class="alie-session-meta">${s.messageCount} msgs &middot; ${esc(formatDateTime(s.updatedAt))}</span>
                  </button>
                  <button class="btn btn-sm btn-ghost" data-action="alie-delete-session" data-id="${esc(s.id)}" data-title="${esc(s.title)}" aria-label="Delete thread">${icon('trash', { size: 12 })}</button>
                </div>`,
                    )
                    .join('')
            }
          </div>
        </aside>

        <section class="alie-main">
          <div class="alie-header">
            <div>
              <div class="band-kicker">${icon('spark', { size: 13 })} ALIE // NEURAL LINK</div>
              <div class="band-meta">${esc(active?.title || 'Ready on polaris-server · Linked to live POLARIS database')}</div>
            </div>
            <div class="stream-actions">
              <button class="btn btn-sm" data-action="alie-new-session" ${state.alieStreaming ? 'disabled' : ''}>${icon('plus', { size: 12 })} New Thread</button>
            </div>
          </div>

          <div class="alie-mobile-sessions">
            <select id="alie-mobile-select" class="grow" aria-label="Switch ALIE thread" ${state.alieStreaming ? 'disabled' : ''}>
              <option value="">+ New Thread</option>
              ${state.alieSessions
                .map(
                  (s) =>
                    `<option value="${esc(s.id)}" ${active?.id === s.id ? 'selected' : ''}>${esc(s.title.slice(0, 42))} (${s.messageCount})</option>`,
                )
                .join('')}
            </select>
            ${
              active?.id
                ? `<button class="btn btn-sm btn-ghost" data-action="alie-delete-session" data-id="${esc(active.id)}" data-title="${esc(active.title)}" aria-label="Delete thread">${icon('trash', { size: 13 })}</button>`
                : ''
            }
          </div>

          <div id="alie-msg-scroll" class="alie-messages">
            ${
              msgs.length === 0 && !state.alieStreaming
                ? `
              <div class="alie-empty">
                <h2>ALIE ONLINE // POLARIS</h2>
                <p>Connected directly to your live Windesheim timetable, KM1–KM5 scores, 470 school docs, Python M0–M10 curriculum, and Study Dojo mastery tracker.</p>
                <div class="cmd-chips">
                  <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="prep" data-prompt="Geef me een korte voorbereiding (sneak peek) op mijn eerstvolgende Windesheim-les in POLARIS. Check mijn rooster, Brightspace-documenten en Study Dojo mastery: waar gaat de les over, wat kan ik verwachten, welke bestanden zijn relevant en stel 1 snelle warm-up vraag.">${icon('target', { size: 11 })} Volgende Les Voorbereiden</button>
                  <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="briefing" data-prompt="ALIE, geef me een korte POLARIS-briefing in het Nederlands: actieve Datapunt-focus, eerstvolgende lessen, Python-voortgang en de belangrijkste volgende stap.">${icon('spark', { size: 11 })} Dagelijkse Briefing</button>
                  <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, start een AI Study Dojo sessie over DP23 (TO & Testplan). Check eerst mijn POLARIS mastery en relevante schooldocumenten.">${icon('target', { size: 11 })} Study Dojo: DP23</button>
                  <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, start een korte Study Dojo diagnose over Python M1–M2 (Variabelen, Strings, Lists & Loops) uit Python Crash Course.">${icon('book', { size: 11 })} Python M1–M2</button>
                </div>
              </div>`
                : `
              ${msgs
                .map(
                  (m) => `
                <article class="alie-msg is-${esc(m.role)}">
                  <div class="alie-msg-head">
                    <strong>${m.role === 'user' ? 'YOU' : m.role === 'error' ? 'SYSTEM' : 'ALIE'}</strong>
                    <span>${m.durationSeconds ? `${m.durationSeconds.toFixed(1)}s &middot; ` : ''}${esc(formatDateTime(m.createdAt))}</span>
                  </div>
                  ${
                    m.tools && m.tools.length > 0
                      ? `<div class="alie-tools-row">${m.tools.map((t) => `<span class="tag tag-info">${esc(t)}</span>`).join('')}</div>`
                      : ''
                  }
                  <div class="alie-md">${m.role === 'user' ? `<p>${esc(m.content).replace(/\n/g, '<br/>')}</p>` : renderSafeMarkdown(m.content)}</div>
                </article>`,
                )
                .join('')}
              ${
                state.alieStreaming
                  ? `
                <article class="alie-msg is-assistant">
                  <div class="alie-msg-head">
                    <strong>ALIE // STREAMING</strong>
                    <span>LIVE</span>
                  </div>
                  <div id="alie-stream-tools" class="alie-tools-row">
                    ${state.alieStreamTools.map((t) => `<span class="tag tag-info">${esc(t)}</span>`).join('')}
                  </div>
                  <div id="alie-stream-body" class="alie-md">
                    ${
                      state.alieStreamText
                        ? `${renderSafeMarkdown(state.alieStreamText)}<span class="alie-cursor"></span>`
                        : `<span class="band-meta">THINKING &amp; CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>`
                    }
                  </div>
                </article>`
                  : ''
              }`
            }
          </div>

          <div class="alie-composer">
            <div class="alie-composer-row">
              <textarea id="alie-chat-input" placeholder="Message ALIE (Study Dojo, DP23 prep, Python, schedule, tasks)..." ${state.alieStreaming ? 'disabled' : ''}>${esc(state.alieDraft)}</textarea>
              ${
                state.alieStreaming
                  ? `<button class="btn btn-danger" style="min-height:44px;" data-action="alie-stop">${icon('close', { size: 13 })} Stop</button>`
                  : `<button class="btn btn-primary" style="min-height:44px;" data-action="alie-send">${icon('arrowRight', { size: 14 })} Send</button>`
              }
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderLoginGate() {
    return `
      <div class="login-gate">
        <div class="login-panel">
          <canvas id="loginCoreCanvas" style="width:170px;height:170px;display:block;"></canvas>
          <h1>POLARIS</h1>
          <div class="band-meta">ALIE // PRIVATE COMMAND OPERATING SYSTEM</div>
          ${state.loginError ? `<div class="alert-strip danger" style="width:100%;padding:8px 10px;"><span>${esc(state.loginError)}</span></div>` : ''}
          <div style="width:100%;display:flex;flex-direction:column;gap:8px;margin-top:6px;text-align:left;">
            <label for="login-token" class="band-meta">SERVER ACCESS TOKEN</label>
            <div class="form-row">
              <input id="login-token" class="grow" type="${state.showToken ? 'text' : 'password'}" placeholder="Paste access token..." autocomplete="current-password" />
              <button class="btn" type="button" data-action="toggle-show-token" aria-label="Toggle visibility">${icon('eye', { size: 14 })}</button>
            </div>
            <button class="btn btn-primary" style="width:100%;min-height:38px;" data-action="login">${icon('shield', { size: 14 })} Authenticate Device</button>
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
      root.innerHTML = `<div class="login-gate"><div style="display:flex;flex-direction:column;align-items:center;gap:12px;"><canvas id="loginCoreCanvas" style="width:150px;height:150px;"></canvas><div class="band-meta">ESTABLISHING LINK TO POLARIS...</div></div></div>`;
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
    ];

    const coreStatus = getCoreStatus();
    const dotCls = coreStatus === 'error' ? '' : coreStatus === 'attention' ? 'warn' : 'ok';
    const statusText = coreStatus === 'syncing' ? 'SYNCING' : coreStatus === 'error' ? 'ERROR' : coreStatus === 'attention' ? 'STALE' : 'NOMINAL';

    let stageBody = '';
    if (state.tab === 'home') stageBody = renderOrbitHome();
    else if (state.tab === 'school') stageBody = renderSchoolMonolith();
    else if (state.tab === 'projects') stageBody = renderExecutionMonolith();
    else if (state.tab === 'vault') stageBody = renderVaultMonolith();
    else if (state.tab === 'sync') stageBody = renderTelemetryMonolith();
    else if (state.tab === 'alie') stageBody = renderAlieConsole();

    root.innerHTML = `
      <div class="os-frame">
        <header class="top-strip">
          <button class="strip-brand" data-action="go-tab" data-tab="home" title="Return to Sovereign Orbit">
            <span class="pulse-dot ${dotCls}"></span>
            <span>POLARIS</span>
            <span class="sep">// ALIE</span>
          </button>

          <nav class="top-nav" aria-label="Primary modules">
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
            <span class="live-status-pill"><span class="pulse-dot ${dotCls}"></span>${statusText}</span>
            ${
              bridge.hasEmbeddedAlie
                ? `<button class="alie-launch-btn ${state.tab === 'alie' ? 'active' : ''}" data-action="go-tab" data-tab="alie" title="Open ALIE Neural Console">${icon('spark', { size: 12 })} ALIE</button>`
                : ''
            }
            <button class="btn btn-sm btn-ghost" data-action="refresh" ${state.loading ? 'disabled' : ''} title="Refresh data" aria-label="Refresh">${icon('sync', { size: 13 })}</button>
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

  // Keep Amsterdam clock live without re-rendering canvases
  const clockTimer = setInterval(() => {
    const el = document.getElementById('liveAmsterdamClock');
    if (el) el.textContent = getAmsterdamClock();
  }, 30000);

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
        await loadTabData('school');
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
        await loadTabData('school');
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
          dueIso: dueDate ? `${dueDate}T17:00:00+01:00` : null,
          recurrenceRule: document.getElementById('new-task-recur')?.value || '',
        });
        showToast('Task queued.', 'ok');
        await loadTabData('projects');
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
        render();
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
        await loadTabData('vault');
      } else if (action === 'add-note') {
        const title = document.getElementById('note-title')?.value?.trim();
        const bodyMd = document.getElementById('note-body')?.value || '';
        const rawTags = document.getElementById('note-tags')?.value || '';
        if (!title) return showToast('Enter a note title first.', 'error');
        const tags = rawTags.split(',').map((t) => t.trim()).filter(Boolean);
        await bridge.upsertNote({ title, bodyMd, tags });
        state.showNoteComposer = false;
        showToast('Saved to Knowledge Vault.', 'ok');
        await loadTabData('vault');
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
            showToast('Note deleted.', 'ok');
            await loadTabData('vault');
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
    }
  });

  root.addEventListener('change', async (e) => {
    if (e.target.id === 'toggle-done-tasks') {
      state.taskFilter.includeDone = e.target.checked;
      await loadTabData('projects');
    } else if (e.target.id === 'filter-task-project') {
      state.taskFilter.projectId = e.target.value;
      await loadTabData('projects');
    } else if (e.target.id === 'toggle-holidays') {
      state.showHolidays = e.target.checked;
      await loadTabData('school');
    } else if (e.target.id === 'toggle-done-deadlines') {
      state.showCompletedDeadlines = e.target.checked;
      render();
    } else if (e.target.id === 'results-block-filter') {
      state.resultsBlockFilter = e.target.value;
      render();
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
        await loadTabData('school');
      } else if (e.target.id === 'vault-search') {
        e.preventDefault();
        state.noteQuery = e.target.value;
        await loadTabData('vault');
      } else if (e.target.id === 'new-task-title') {
        e.preventDefault();
        root.querySelector('[data-action="add-task"]')?.click();
      }
    }
  });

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
      clearTimeout(showToast._t);
      cleanupCanvas();
      cleanupCanvas = () => {};
    },
  };
}
