const state = {
  authenticated: false,
  checkingAuth: true,
  loginError: '',
  tab: 'home',
  loading: false,
  toast: '',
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

function pillClassForLevel(level) {
  const l = String(level || '').toLowerCase();
  if (l.includes('boven') || l.includes('op niveau') || l === 'done') return 'pill-ok';
  if (l.includes('deels') || l.includes('ontwikkeling') || l.includes('progress')) return 'pill-warn';
  if (l.includes('niet gepubliceerd')) return '';
  return 'pill-info';
}

async function api(path, { method = 'GET', body = null } = {}) {
  const opts = {
    method,
    credentials: 'same-origin',
    headers: {},
  };
  if (body !== null) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }
  const resp = await fetch(path, opts);
  const data = await resp.json().catch(() => ({}));
  if (resp.status === 401) {
    state.authenticated = false;
    render();
    throw new Error(data.error || 'Session expired. Sign in again.');
  }
  if (!resp.ok) {
    throw new Error(data.error || `Request failed (${resp.status})`);
  }
  return data;
}

async function loadTabData(tab = state.tab) {
  if (!state.authenticated) return;
  state.loading = true;
  render();
  try {
    if (tab === 'home') {
      const data = await api('/api/dashboard?tab=home');
      state.dashboard = data.dashboard;
    } else if (tab === 'school') {
      const q = new URLSearchParams({
        query: state.schoolFilter.query || '',
        courseBlock: state.schoolFilter.courseBlock || '',
        limit: '60',
      });
      const [sched, docs, dlTasks, resList] = await Promise.all([
        api(`/api/schedule?days=60&includeHolidays=${state.showHolidays}`),
        api(`/api/school/docs?${q}`),
        api('/api/tasks?includeDone=true&limit=120'),
        api('/api/school/results'),
      ]);
      state.schedule = sched.events || [];
      state.schoolDocs = docs;
      state.tasks = dlTasks.tasks || [];
      state.schoolResults = resList.results || [];
    } else if (tab === 'projects') {
      const tq = new URLSearchParams({
        includeDone: String(state.taskFilter.includeDone),
        limit: '120',
      });
      if (state.taskFilter.projectId) tq.set('projectId', state.taskFilter.projectId);
      const [projRes, taskRes] = await Promise.all([
        api('/api/projects'),
        api(`/api/tasks?${tq}`),
      ]);
      state.projects = projRes.projects || [];
      state.tasks = taskRes.tasks || [];
    } else if (tab === 'vault') {
      const nq = new URLSearchParams({ limit: '60' });
      if (state.noteQuery) nq.set('query', state.noteQuery);
      const [notesRes, masteryRes] = await Promise.all([
        api(`/api/vault/notes?${nq}`),
        api('/api/vault/mastery'),
      ]);
      state.notes = notesRes.notes || [];
      state.mastery = masteryRes.items || [];
    } else if (tab === 'sync') {
      state.syncStatus = await api('/api/sync/status?historyLimit=20');
    }
  } catch (err) {
    showToast(err.message);
  } finally {
    state.loading = false;
    render();
  }
}

function renderLogin() {
  return `
    <div class="login-wrap">
      <div class="login-card">
        <div class="brand">
          <img src="/icon.svg" alt="POLARIS" />
          <div>
            <h1>POLARIS</h1>
            <div class="brand-sub">Private Command Center &middot; Sign In</div>
          </div>
        </div>
        <div class="muted">Enter your POLARIS server access token once to pair this device (saved as an HttpOnly session cookie for 30 days).</div>
        ${state.loginError ? `<div class="banner banner-danger">${esc(state.loginError)}</div>` : ''}
        <input id="login-token" type="password" placeholder="Paste server access token..." autocomplete="current-password" />
        <button class="btn btn-primary" data-action="login">Sign In</button>
      </div>
    </div>
  `;
}

