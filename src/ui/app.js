import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps';
import { z } from 'zod';

const app = new App({ name: 'POLARIS Command Center', version: '0.1.0' }, {});

const state = {
  tab: 'home',
  loading: false,
  toast: '',
  caps: { message: false, updateModelContext: false },
  dashboard: null,
  schedule: [],
  showHolidays: false,
  showCompletedDeadlines: false,
  schoolResults: [],
  resultsBlockFilter: '',
  schoolDocs: { totalCount: 0, blocks: [], documents: [] },
  schoolFilter: { query: '', courseBlock: '', rootName: '' },
  projects: [],
  tasks: [],
  taskFilter: { includeDone: false, projectId: '' },
  notes: [],
  noteQuery: '',
  mastery: [],
  syncStatus: null,
  editingProjectId: null,
  editingEventUid: null,
};

const root = document.getElementById('root');

function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  state.toast = msg;
  render();
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    state.toast = '';
    render();
  }, 3500);
}

function toFileUri(winOrUnixPath) {
  const norm = String(winOrUnixPath || '').replace(/\\/g, '/');
  if (/^[a-zA-Z]:\//.test(norm)) {
    return `file:///${encodeURI(norm)}`;
  }
  return `file://${encodeURI(norm)}`;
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

async function callTool(name, args = {}) {
  const res = await app.callServerTool({ name, arguments: args });
  if (res?.isError) {
    const txt = res.content?.[0]?.text || 'Tool call failed';
    throw new Error(txt);
  }
  return res?.structuredContent ?? res;
}

async function askAlie(text) {
  if (!state.caps.message) {
    showToast('Open POLARIS in the side pane to message ALIE directly.');
    return;
  }
  await app.sendMessage({
    role: 'user',
    content: [{ type: 'text', text }],
  });
  showToast('Sent to ALIE.');
}

async function attachAlieContext(label, text) {
  if (!state.caps.updateModelContext) {
    showToast('Context pills are available when POLARIS is open in the side pane.');
    return;
  }
  await app.updateModelContext({
    content: [
      {
        type: 'text',
        text,
        _meta: { 'com.google.antigravity/ui': { label } },
      },
    ],
  });
  showToast(`Attached "${label}" to your next ALIE message.`);
}

async function openFileInAntigravity(absPath) {
  try {
    const uri = toFileUri(absPath);
    const res = await app.request(
      {
        method: 'com.google.antigravity/toggle-aux-pane',
        params: { tabType: 'fileView', uri },
      },
      z.object({ isError: z.boolean().optional() }).passthrough(),
    );
    if (res?.isError) {
      showToast(`File path: ${absPath}`);
    }
  } catch {
    showToast(`File path: ${absPath}`);
  }
}

async function loadTabData(tab = state.tab) {
  state.loading = true;
  render();
  try {
    if (tab === 'home') {
      const data = await callTool('polaris_open_dashboard', { tab: 'home' });
      state.dashboard = data.dashboard;
    } else if (tab === 'school') {
      const [sched, docs, dlTasks, resList] = await Promise.all([
        callTool('polaris_get_schedule', {
          days: 60,
          includeAllDay: state.showHolidays,
          includeHolidays: state.showHolidays,
        }),
        callTool('polaris_search_school_docs', { ...state.schoolFilter, limit: 60 }),
        callTool('polaris_list_tasks', { includeDone: true, limit: 120 }),
        callTool('polaris_list_results', {}),
      ]);
      state.schedule = sched.events || [];
      state.schoolDocs = docs;
      state.tasks = dlTasks.tasks || [];
      state.schoolResults = resList.results || [];
    } else if (tab === 'projects') {
      const [projRes, taskRes] = await Promise.all([
        callTool('polaris_list_projects', {}),
        callTool('polaris_list_tasks', {
          includeDone: state.taskFilter.includeDone,
          projectId: state.taskFilter.projectId || undefined,
          limit: 120,
        }),
      ]);
      state.projects = projRes.projects || [];
      state.tasks = taskRes.tasks || [];
    } else if (tab === 'vault') {
      const [notesRes, masteryRes] = await Promise.all([
        callTool('polaris_search_notes', { query: state.noteQuery || undefined, limit: 60 }),
        callTool('polaris_list_mastery', {}),
      ]);
      state.notes = notesRes.notes || [];
      state.mastery = masteryRes.items || [];
    } else if (tab === 'sync') {
      state.syncStatus = await callTool('polaris_sync_status', { historyLimit: 20 });
    }
  } catch (err) {
    showToast(err.message);
  } finally {
    state.loading = false;
    render();
  }
}

function renderHome() {
  const d = state.dashboard;
  if (!d) return `<div class="empty">Loading POLARIS dashboard...</div>`;

  const syncHealth = d.syncHealth;
  const syncBanner = !syncHealth.timetableConfigured
    ? `<div class="banner banner-warn"><span>Windesheim timetable URL is not configured yet. Add it safely in <strong>Sync &amp; System</strong>.</span><button class="btn btn-sm" data-action="go-tab" data-tab="sync">Configure</button></div>`
    : syncHealth.timetableLatest?.status === 'error'
      ? `<div class="banner banner-danger"><span>Last timetable sync failed (showing cached data): ${esc(syncHealth.timetableLatest.errorMessage)}</span><button class="btn btn-sm" data-action="sync-timetable">Retry</button></div>`
      : syncHealth.timetableStale
        ? `<div class="banner banner-info"><span>Timetable cache may be outdated (last synced: ${esc(formatDateTime(syncHealth.timetableLastSuccess?.finishedAt))}).</span><button class="btn btn-sm btn-primary" data-action="sync-timetable">Refresh Timetable</button></div>`
        : '';

  const allUpcoming = [...d.todayClasses, ...d.upcomingClasses].slice(0, 8);
  const classRows =
    allUpcoming.length === 0
      ? `<div class="empty">No upcoming Windesheim classes cached in the next 14 days.</div>`
      : allUpcoming
          .map(
            (ev) => `
        <div class="item-row">
          <div class="item-main">
            <div class="item-title">${esc(ev.summary)}</div>
            <div class="item-meta">
              <span>${esc(formatDateTime(ev.startIso))}</span>
              ${ev.location ? `<span>Room: ${esc(ev.location)}</span>` : ''}
              ${ev.teacher ? `<span>${esc(ev.teacher)}</span>` : ''}
            </div>
          </div>
          <div class="item-actions">
            ${state.caps.message ? `<button class="btn btn-sm" data-action="ask-class" data-summary="${esc(ev.summary)}" data-when="${esc(ev.startIso)}">Prep with ALIE</button>` : ''}
          </div>
        </div>`,
          )
          .join('');

  const taskRows =
    d.urgentTasks.length === 0
      ? `<div class="empty">No urgent tasks or upcoming deadlines.</div>`
      : d.urgentTasks
          .map(
            (t) => `
        <div class="item-row">
          <div class="item-main">
            <div class="item-title">
              <span class="pill ${t.priority === 'P1' ? 'pill-danger' : 'pill-info'}">${esc(t.priority)}</span>
              ${t.status === 'in_progress' ? `<span class="pill pill-warn">In Progress</span>` : ''}
              ${esc(t.title)}
            </div>
            <div class="item-meta">
              ${t.dueIso ? `<span>Due: ${esc(formatDateTime(t.dueIso))}</span>` : t.deadlineLabel ? `<span>${esc(t.deadlineLabel)}</span>` : ''}
              ${t.courseBlock ? `<span>${esc(t.courseBlock)}</span>` : ''}
              ${t.projectId ? `<span>Project: ${esc(t.projectId)}</span>` : ''}
            </div>
          </div>
          <div class="item-actions">
            <button class="btn btn-sm" data-action="complete-task" data-id="${t.id}">Done</button>
          </div>
        </div>`,
          )
          .join('');

  const projRows =
    d.activeProjects.length === 0
      ? `<div class="empty">No workspace projects discovered yet. Click "Discover Projects" in Projects &amp; Tasks.</div>`
      : d.activeProjects
          .map(
            (p) => `
        <div class="item-row">
          <div class="item-main">
            <div class="item-title">${esc(p.name)} <span class="pill pill-info">${esc(p.priority)}</span> ${p.blocker ? `<span class="pill pill-danger">Blocked</span>` : ''}</div>
            <div class="item-meta">
              ${p.currentPhase ? `<span>Phase: ${esc(p.currentPhase)}</span>` : ''}
              <span>Open tasks: ${p.openTasks}</span>
              ${p.nextStep ? `<span>Next: ${esc(p.nextStep)}</span>` : ''}
            </div>
          </div>
          <div class="item-actions">
            ${state.caps.updateModelContext ? `<button class="btn btn-sm" data-action="attach-project" data-id="${esc(p.id)}">Attach</button>` : ''}
          </div>
        </div>`,
          )
          .join('');

  return `
    ${syncBanner}
    <div class="kpi-row">
      <div class="kpi-card"><div class="kpi-label">Today (${esc(d.todayDate)})</div><div class="kpi-value">${d.todayClasses.length} classes</div></div>
      <div class="kpi-card"><div class="kpi-label">Open Tasks</div><div class="kpi-value">${d.counts.openTasks}</div></div>
      <div class="kpi-card"><div class="kpi-label">Active Projects</div><div class="kpi-value">${d.counts.activeProjects}</div></div>
      <div class="kpi-card"><div class="kpi-label">School Docs</div><div class="kpi-value">${d.counts.schoolDocuments}</div></div>
      <div class="kpi-card"><div class="kpi-label">Study Verified</div><div class="kpi-value">${d.studySnapshot.verified}/${d.studySnapshot.total}</div></div>
    </div>

    <div class="grid-2">
      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Next Classes &amp; Exams (Holidays Hidden)</h2>
          <button class="btn btn-sm" data-action="sync-timetable">Sync iCal</button>
        </div>
        <div class="list">${classRows}</div>
      </section>

      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Priorities &amp; School Deadlines</h2>
          <button class="btn btn-sm" data-action="go-tab" data-tab="projects">Manage</button>
        </div>
        <div class="list">${taskRows}</div>
      </section>
    </div>

    <section class="card">
      <div class="card-header">
        <h2 class="card-title">Active Projects</h2>
        <div class="item-actions">
          ${state.caps.message ? `<button class="btn btn-sm btn-primary" data-action="ask-briefing">Ask ALIE for Daily Briefing</button>` : `<span class="muted">Open POLARIS in the side pane to message ALIE directly.</span>`}
        </div>
      </div>
      <div class="list">${projRows}</div>
    </section>
  `;
}

function pillClassForLevel(level) {
  const l = String(level || '').toLowerCase();
  if (l.includes('boven')) return 'pill-ok';
  if (l.includes('op niveau') || l === 'done') return 'pill-ok';
  if (l.includes('deels') || l.includes('ontwikkeling') || l.includes('progress')) return 'pill-warn';
  if (l.includes('niet gepubliceerd')) return '';
  return 'pill-info';
}

function renderSchool() {
  const allSchoolDeadlines = state.tasks.filter(
    (t) => t.source === 'brightspace_html' || t.source === 'windesheim_results',
  );
  const visibleDeadlines = state.showCompletedDeadlines
    ? allSchoolDeadlines
    : allSchoolDeadlines.filter((t) => t.status !== 'done');
  const completedCount = allSchoolDeadlines.filter((t) => t.status === 'done').length;

  const kms = state.schoolResults.filter((r) => r.category === 'kennismeting');
  const dps = state.schoolResults.filter(
    (r) =>
      r.category === 'datapunt' &&
      (!state.resultsBlockFilter || r.courseBlock === state.resultsBlockFilter),
  );
  const resultBlocks = [...new Set(state.schoolResults.filter((r) => r.category === 'datapunt').map((r) => r.courseBlock))];

  const blockOptions = (state.schoolDocs.blocks || [])
    .map(
      (b) =>
        `<option value="${esc(b.courseBlock)}" ${state.schoolFilter.courseBlock === b.courseBlock ? 'selected' : ''}>${esc(b.courseBlock)} (${b.count})</option>`,
    )
    .join('');

  return `
    <div class="grid-2">
      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Upcoming Classes (Next 60 Days)</h2>
          <div class="item-actions">
            <label class="muted"><input id="toggle-holidays" type="checkbox" ${state.showHolidays ? 'checked' : ''} /> Show holidays</label>
            <button class="btn btn-sm btn-primary" data-action="sync-timetable">Refresh iCal</button>
          </div>
        </div>
        <div class="list">
          ${
            state.schedule.length === 0
              ? `<div class="empty">No upcoming classes cached. Click Refresh iCal.</div>`
              : state.schedule
                  .map(
                    (ev) => `
            <div class="item-row" style="flex-direction:column;align-items:stretch;">
              <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
                <div class="item-main">
                  <div class="item-title">${esc(ev.summary)}</div>
                  <div class="item-meta">
                    <span>${esc(formatDateTime(ev.startIso))}</span>
                    ${ev.location ? `<span>Room ${esc(ev.location)}</span>` : ''}
                    ${ev.teacher ? `<span>${esc(ev.teacher)}</span>` : ''}
                  </div>
                  ${ev.userPrepNotes ? `<div class="muted" style="margin-top:4px;">Prep: ${esc(ev.userPrepNotes)}</div>` : ''}
                </div>
                <div class="item-actions">
                  <button class="btn btn-sm" data-action="edit-prep" data-uid="${esc(ev.uid)}">${state.editingEventUid === ev.uid ? 'Close' : 'Prep Note'}</button>
                  ${state.caps.message ? `<button class="btn btn-sm" data-action="ask-dojo" data-topic="${esc(ev.summary)}">Study Dojo</button>` : ''}
                </div>
              </div>
              ${
                state.editingEventUid === ev.uid
                  ? `<div class="form-row" style="margin-top:6px;">
                      <input id="prep-note-input" class="grow" type="text" placeholder="Add prep note for this class..." value="${esc(ev.userPrepNotes)}" />
                      <button class="btn btn-primary btn-sm" data-action="save-prep" data-uid="${esc(ev.uid)}">Save</button>
                    </div>`
                  : ''
              }
            </div>`,
                  )
                  .join('')
          }
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Datapunten (${visibleDeadlines.length} shown &middot; ${completedCount} done)</h2>
          <div class="item-actions">
            <label class="muted"><input id="toggle-done-deadlines" type="checkbox" ${state.showCompletedDeadlines ? 'checked' : ''} /> Show done</label>
            <button class="btn btn-sm" data-action="scan-school">Re-Scan</button>
          </div>
        </div>
        <div class="list">
          ${
            visibleDeadlines.length === 0
              ? `<div class="empty">No active Datapunten remaining.</div>`
              : visibleDeadlines
                  .map(
                    (t) => `
            <div class="item-row">
              <div class="item-main">
                <div class="item-title">
                  <span class="pill ${t.status === 'done' ? 'pill-ok' : t.status === 'in_progress' ? 'pill-warn' : 'pill-info'}">${esc(t.status === 'in_progress' ? 'Working on' : t.status)}</span>
                  ${esc(t.title)}
                </div>
                <div class="item-meta">
                  <span>${esc(t.courseBlock)}</span>
                  <span>${esc(t.dueIso ? formatDateTime(t.dueIso) : t.deadlineLabel || 'In class')}</span>
                </div>
                ${t.notes ? `<div class="muted" style="margin-top:3px;">${esc(t.notes.slice(0, 180))}${t.notes.length > 180 ? '…' : ''}</div>` : ''}
              </div>
              <div class="item-actions">
                ${t.status !== 'done' ? `<button class="btn btn-sm" data-action="complete-task" data-id="${t.id}">Done</button>` : ''}
              </div>
            </div>`,
                  )
                  .join('')
          }
        </div>
      </section>
    </div>

    ${
      state.schoolResults.length > 0
        ? `
    <section class="card">
      <div class="card-header">
        <h2 class="card-title">Windesheim Results &amp; Scores (BC1 26/27)</h2>
        <select id="results-block-filter">
          <option value="">All DP blocks</option>
          ${resultBlocks.map((b) => `<option value="${esc(b)}" ${state.resultsBlockFilter === b ? 'selected' : ''}>${esc(b)}</option>`).join('')}
        </select>
      </div>
      ${
        kms.length > 0
          ? `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Kennismeting</th><th>Analyseren</th><th>Adviseren</th><th>Ontwerpen</th><th>Realiseren</th><th>Manage &amp; Control</th></tr>
          </thead>
          <tbody>
            ${kms
              .map((km) => {
                const cols = ['Analyseren', 'Adviseren', 'Ontwerpen', 'Realiseren', 'Manage & Control'];
                return `<tr>
                  <td><strong>${esc(km.code)}</strong></td>
                  ${cols
                    .map((c) => {
                      const cell = km.scores[c];
                      if (!cell) return `<td>—</td>`;
                      return `<td><span class="pill ${pillClassForLevel(cell.level)}">${esc(cell.score)}</span></td>`;
                    })
                    .join('')}
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>`
          : ''
      }
      <div class="table-wrap" style="margin-top:6px;">
        <table>
          <thead><tr><th>Datapunt</th><th>Block</th><th>Status</th><th>Criteria Breakdown</th></tr></thead>
          <tbody>
            ${dps
              .map(
                (dp) => `
              <tr>
                <td><strong>${esc(dp.code)}</strong><div class="muted">${esc(dp.title)}</div></td>
                <td>${esc(dp.courseBlock)}</td>
                <td><span class="pill ${pillClassForLevel(dp.overallStatus)}">${esc(dp.overallStatus)}</span></td>
                <td class="muted">${esc(dp.notes)}</td>
              </tr>`,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>`
        : ''
    }

    <section class="card">
      <div class="card-header">
        <h2 class="card-title">School Document Index (${state.schoolDocs.totalCount} files, Read-Only)</h2>
        <span class="muted">Brightspace Mirror + Personal + School Datapunten</span>
      </div>
      <div class="form-row">
        <input id="school-search-input" class="grow" type="text" placeholder="Search DP23, MQTT, ESP32, SQL, Reader..." value="${esc(state.schoolFilter.query)}" />
        <select id="school-block-select">
          <option value="">All course blocks</option>
          ${blockOptions}
        </select>
        <button class="btn btn-primary" data-action="filter-school">Search</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Document</th><th>Block / Tags</th><th>Root</th><th>Action</th></tr></thead>
          <tbody>
            ${
              (state.schoolDocs.documents || []).length === 0
                ? `<tr><td colspan="4" class="empty">No matching school documents.</td></tr>`
                : state.schoolDocs.documents
                    .map(
                      (doc) => `
              <tr>
                <td>
                  <strong>${esc(doc.tocTitle || doc.filename)}</strong>
                  <div class="muted">${esc(doc.relPath)} ${doc.isDuplicateContent ? '<span class="pill">Duplicate copy</span>' : ''}</div>
                </td>
                <td>${esc(doc.courseBlock)}${doc.inferredTag ? `<div class="muted">${esc(doc.inferredTag)}</div>` : ''}</td>
                <td>${esc(doc.rootName)}</td>
                <td>
                  <div class="item-actions">
                    <button class="btn btn-sm" data-action="open-file" data-path="${esc(doc.absPath)}">Open</button>
                    ${state.caps.message ? `<button class="btn btn-sm" data-action="ask-dojo" data-topic="${esc(doc.tocTitle || doc.filename)}">Dojo</button>` : ''}
                  </div>
                </td>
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

function renderProjectsAndTasks() {
  const projOptions = state.projects
    .map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`)
    .join('');

  return `
    <div class="grid-2">
      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Projects (${state.projects.length})</h2>
          <button class="btn btn-sm" data-action="discover-projects">Discover Workspace</button>
        </div>
        <div class="list">
          ${state.projects
            .map(
              (p) => `
            <div class="item-row" style="flex-direction:column;align-items:stretch;">
              <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
                <div class="item-main">
                  <div class="item-title">${esc(p.name)} <span class="pill pill-info">${esc(p.status)}</span> <span class="pill">${esc(p.priority)}</span></div>
                  <div class="item-meta">
                    ${p.currentPhase ? `<span>Phase: ${esc(p.currentPhase)}</span>` : ''}
                    <span>Tasks: ${p.openTasks} open / ${p.doneTasks} done</span>
                    <span>Decisions: ${p.decisions.length}</span>
                  </div>
                  ${p.nextStep ? `<div style="margin-top:4px;"><strong>Next:</strong> ${esc(p.nextStep)}</div>` : ''}
                  ${p.blocker ? `<div style="margin-top:2px;color:var(--danger);"><strong>Blocker:</strong> ${esc(p.blocker)}</div>` : ''}
                </div>
                <div class="item-actions">
                  <button class="btn btn-sm" data-action="toggle-edit-project" data-id="${esc(p.id)}">${state.editingProjectId === p.id ? 'Close' : 'Edit'}</button>
                  ${state.caps.updateModelContext ? `<button class="btn btn-sm" data-action="attach-project" data-id="${esc(p.id)}">Attach</button>` : ''}
                </div>
              </div>
              ${
                state.editingProjectId === p.id
                  ? `
                <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:6px;">
                  <div class="form-row">
                    <select id="ep-status-${esc(p.id)}">
                      ${['active', 'planned', 'paused', 'completed', 'archived']
                        .map((s) => `<option value="${s}" ${p.status === s ? 'selected' : ''}>${s}</option>`)
                        .join('')}
                    </select>
                    <select id="ep-priority-${esc(p.id)}">
                      ${['P1', 'P2', 'P3'].map((pr) => `<option value="${pr}" ${p.priority === pr ? 'selected' : ''}>${pr}</option>`).join('')}
                    </select>
                    <input id="ep-phase-${esc(p.id)}" class="grow" type="text" placeholder="Current phase" value="${esc(p.currentPhase)}" />
                  </div>
                  <input id="ep-next-${esc(p.id)}" type="text" placeholder="Next concrete step" value="${esc(p.nextStep)}" />
                  <input id="ep-blocker-${esc(p.id)}" type="text" placeholder="Current blocker (leave empty if none)" value="${esc(p.blocker)}" />
                  <div class="form-row">
                    <button class="btn btn-primary btn-sm" data-action="save-project" data-id="${esc(p.id)}">Save Changes</button>
                    <button class="btn btn-danger btn-sm" data-action="delete-project" data-id="${esc(p.id)}">Remove from POLARIS</button>
                  </div>
                  ${
                    p.docs.length > 0
                      ? `<div class="muted">Docs: ${p.docs
                          .slice(0, 4)
                          .map((docPath) => `<button class="btn btn-sm" style="margin:2px;" data-action="open-file" data-path="${esc(docPath)}">${esc(docPath.split(/[\\/]/).pop())}</button>`)
                          .join('')}</div>`
                      : ''
                  }
                </div>`
                  : ''
              }
            </div>`,
            )
            .join('')}
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Task Manager (${state.tasks.length})</h2>
          <div class="item-actions">
            <select id="filter-task-project">
              <option value="">All projects</option>
              ${state.projects
                .map(
                  (p) =>
                    `<option value="${esc(p.id)}" ${state.taskFilter.projectId === p.id ? 'selected' : ''}>${esc(p.name)}</option>`,
                )
                .join('')}
            </select>
            <label class="muted"><input id="toggle-done-tasks" type="checkbox" ${state.taskFilter.includeDone ? 'checked' : ''} /> Show done</label>
          </div>
        </div>

        <div class="form-row">
          <input id="new-task-title" class="grow" type="text" placeholder="Add a concrete task..." />
          <select id="new-task-priority">
            <option value="P1">P1</option>
            <option value="P2" selected>P2</option>
            <option value="P3">P3</option>
          </select>
          <select id="new-task-project">
            <option value="">No project</option>
            ${projOptions}
          </select>
          <input id="new-task-due" type="date" />
          <select id="new-task-recur">
            <option value="">One-off</option>
            <option value="daily">Daily</option>
            <option value="weekdays">Weekdays</option>
            <option value="weekly">Weekly</option>
          </select>
          <button class="btn btn-primary" data-action="add-task">Add</button>
        </div>

        <div class="list">
          ${
            state.tasks.length === 0
              ? `<div class="empty">No tasks match the current filter.</div>`
              : state.tasks
                  .map(
                    (t) => `
            <div class="item-row">
              <div class="item-main">
                <div class="item-title" style="${t.status === 'done' ? 'text-decoration:line-through;opacity:0.65;' : ''}">
                  <span class="pill ${t.priority === 'P1' ? 'pill-danger' : t.priority === 'P2' ? 'pill-info' : ''}">${esc(t.priority)}</span>
                  ${esc(t.title)}
                </div>
                <div class="item-meta">
                  ${t.dueIso ? `<span>Due: ${esc(formatDateTime(t.dueIso))}</span>` : t.deadlineLabel ? `<span>${esc(t.deadlineLabel)}</span>` : ''}
                  ${t.projectId ? `<span>${esc(t.projectId)}</span>` : ''}
                  ${t.courseBlock ? `<span>${esc(t.courseBlock)}</span>` : ''}
                  ${t.recurrenceRule ? `<span class="pill">Recurs: ${esc(t.recurrenceRule)}</span>` : ''}
                </div>
              </div>
              <div class="item-actions">
                ${t.status !== 'done' ? `<button class="btn btn-sm btn-primary" data-action="complete-task" data-id="${t.id}">Done</button>` : ''}
                <button class="btn btn-sm btn-danger" data-action="delete-task" data-id="${t.id}">Del</button>
              </div>
            </div>`,
                  )
                  .join('')
          }
        </div>
      </section>
    </div>
  `;
}

function renderVault() {
  return `
    <div class="grid-2">
      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Knowledge Vault (${state.notes.length})</h2>
        </div>
        <div class="form-row">
          <input id="vault-search" class="grow" type="text" placeholder="Full-text search notes (FTS5)..." value="${esc(state.noteQuery)}" />
          <button class="btn btn-primary" data-action="search-notes">Search</button>
        </div>

        <div style="border-top:1px solid var(--border);padding-top:8px;display:flex;flex-direction:column;gap:6px;">
          <div class="form-row">
            <input id="note-title" class="grow" type="text" placeholder="New note title..." />
            <input id="note-tags" type="text" placeholder="tags (comma-separated)" />
          </div>
          <textarea id="note-body" placeholder="Markdown notes, key takeaways, troubleshooting steps..."></textarea>
          <div><button class="btn btn-primary btn-sm" data-action="add-note">Save Note</button></div>
        </div>

        <div class="list">
          ${
            state.notes.length === 0
              ? `<div class="empty">No knowledge notes saved yet.</div>`
              : state.notes
                  .map(
                    (n) => `
            <div class="item-row" style="flex-direction:column;align-items:stretch;">
              <div style="display:flex;justify-content:space-between;gap:8px;">
                <div class="item-title">${esc(n.title)}</div>
                <div class="item-actions">
                  ${state.caps.updateModelContext ? `<button class="btn btn-sm" data-action="attach-note" data-id="${n.id}">Attach</button>` : ''}
                  <button class="btn btn-sm btn-danger" data-action="delete-note" data-id="${n.id}">Del</button>
                </div>
              </div>
              <div class="item-meta">
                ${(n.tags || []).map((tg) => `<span class="pill">${esc(tg)}</span>`).join('')}
                <span>Updated ${esc(formatDateTime(n.updatedAt))}</span>
              </div>
              <div class="note-preview">${esc(n.bodyMd.slice(0, 320))}${n.bodyMd.length > 320 ? '…' : ''}</div>
            </div>`,
                  )
                  .join('')
          }
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Study Dojo Mastery (${state.mastery.length})</h2>
        </div>
        <div class="form-row">
          <input id="m-topic" class="grow" type="text" placeholder="Topic (e.g., Subnetting / MQTT / SQL JOINs)" />
          <input id="m-course" type="text" placeholder="Course block" />
        </div>
        <div class="form-row">
          <select id="m-state">
            <option value="Blind Spots">Blind Spots</option>
            <option value="In Repair">In Repair</option>
            <option value="Verified">Verified (requires evidence)</option>
          </select>
          <input id="m-evidence" class="grow" type="text" placeholder="Evidence of independent mastery (required for Verified)" />
          <button class="btn btn-primary btn-sm" data-action="save-mastery">Save</button>
        </div>

        <div class="list">
          ${
            state.mastery.length === 0
              ? `<div class="empty">No Study Dojo topics tracked yet.</div>`
              : state.mastery
                  .map(
                    (m) => `
            <div class="item-row">
              <div class="item-main">
                <div class="item-title">
                  <span class="pill ${m.state === 'Verified' ? 'pill-ok' : m.state === 'In Repair' ? 'pill-warn' : 'pill-danger'}">${esc(m.state)}</span>
                  ${esc(m.topic)}
                </div>
                <div class="item-meta">
                  ${m.course ? `<span>${esc(m.course)}</span>` : ''}
                  ${m.evidenceNotes ? `<span>${esc(m.evidenceNotes)}</span>` : ''}
                </div>
              </div>
              <div class="item-actions">
                ${state.caps.message ? `<button class="btn btn-sm" data-action="ask-dojo" data-topic="${esc(m.topic)}">Practice</button>` : ''}
              </div>
            </div>`,
                  )
                  .join('')
          }
        </div>
      </section>
    </div>
  `;
}

function renderSync() {
  const s = state.syncStatus;
  if (!s) return `<div class="empty">Loading sync status...</div>`;

  return `
    <div class="grid-2">
      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Windesheim Timetable Secret (Local Only)</h2>
          <span class="pill ${s.timetableSecret?.configured ? 'pill-ok' : 'pill-warn'}">${s.timetableSecret?.configured ? 'Configured' : 'Not configured'}</span>
        </div>
        <div class="muted">
          Saved strictly inside owner-only local storage (<code>secrets.json</code>) and never sent to the LLM or committed to Git.
          ${s.timetableSecret?.maskedUrl ? `<div style="margin-top:4px;">Current: <code>${esc(s.timetableSecret.maskedUrl)}</code></div>` : ''}
        </div>
        <div class="form-row">
          <input id="secret-ical-url" class="grow" type="url" placeholder="https://ical.windesheim.nl/api/Rooster-v10?..." />
          <button class="btn btn-primary" data-action="save-ical-url">Save URL</button>
        </div>
        <div class="form-row">
          <button class="btn" data-action="sync-timetable">Sync Timetable Now</button>
          <button class="btn" data-action="scan-school">Scan School Docs Now</button>
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Backups &amp; Continuity Snapshots</h2>
        </div>
        <div class="muted">SQLite online backups verify <code>PRAGMA integrity_check</code> and exclude <code>secrets.json</code>.</div>
        <div class="form-row">
          <button class="btn btn-primary" data-action="create-backup">Create SQLite Backup</button>
          <button class="btn" data-action="export-snapshot">Export JSON + Markdown</button>
        </div>
        <div class="list">
          ${
            (s.backups || []).length === 0
              ? `<div class="empty">No backups created yet.</div>`
              : s.backups
                  .slice(0, 6)
                  .map(
                    (b) => `<div class="item-row"><div class="item-main"><div class="item-title">${esc(b.filename)}</div><div class="item-meta"><span>${(b.sizeBytes / 1024).toFixed(1)} KB</span><span>${esc(formatDateTime(b.createdAt))}</span></div></div></div>`,
                  )
                  .join('')
          }
        </div>
      </section>
    </div>

    <section class="card">
      <div class="card-header">
        <h2 class="card-title">Sync Audit Log</h2>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Source</th><th>Status</th><th>Counts (+ / ~ / -)</th><th>Finished</th><th>Notes / Error</th></tr></thead>
          <tbody>
            ${
              (s.recentRuns || []).length === 0
                ? `<tr><td colspan="5" class="empty">No sync runs recorded yet.</td></tr>`
                : s.recentRuns
                    .map(
                      (r) => `
              <tr>
                <td><strong>${esc(r.source)}</strong></td>
                <td><span class="pill ${r.status === 'ok' ? 'pill-ok' : r.status === 'partial' ? 'pill-warn' : 'pill-danger'}">${esc(r.status)}</span></td>
                <td>+${r.addedCount} / ~${r.updatedCount} / -${r.removedCount}</td>
                <td>${esc(formatDateTime(r.finishedAt))}</td>
                <td>${esc(r.errorMessage || (r.httpStatus ? `HTTP ${r.httpStatus}` : 'OK'))}</td>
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

function render() {
  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'school', label: 'School Hub' },
    { id: 'projects', label: 'Projects & Tasks' },
    { id: 'vault', label: 'Knowledge Vault' },
    { id: 'sync', label: 'Sync & System' },
  ];

  let body = '';
  if (state.tab === 'home') body = renderHome();
  else if (state.tab === 'school') body = renderSchool();
  else if (state.tab === 'projects') body = renderProjectsAndTasks();
  else if (state.tab === 'vault') body = renderVault();
  else if (state.tab === 'sync') body = renderSync();

  root.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">P</div>
          <div>
            <h1>POLARIS</h1>
            <div class="brand-sub">Personal Command Center &middot; ALIE Context Hub</div>
          </div>
        </div>
        <div class="topbar-actions">
          <nav class="nav-tabs">
            ${tabs
              .map(
                (t) =>
                  `<button class="tab-btn ${state.tab === t.id ? 'active' : ''}" data-action="go-tab" data-tab="${t.id}">${t.label}</button>`,
              )
              .join('')}
          </nav>
          <button class="btn btn-sm" data-action="refresh" ${state.loading ? 'disabled' : ''}>${state.loading ? 'Loading...' : 'Refresh'}</button>
        </div>
      </header>
      <main style="display:flex;flex-direction:column;gap:12px;">${body}</main>
    </div>
    ${state.toast ? `<div class="toast">${esc(state.toast)}</div>` : ''}
  `;
}

root.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;

  try {
    if (action === 'go-tab') {
      state.tab = btn.dataset.tab;
      await loadTabData(state.tab);
    } else if (action === 'refresh') {
      await loadTabData(state.tab);
    } else if (action === 'sync-timetable') {
      showToast('Syncing Windesheim timetable...');
      const res = await callTool('polaris_sync_timetable', {});
      showToast(res.ok ? `Synced ${res.totalParsed} timetable events.` : res.error || 'Sync failed.');
      await loadTabData(state.tab);
    } else if (action === 'scan-school') {
      showToast('Scanning local school folders...');
      const res = await callTool('polaris_scan_school_docs', {});
      showToast(`Indexed ${res.totalIndexed} docs, ${res.deadlinesImported} deadlines.`);
      await loadTabData(state.tab);
    } else if (action === 'filter-school') {
      state.schoolFilter.query = document.getElementById('school-search-input')?.value || '';
      state.schoolFilter.courseBlock = document.getElementById('school-block-select')?.value || '';
      await loadTabData('school');
    } else if (action === 'open-file') {
      await openFileInAntigravity(btn.dataset.path);
    } else if (action === 'edit-prep') {
      state.editingEventUid = state.editingEventUid === btn.dataset.uid ? null : btn.dataset.uid;
      render();
    } else if (action === 'save-prep') {
      const uid = btn.dataset.uid;
      const updated = document.getElementById('prep-note-input')?.value ?? '';
      await callTool('polaris_app_update_event_notes', { uid, notes: updated });
      state.editingEventUid = null;
      showToast('Saved class prep note.');
      await loadTabData('school');
    } else if (action === 'discover-projects') {
      const res = await callTool('polaris_discover_projects', {});
      showToast(`Discovered ${res.discovered} projects (+${res.added} new).`);
      await loadTabData('projects');
    } else if (action === 'toggle-edit-project') {
      state.editingProjectId = state.editingProjectId === btn.dataset.id ? null : btn.dataset.id;
      render();
    } else if (action === 'save-project') {
      const id = btn.dataset.id;
      await callTool('polaris_upsert_project', {
        id,
        status: document.getElementById(`ep-status-${id}`)?.value,
        priority: document.getElementById(`ep-priority-${id}`)?.value,
        currentPhase: document.getElementById(`ep-phase-${id}`)?.value,
        nextStep: document.getElementById(`ep-next-${id}`)?.value,
        blocker: document.getElementById(`ep-blocker-${id}`)?.value,
      });
      state.editingProjectId = null;
      showToast('Project updated.');
      await loadTabData('projects');
    } else if (action === 'delete-project') {
      const id = btn.dataset.id;
      await callTool('polaris_delete_project', { id, ignoreFutureDiscovery: true });
      state.editingProjectId = null;
      showToast('Removed project from POLARIS (disk files untouched).');
      await loadTabData('projects');
    } else if (action === 'add-task') {
      const title = document.getElementById('new-task-title')?.value?.trim();
      if (!title) return showToast('Enter a task title first.');
      const dueDate = document.getElementById('new-task-due')?.value || '';
      await callTool('polaris_upsert_task', {
        title,
        priority: document.getElementById('new-task-priority')?.value || 'P2',
        projectId: document.getElementById('new-task-project')?.value || null,
        dueIso: dueDate ? `${dueDate}T17:00:00+01:00` : null,
        recurrenceRule: document.getElementById('new-task-recur')?.value || '',
      });
      showToast('Task added.');
      await loadTabData('projects');
    } else if (action === 'complete-task') {
      const res = await callTool('polaris_complete_task', { id: Number(btn.dataset.id) });
      showToast(res.nextRecurringTask ? 'Completed (next recurring task scheduled).' : 'Task marked done.');
      await loadTabData(state.tab);
    } else if (action === 'delete-task') {
      await callTool('polaris_delete_task', { id: Number(btn.dataset.id) });
      showToast('Task deleted.');
      await loadTabData('projects');
    } else if (action === 'search-notes') {
      state.noteQuery = document.getElementById('vault-search')?.value || '';
      await loadTabData('vault');
    } else if (action === 'add-note') {
      const title = document.getElementById('note-title')?.value?.trim();
      const bodyMd = document.getElementById('note-body')?.value || '';
      const rawTags = document.getElementById('note-tags')?.value || '';
      if (!title) return showToast('Enter a note title first.');
      const tags = rawTags.split(',').map((t) => t.trim()).filter(Boolean);
      await callTool('polaris_upsert_note', { title, bodyMd, tags });
      showToast('Note saved to Knowledge Vault.');
      await loadTabData('vault');
    } else if (action === 'delete-note') {
      await callTool('polaris_delete_note', { id: Number(btn.dataset.id) });
      showToast('Note deleted.');
      await loadTabData('vault');
    } else if (action === 'save-mastery') {
      const topic = document.getElementById('m-topic')?.value?.trim();
      const course = document.getElementById('m-course')?.value?.trim() || '';
      const mState = document.getElementById('m-state')?.value || 'Blind Spots';
      const evidenceNotes = document.getElementById('m-evidence')?.value?.trim() || '';
      if (!topic) return showToast('Enter a topic first.');
      await callTool('polaris_upsert_mastery', { topic, course, state: mState, evidenceNotes });
      showToast(`Saved mastery: ${topic} (${mState}).`);
      await loadTabData('vault');
    } else if (action === 'save-ical-url') {
      const url = document.getElementById('secret-ical-url')?.value?.trim();
      if (!url) return showToast('Paste your Windesheim HTTPS iCal URL first.');
      await callTool('polaris_app_set_timetable_url', { url });
      showToast('Saved timetable URL securely (never exposed to LLM).');
      await loadTabData('sync');
    } else if (action === 'create-backup') {
      const res = await callTool('polaris_backup', {});
      showToast(`Backup verified: ${res.filename}`);
      await loadTabData('sync');
    } else if (action === 'export-snapshot') {
      const res = await callTool('polaris_export_snapshot', {});
      showToast(`Exported snapshot (${res.counts.tasks} tasks, ${res.counts.notes} notes).`);
      await loadTabData('sync');
    } else if (action === 'ask-briefing') {
      await askAlie(
        'ALIE, give me a concise POLARIS briefing for today and this week: upcoming Windesheim classes, urgent Datapunt deadlines, project blockers, and the single best next step.',
      );
    } else if (action === 'ask-class') {
      await askAlie(
        `ALIE, help me prepare for my Windesheim class "${btn.dataset.summary}" (${btn.dataset.when}). Check POLARIS school docs for relevant slides or exercises.`,
      );
    } else if (action === 'ask-dojo') {
      await askAlie(
        `ALIE, start an AI Study Dojo session on "${btn.dataset.topic}". Check my POLARIS mastery status and relevant school materials first.`,
      );
    } else if (action === 'attach-project') {
      const res = await callTool('polaris_app_get_project', { id: btn.dataset.id });
      if (res.project) {
        await attachAlieContext(
          `Project: ${res.project.name}`,
          JSON.stringify(res.project, null, 2),
        );
      }
    } else if (action === 'attach-note') {
      const note = state.notes.find((n) => n.id === Number(btn.dataset.id));
      if (note) {
        await attachAlieContext(`Note: ${note.title}`, `# ${note.title}\n\n${note.bodyMd}`);
      }
    }
  } catch (err) {
    showToast(err.message);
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
  }
});

// Register MCP App handlers BEFORE connect()
app.ontoolinput = () => {
  state.loading = true;
  render();
};

app.ontoolresult = (result) => {
  state.loading = false;
  const sc = result?.structuredContent;
  if (sc?.dashboard) {
    state.dashboard = sc.dashboard;
    if (sc.tab) state.tab = sc.tab;
    render();
    if (state.tab !== 'home') {
      loadTabData(state.tab);
    }
  } else {
    render();
  }
};

app.onhostcontextchanged = (ctx) => {
  if (ctx?.theme) applyDocumentTheme(ctx.theme);
  if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
};

async function init() {
  render();
  await app.connect();
  const ctx = app.getHostContext();
  if (ctx?.theme) applyDocumentTheme(ctx.theme);
  if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);

  const caps = app.getHostCapabilities() || {};
  state.caps = {
    message: Boolean(caps.message),
    updateModelContext: Boolean(caps.updateModelContext),
  };

  if (!state.dashboard) {
    await loadTabData('home');
  } else {
    render();
  }
}

init().catch((err) => {
  root.innerHTML = `<div style="padding:20px;color:#f87171;">POLARIS UI failed to connect: ${esc(err?.message || err)}</div>`;
});
