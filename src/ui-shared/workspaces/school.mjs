import { esc, formatDateTime, formatTimeRange, tagClassForLevel } from '../format.mjs';
import { icon } from '../icons.mjs';
import { renderCompetencyRadar } from '../radar.mjs';

export function renderSchoolWorkspace({ state, bridge }) {
  const allSchoolDeadlines = state.tasks.filter(
    (t) => t.source === 'brightspace_html' || t.source === 'windesheim_results',
  );
  const visibleDeadlines = state.showCompletedDeadlines
    ? allSchoolDeadlines
    : allSchoolDeadlines.filter((t) => t.status !== 'done');
  const doneCount = allSchoolDeadlines.filter((t) => t.status === 'done').length;

  const kms = state.schoolResults.filter((r) => r.category === 'kennismeting');
  const selectedKm = kms.find((k) => k.code === state.selectedKmCode) || kms[kms.length - 1] || null;
  const latestKm = kms[kms.length - 1] || null;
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
            <span class="band-kicker">${icon('calendar', { size: 14 })} 01.A // SCHEDULE VECTOR (60D)</span>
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
                      <div class="stream-title">
                        ${isExam ? `<span class="tag tag-crimson">ASSESSMENT</span>` : ''}
                        <span>${esc(ev.summary)}</span>
                      </div>
                      <div class="stream-sub">
                        ${ev.location ? `<span class="mono">${icon('pin', { size: 11 })} ${esc(ev.location)}</span>` : ''}
                        ${ev.teacher ? `<span>${esc(ev.teacher)}</span>` : ''}
                      </div>
                      ${ev.userPrepNotes ? `<div class="next-callout" style="margin-top:6px;"><strong>Prep:</strong> ${esc(ev.userPrepNotes)}</div>` : ''}
                    </div>
                    <div class="stream-actions">
                      <button class="btn btn-sm" data-action="edit-prep" data-uid="${esc(ev.uid)}">${state.editingEventUid === ev.uid ? 'Close' : 'Note'}</button>
                      ${bridge.canMessageAlie ? `<button class="btn btn-sm btn-blue" data-action="ask-prep" data-topic="${esc(ev.summary)}" data-when="${esc(`${tf.day} ${tf.time}`)}" data-loc="${esc(ev.location || '')}" data-notes="${esc(ev.userPrepNotes || '')}">Voorbereiden</button>` : ''}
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
            <span class="band-kicker is-crimson">${icon('target', { size: 14 })} 01.B // DATAPUNTEN (${visibleDeadlines.length} SHOWN &middot; ${doneCount} DONE)</span>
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
                    ${
                      t.status !== 'done'
                        ? `<button class="btn btn-sm btn-blue" data-action="toggle-task-focus" data-id="${t.id}" data-status="${esc(t.status)}">${t.status === 'in_progress' ? 'Pause' : 'Focus'}</button>`
                        : ''
                    }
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
          <div class="radar-frame">
            ${renderCompetencyRadar(selectedKm)}
            ${selectedKm?.notes ? `<div class="band-meta" style="text-align:center;font-family:var(--font-sans);margin-top:6px;">${esc(selectedKm.notes)}</div>` : ''}
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Test</th>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
              <tbody>
                ${
                  kms.length === 0
                    ? `<tr><td colspan="6"><div class="empty-hairline">No Kennismeting records stored yet.</div></td></tr>`
                    : kms
                        .map(
                          (km) => `
                  <tr class="${selectedKm?.code === km.code ? 'is-selected' : ''}">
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
                        .join('')
                }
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
              ${
                dps.length === 0
                  ? `<tr><td colspan="4"><div class="empty-hairline">No Datapunt results match this filter.</div></td></tr>`
                  : dps
                      .map(
                        (dp) => `
                <tr>
                  <td><strong class="mono">${esc(dp.code)}</strong><div class="band-meta" style="font-family:var(--font-sans);">${esc(dp.title)}</div></td>
                  <td>${esc(dp.courseBlock)}</td>
                  <td><span class="tag ${tagClassForLevel(dp.overallStatus)}">${esc(dp.overallStatus)}</span></td>
                  <td style="color:var(--silver);">${esc(dp.notes)}</td>
                </tr>`,
                      )
                      .join('')
              }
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
        ${
          (state.schoolDocs.blocks || []).length > 0
            ? `<div class="chip-row" aria-label="Quick course block filters">
                <button class="filter-chip ${!state.schoolFilter.courseBlock ? 'active' : ''}" data-action="pick-school-block" data-block="">All (${state.schoolDocs.totalCount})</button>
                ${state.schoolDocs.blocks
                  .slice(0, 8)
                  .map(
                    (b) =>
                      `<button class="filter-chip ${state.schoolFilter.courseBlock === b.courseBlock ? 'active' : ''}" data-action="pick-school-block" data-block="${esc(b.courseBlock)}">${esc(b.courseBlock)} (${b.count})</button>`,
                  )
                  .join('')}
              </div>`
            : ''
        }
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
                        <span class="tag tag-info">${esc((doc.ext || '').replace('.', '').toUpperCase() || 'FILE')}</span>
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
                            ${bridge.canOpenFile ? `<button class="btn btn-sm btn-blue" data-action="open-file" data-doc-id="${esc(doc.id)}" data-path="${esc(doc.absPath)}">Open</button>` : ''}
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
          <button class="sub-tab ${state.schoolSubTab === 'results' ? 'active' : ''}" data-action="school-subtab" data-sub="results">B // Competency Radar (${state.schoolResults.length})</button>
          <button class="sub-tab ${state.schoolSubTab === 'docs' ? 'active' : ''}" data-action="school-subtab" data-sub="docs">C // Archive (${state.schoolDocs.totalCount})</button>
        </div>
        <span class="band-meta">WINDESHEIM HBO-ICT // BC1 26-27</span>
      </div>
      <div class="workspace-summary-bar">
        <div class="summary-stats">
          <span class="summary-stat is-blue">CLASSES (60D): <strong>${state.schedule.length}</strong></span>
          <span class="summary-stat is-ok">DATAPUNTEN DONE: <strong>${doneCount}/${allSchoolDeadlines.length}</strong></span>
          ${latestKm ? `<span class="summary-stat">LATEST KM: <strong>${esc(latestKm.code)} (${esc(latestKm.overallStatus || 'recorded')})</strong></span>` : ''}
          <span class="summary-stat">INDEXED DOCS: <strong>${state.schoolDocs.totalCount}</strong></span>
        </div>
      </div>
      ${body}
    </div>
  `;
}