function renderHome() {
  const d = state.dashboard;
  if (!d) return `<div class="empty">Loading POLARIS dashboard...</div>`;
  const allUpcoming = [...d.todayClasses, ...d.upcomingClasses].slice(0, 8);
  const sh = d.syncHealth;

  const banner = !sh.timetableConfigured
    ? `<div class="banner banner-warn"><span>Windesheim timetable URL not configured yet.</span><button class="btn btn-sm" data-action="go-tab" data-tab="sync">Configure</button></div>`
    : sh.timetableLatest?.status === 'error'
      ? `<div class="banner banner-danger"><span>Last timetable sync failed (cached data shown): ${esc(sh.timetableLatest.errorMessage)}</span><button class="btn btn-sm" data-action="sync-timetable">Retry</button></div>`
      : '';

  return `
    ${banner}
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
          <h2 class="card-title">Next Classes &amp; Exams</h2>
          <button class="btn btn-sm" data-action="sync-timetable">Sync iCal</button>
        </div>
        <div class="list">
          ${
            allUpcoming.length === 0
              ? `<div class="empty">No upcoming classes cached.</div>`
              : allUpcoming
                  .map(
                    (ev) => `
            <div class="item-row">
              <div class="item-main">
                <div class="item-title">${esc(ev.summary)}</div>
                <div class="item-meta">
                  <span>${esc(formatDateTime(ev.startIso))}</span>
                  ${ev.location ? `<span>Room ${esc(ev.location)}</span>` : ''}
                  ${ev.teacher ? `<span>${esc(ev.teacher)}</span>` : ''}
                </div>
              </div>
            </div>`,
                  )
                  .join('')
          }
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Priorities &amp; School Deadlines</h2>
          <button class="btn btn-sm" data-action="go-tab" data-tab="projects">Manage</button>
        </div>
        <div class="list">
          ${
            d.urgentTasks.length === 0
              ? `<div class="empty">No urgent deadlines.</div>`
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
                </div>
              </div>
              <button class="btn btn-sm" data-action="complete-task" data-id="${t.id}">Done</button>
            </div>`,
                  )
                  .join('')
          }
        </div>
      </section>
    </div>

    <section class="card">
      <div class="card-header"><h2 class="card-title">Active Projects</h2></div>
      <div class="list">
        ${d.activeProjects
          .map(
            (p) => `
          <div class="item-row">
            <div class="item-main">
              <div class="item-title">${esc(p.name)} <span class="pill pill-info">${esc(p.priority)}</span></div>
              <div class="item-meta">
                ${p.currentPhase ? `<span>${esc(p.currentPhase)}</span>` : ''}
                <span>Open tasks: ${p.openTasks}</span>
                ${p.nextStep ? `<span>Next: ${esc(p.nextStep)}</span>` : ''}
              </div>
            </div>
          </div>`,
          )
          .join('')}
      </div>
    </section>
  `;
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
    (r) => r.category === 'datapunt' && (!state.resultsBlockFilter || r.courseBlock === state.resultsBlockFilter),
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
          <h2 class="card-title">Upcoming Classes</h2>
          <div class="item-actions">
            <label class="muted"><input id="toggle-holidays" type="checkbox" ${state.showHolidays ? 'checked' : ''} /> Holidays</label>
            <button class="btn btn-sm btn-primary" data-action="sync-timetable">Refresh</button>
          </div>
        </div>
        <div class="list">
          ${state.schedule
            .map(
              (ev) => `
            <div class="item-row" style="flex-direction:column;align-items:stretch;">
              <div style="display:flex;justify-content:space-between;gap:8px;">
                <div class="item-main">
                  <div class="item-title">${esc(ev.summary)}</div>
                  <div class="item-meta">
                    <span>${esc(formatDateTime(ev.startIso))}</span>
                    ${ev.location ? `<span>Room ${esc(ev.location)}</span>` : ''}
                    ${ev.teacher ? `<span>${esc(ev.teacher)}</span>` : ''}
                  </div>
                  ${ev.userPrepNotes ? `<div class="muted" style="margin-top:4px;">Prep: ${esc(ev.userPrepNotes)}</div>` : ''}
                </div>
                <button class="btn btn-sm" data-action="edit-prep" data-uid="${esc(ev.uid)}">Note</button>
              </div>
              ${
                state.editingEventUid === ev.uid
                  ? `<div class="form-row" style="margin-top:6px;">
                      <input id="prep-note-input" class="grow" type="text" value="${esc(ev.userPrepNotes)}" placeholder="Class prep note..." />
                      <button class="btn btn-primary btn-sm" data-action="save-prep" data-uid="${esc(ev.uid)}">Save</button>
                    </div>`
                  : ''
              }
            </div>`,
            )
            .join('') || `<div class="empty">No upcoming classes.</div>`}
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <h2 class="card-title">Datapunten (${visibleDeadlines.length} shown &middot; ${completedCount} done)</h2>
          <label class="muted"><input id="toggle-done-deadlines" type="checkbox" ${state.showCompletedDeadlines ? 'checked' : ''} /> Show done</label>
        </div>
        <div class="list">
          ${visibleDeadlines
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
              </div>
              ${t.status !== 'done' ? `<button class="btn btn-sm" data-action="complete-task" data-id="${t.id}">Done</button>` : ''}
            </div>`,
            )
            .join('') || `<div class="empty">No active Datapunten.</div>`}
        </div>
      </section>
    </div>

    ${
      state.schoolResults.length > 0
        ? `
    <section class="card">
      <div class="card-header">
        <h2 class="card-title">Windesheim Results (KM1–KM5 &amp; DP1–DP25)</h2>
        <select id="results-block-filter">
          <option value="">All blocks</option>
          ${resultBlocks.map((b) => `<option value="${esc(b)}" ${state.resultsBlockFilter === b ? 'selected' : ''}>${esc(b)}</option>`).join('')}
        </select>
      </div>
      ${
        kms.length > 0
          ? `<div class="table-wrap"><table>
              <thead><tr><th>KM</th><th>Analyseren</th><th>Adviseren</th><th>Ontwerpen</th><th>Realiseren</th><th>Manage &amp; Control</th></tr></thead>
              <tbody>${kms
                .map((km) => {
                  const cols = ['Analyseren', 'Adviseren', 'Ontwerpen', 'Realiseren', 'Manage & Control'];
                  return `<tr><td><strong>${esc(km.code)}</strong></td>${cols
                    .map((c) => {
                      const cell = km.scores[c];
                      return cell ? `<td><span class="pill ${pillClassForLevel(cell.level)}">${esc(cell.score)}</span></td>` : `<td>—</td>`;
                    })
                    .join('')}</tr>`;
                })
                .join('')}</tbody>
            </table></div>`
          : ''
      }
      <div class="table-wrap" style="margin-top:6px;"><table>
        <thead><tr><th>Datapunt</th><th>Block</th><th>Status</th><th>Criteria</th></tr></thead>
        <tbody>${dps
          .map(
            (dp) => `<tr><td><strong>${esc(dp.code)}</strong><div class="muted">${esc(dp.title)}</div></td><td>${esc(dp.courseBlock)}</td><td><span class="pill ${pillClassForLevel(dp.overallStatus)}">${esc(dp.overallStatus)}</span></td><td class="muted">${esc(dp.notes)}</td></tr>`,
          )
          .join('')}</tbody>
      </table></div>
    </section>`
        : ''
    }

    <section class="card">
      <div class="card-header"><h2 class="card-title">School Docs Index (${state.schoolDocs.totalCount})</h2></div>
      <div class="form-row">
        <input id="school-search-input" class="grow" type="text" placeholder="Search DP23, MQTT, SQL..." value="${esc(state.schoolFilter.query)}" />
        <select id="school-block-select"><option value="">All blocks</option>${blockOptions}</select>
        <button class="btn btn-primary" data-action="filter-school">Search</button>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>Document</th><th>Block</th><th>Root</th></tr></thead>
        <tbody>${(state.schoolDocs.documents || [])
          .slice(0, 40)
          .map((d) => `<tr><td><strong>${esc(d.tocTitle || d.filename)}</strong><div class="muted">${esc(d.relPath)}</div></td><td>${esc(d.courseBlock)}</td><td>${esc(d.rootName)}</td></tr>`)
          .join('') || `<tr><td colspan="3" class="empty">No matches.</td></tr>`}</tbody>
      </table></div>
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
        <div class="card-header"><h2 class="card-title">Projects (${state.projects.length})</h2></div>
        <div class="list">
          ${state.projects
            .map(
              (p) => `
            <div class="item-row" style="flex-direction:column;align-items:stretch;">
              <div style="display:flex;justify-content:space-between;gap:8px;">
                <div class="item-main">
                  <div class="item-title">${esc(p.name)} <span class="pill pill-info">${esc(p.priority)}</span></div>
                  <div class="item-meta">
                    ${p.currentPhase ? `<span>${esc(p.currentPhase)}</span>` : ''}
                    <span>${p.openTasks} open / ${p.doneTasks} done</span>
                  </div>
                  ${p.nextStep ? `<div style="margin-top:4px;"><strong>Next:</strong> ${esc(p.nextStep)}</div>` : ''}
                  ${p.blocker ? `<div style="color:var(--danger);"><strong>Blocker:</strong> ${esc(p.blocker)}</div>` : ''}
                </div>
                <button class="btn btn-sm" data-action="toggle-edit-project" data-id="${esc(p.id)}">${state.editingProjectId === p.id ? 'Close' : 'Edit'}</button>
              </div>
              ${
                state.editingProjectId === p.id
                  ? `<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:6px;">
                      <input id="ep-phase-${esc(p.id)}" type="text" placeholder="Current phase" value="${esc(p.currentPhase)}" />
                      <input id="ep-next-${esc(p.id)}" type="text" placeholder="Next concrete step" value="${esc(p.nextStep)}" />
                      <input id="ep-blocker-${esc(p.id)}" type="text" placeholder="Blocker (empty if none)" value="${esc(p.blocker)}" />
                      <div class="form-row">
                        <button class="btn btn-primary btn-sm" data-action="save-project" data-id="${esc(p.id)}">Save</button>
                      </div>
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
          <h2 class="card-title">Tasks &amp; Python Course (${state.tasks.length})</h2>
          <div class="item-actions">
            <select id="filter-task-project">
              <option value="">All projects</option>
              ${state.projects.map((p) => `<option value="${esc(p.id)}" ${state.taskFilter.projectId === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
            </select>
            <label class="muted"><input id="toggle-done-tasks" type="checkbox" ${state.taskFilter.includeDone ? 'checked' : ''} /> Done</label>
          </div>
        </div>
        <div class="form-row">
          <input id="new-task-title" class="grow" type="text" placeholder="Add a concrete task..." />
          <select id="new-task-priority"><option value="P1">P1</option><option value="P2" selected>P2</option><option value="P3">P3</option></select>
          <select id="new-task-project"><option value="">No project</option>${projOptions}</select>
          <button class="btn btn-primary" data-action="add-task">Add</button>
        </div>
        <div class="list">
          ${state.tasks
            .map(
              (t) => `
            <div class="item-row">
              <div class="item-main">
                <div class="item-title" style="${t.status === 'done' ? 'text-decoration:line-through;opacity:0.6;' : ''}">
                  <span class="pill ${t.priority === 'P1' ? 'pill-danger' : 'pill-info'}">${esc(t.priority)}</span>
                  ${esc(t.title)}
                </div>
                <div class="item-meta">
                  ${t.dueIso ? `<span>Due: ${esc(formatDateTime(t.dueIso))}</span>` : t.deadlineLabel ? `<span>${esc(t.deadlineLabel)}</span>` : ''}
                  ${t.projectId ? `<span>${esc(t.projectId)}</span>` : ''}
                </div>
              </div>
              <div class="item-actions">
                ${t.status !== 'done' ? `<button class="btn btn-sm btn-primary" data-action="complete-task" data-id="${t.id}">Done</button>` : ''}
                <button class="btn btn-sm btn-danger" data-action="delete-task" data-id="${t.id}">Del</button>
              </div>
            </div>`,
            )
            .join('') || `<div class="empty">No tasks match filter.</div>`}
        </div>
      </section>
    </div>
  `;
}

function renderVault() {
  return `
    <div class="grid-2">
      <section class="card">
        <div class="card-header"><h2 class="card-title">Knowledge Vault (${state.notes.length})</h2></div>
        <div class="form-row">
          <input id="vault-search" class="grow" type="text" placeholder="Search notes..." value="${esc(state.noteQuery)}" />
          <button class="btn btn-primary" data-action="search-notes">Search</button>
        </div>
        <div style="border-top:1px solid var(--border);padding-top:8px;display:flex;flex-direction:column;gap:6px;">
          <input id="note-title" type="text" placeholder="New note title..." />
          <textarea id="note-body" placeholder="Markdown notes..."></textarea>
          <button class="btn btn-primary btn-sm" data-action="add-note">Save Note</button>
        </div>
        <div class="list">
          ${state.notes
            .map(
              (n) => `
            <div class="item-row" style="flex-direction:column;align-items:stretch;">
              <div style="display:flex;justify-content:space-between;gap:8px;">
                <div class="item-title">${esc(n.title)}</div>
                <button class="btn btn-sm btn-danger" data-action="delete-note" data-id="${n.id}">Del</button>
              </div>
              <div class="note-preview">${esc(n.bodyMd.slice(0, 360))}${n.bodyMd.length > 360 ? '…' : ''}</div>
            </div>`,
            )
            .join('') || `<div class="empty">No notes yet.</div>`}
        </div>
      </section>

      <section class="card">
        <div class="card-header"><h2 class="card-title">Study Dojo Mastery (${state.mastery.length})</h2></div>
        <div class="list">
          ${state.mastery
            .map(
              (m) => `
            <div class="item-row">
              <div class="item-main">
                <div class="item-title">
                  <span class="pill ${m.state === 'Verified' ? 'pill-ok' : m.state === 'In Repair' ? 'pill-warn' : 'pill-danger'}">${esc(m.state)}</span>
                  ${esc(m.topic)}
                </div>
                <div class="item-meta">${m.course ? `<span>${esc(m.course)}</span>` : ''}${m.evidenceNotes ? `<span>${esc(m.evidenceNotes)}</span>` : ''}</div>
              </div>
            </div>`,
            )
            .join('') || `<div class="empty">No mastery topics yet.</div>`}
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
        <div class="card-header"><h2 class="card-title">Server &amp; Timetable Sync</h2></div>
        <div class="muted">${s.timetableSecret?.maskedUrl ? `Feed: <code>${esc(s.timetableSecret.maskedUrl)}</code>` : 'Not configured'}</div>
        <div class="form-row">
          <button class="btn btn-primary" data-action="sync-timetable">Sync Timetable Now</button>
          <button class="btn" data-action="create-backup">Create Backup</button>
          <button class="btn btn-danger" data-action="logout">Sign Out</button>
        </div>
      </section>
      <section class="card">
        <div class="card-header"><h2 class="card-title">Recent Sync Runs</h2></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Source</th><th>Status</th><th>Finished</th></tr></thead>
          <tbody>${(s.recentRuns || [])
            .slice(0, 10)
            .map((r) => `<tr><td>${esc(r.source)}</td><td><span class="pill ${r.status === 'ok' ? 'pill-ok' : 'pill-danger'}">${esc(r.status)}</span></td><td>${esc(formatDateTime(r.finishedAt))}</td></tr>`)
            .join('')}</tbody>
        </table></div>
      </section>
    </div>
  `;
}

function render() {
  if (state.checkingAuth) {
    root.innerHTML = `<div class="login-wrap"><div class="muted">Connecting to POLARIS...</div></div>`;
    return;
  }
  if (!state.authenticated) {
    root.innerHTML = renderLogin();
    return;
  }

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'school', label: 'School' },
    { id: 'projects', label: 'Projects' },
    { id: 'vault', label: 'Vault' },
    { id: 'sync', label: 'Sync' },
  ];

  let body = '';
  if (state.tab === 'home') body = renderHome();
  else if (state.tab === 'school') body = renderSchool();
  else if (state.tab === 'projects') body = renderProjectsAndTasks();
  else if (state.tab === 'vault') body = renderVault();
  else if (state.tab === 'sync') body = renderSync();

  const tabHtml = tabs
    .map((t) => `<button class="tab-btn ${state.tab === t.id ? 'active' : ''}" data-action="go-tab" data-tab="${t.id}">${t.label}</button>`)
    .join('');

  root.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <div class="brand">
          <img src="/icon.svg" alt="POLARIS" />
          <div>
            <h1>POLARIS</h1>
            <div class="brand-sub">Self-Hosted Command Center</div>
          </div>
        </div>
        <div class="form-row">
          <nav class="desktop-nav">${tabHtml}</nav>
          <button class="btn btn-sm" data-action="refresh">${state.loading ? '...' : 'Refresh'}</button>
        </div>
      </header>
      <main style="display:flex;flex-direction:column;gap:12px;">${body}</main>
    </div>
    <nav class="mobile-nav">${tabHtml}</nav>
    ${state.toast ? `<div class="toast">${esc(state.toast)}</div>` : ''}
  `;
}

root.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;

  try {
    if (action === 'login') {
      const token = document.getElementById('login-token')?.value?.trim();
      if (!token) return;
      state.loginError = '';
      await api('/api/auth/login', { method: 'POST', body: { token } });
      state.authenticated = true;
      await loadTabData('home');
    } else if (action === 'logout') {
      await api('/api/auth/logout', { method: 'POST' });
      state.authenticated = false;
      render();
    } else if (action === 'go-tab') {
      state.tab = btn.dataset.tab;
      await loadTabData(state.tab);
    } else if (action === 'refresh') {
      await loadTabData(state.tab);
    } else if (action === 'sync-timetable') {
      showToast('Syncing timetable...');
      const res = await api('/api/sync/timetable', { method: 'POST' });
      showToast(res.ok ? `Synced ${res.totalParsed} events.` : res.error || 'Sync failed.');
      await loadTabData(state.tab);
    } else if (action === 'filter-school') {
      state.schoolFilter.query = document.getElementById('school-search-input')?.value || '';
      state.schoolFilter.courseBlock = document.getElementById('school-block-select')?.value || '';
      await loadTabData('school');
    } else if (action === 'edit-prep') {
      state.editingEventUid = state.editingEventUid === btn.dataset.uid ? null : btn.dataset.uid;
      render();
    } else if (action === 'save-prep') {
      const uid = btn.dataset.uid;
      const notes = document.getElementById('prep-note-input')?.value ?? '';
      await api(`/api/schedule/${encodeURIComponent(uid)}/notes`, { method: 'PATCH', body: { notes } });
      state.editingEventUid = null;
      showToast('Saved prep note.');
      await loadTabData('school');
    } else if (action === 'toggle-edit-project') {
      state.editingProjectId = state.editingProjectId === btn.dataset.id ? null : btn.dataset.id;
      render();
    } else if (action === 'save-project') {
      const id = btn.dataset.id;
      await api('/api/projects', {
        method: 'POST',
        body: {
          id,
          currentPhase: document.getElementById(`ep-phase-${id}`)?.value,
          nextStep: document.getElementById(`ep-next-${id}`)?.value,
          blocker: document.getElementById(`ep-blocker-${id}`)?.value,
        },
      });
      state.editingProjectId = null;
      showToast('Project updated.');
      await loadTabData('projects');
    } else if (action === 'add-task') {
      const title = document.getElementById('new-task-title')?.value?.trim();
      if (!title) return showToast('Enter a task title.');
      await api('/api/tasks', {
        method: 'POST',
        body: {
          title,
          priority: document.getElementById('new-task-priority')?.value || 'P2',
          projectId: document.getElementById('new-task-project')?.value || null,
        },
      });
      showToast('Task added.');
      await loadTabData('projects');
    } else if (action === 'complete-task') {
      await api(`/api/tasks/${btn.dataset.id}/complete`, { method: 'POST' });
      showToast('Task completed.');
      await loadTabData(state.tab);
    } else if (action === 'delete-task') {
      await api(`/api/tasks/${btn.dataset.id}`, { method: 'DELETE' });
      showToast('Task deleted.');
      await loadTabData('projects');
    } else if (action === 'search-notes') {
      state.noteQuery = document.getElementById('vault-search')?.value || '';
      await loadTabData('vault');
    } else if (action === 'add-note') {
      const title = document.getElementById('note-title')?.value?.trim();
      const bodyMd = document.getElementById('note-body')?.value || '';
      if (!title) return showToast('Enter a note title.');
      await api('/api/vault/notes', { method: 'POST', body: { title, bodyMd } });
      showToast('Note saved.');
      await loadTabData('vault');
    } else if (action === 'delete-note') {
      await api(`/api/vault/notes/${btn.dataset.id}`, { method: 'DELETE' });
      showToast('Note deleted.');
      await loadTabData('vault');
    } else if (action === 'create-backup') {
      const res = await api('/api/system/backup', { method: 'POST', body: {} });
      showToast(`Backup verified: ${res.filename}`);
      await loadTabData('sync');
    }
  } catch (err) {
    if (!state.authenticated) {
      state.loginError = err.message;
      render();
    } else {
      showToast(err.message);
    }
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

async function boot() {
  render();
  try {
    const res = await fetch('/api/ping', { credentials: 'same-origin' });
    const data = await res.json();
    state.authenticated = Boolean(data.authenticated);
  } catch {
    state.authenticated = false;
  } finally {
    state.checkingAuth = false;
  }
  render();
  if (state.authenticated) {
    await loadTabData('home');
  }
}

boot();
