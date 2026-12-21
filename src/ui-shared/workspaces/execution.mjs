import { esc, formatDateTime, renderSteppedBar } from '../format.mjs';
import { icon } from '../icons.mjs';

export function renderExecutionWorkspace({ state, bridge }) {
  const projOptions = state.projects
    .map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`)
    .join('');

  const openCount = state.tasks.filter((t) => t.status !== 'done').length;
  const focusCount = state.tasks.filter((t) => t.status === 'in_progress').length;
  const blockerCount = state.projects.filter((p) => Boolean(p.blocker)).length;

  return `
    <div class="monolith-page">
      <div class="workspace-summary-bar">
        <div class="summary-stats">
          <span class="summary-stat is-blue">ACTIVE TRACKS: <strong>${state.projects.length}</strong></span>
          <span class="summary-stat">QUEUED TASKS: <strong>${openCount}</strong></span>
          <span class="summary-stat ${focusCount > 0 ? 'is-ok' : ''}">IN FOCUS: <strong>${focusCount}</strong></span>
          <span class="summary-stat ${blockerCount > 0 ? 'is-crimson' : ''}">BLOCKERS: <strong>${blockerCount}</strong></span>
        </div>
      </div>

      <div class="mono-split left-narrow">
        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${icon('projects', { size: 14 })} 02.A // ACTIVE TRACKS (${state.projects.length})</span>
            <button class="btn btn-sm" data-action="discover-projects">Discover</button>
          </div>

          ${
            state.projects.length === 0
              ? `<div class="empty-hairline">No projects tracked yet. Click Discover to scan workspace folders.</div>`
              : state.projects
                  .map((p) => {
                    const total = p.openTasks + p.doneTasks;
                    const isEditing = state.editingProjectId === p.id;
                    const isDec = state.decisionProjectId === p.id;
                    return `
              <div class="track-block ${p.blocker ? 'has-blocker' : ''}">
                <div class="band-header">
                  <div class="stream-title">
                    <span>${esc(p.name)}</span>
                    <span class="tag ${p.priority === 'P1' ? 'tag-crimson' : 'tag-info'}">${esc(p.priority)}</span>
                    <span class="tag">${esc(p.status)}</span>
                  </div>
                  <div class="stream-actions">
                    <button class="btn btn-sm" data-action="toggle-edit-project" data-id="${esc(p.id)}">${isEditing ? 'Close' : 'Edit'}</button>
                    <button class="btn btn-sm btn-blue" data-action="toggle-decision-form" data-id="${esc(p.id)}">+ Decision</button>
                    ${bridge.canAttachContext ? `<button class="btn btn-sm" data-action="attach-project" data-id="${esc(p.id)}" title="Attach to ALIE">${icon('attach', { size: 12 })}</button>` : ''}
                  </div>
                </div>
                <div class="stream-sub">
                  ${p.currentPhase ? `<span>${esc(p.currentPhase)}</span>` : ''}
                  <span class="mono">${p.doneTasks}/${total} DONE</span>
                  <span class="mono">${p.decisions.length} DECISIONS</span>
                </div>
                ${total > 0 ? renderSteppedBar(p.doneTasks, total, 11, { tone: 'blue' }) : ''}
                ${p.nextStep ? `<div class="next-callout"><strong>Next:</strong> ${esc(p.nextStep)}</div>` : ''}
                ${p.blocker ? `<div class="alert-strip danger" style="padding:7px 10px;border:1px solid var(--crimson-line);"><span><strong>Blocker:</strong> ${esc(p.blocker)}</span></div>` : ''}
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
                      ${t.status === 'blocked' ? `<span class="tag tag-danger">Blocked</span>` : ''}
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
                    ${
                      t.status !== 'done'
                        ? `<button class="btn btn-sm btn-blue" data-action="toggle-task-focus" data-id="${t.id}" data-status="${esc(t.status)}" title="${t.status === 'in_progress' ? 'Return to todo' : 'Mark as working on'}">${icon('play', { size: 11 })} ${t.status === 'in_progress' ? 'Pause' : 'Focus'}</button>`
                        : ''
                    }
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
