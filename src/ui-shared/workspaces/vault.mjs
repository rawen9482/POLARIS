import { esc, formatDateTime, renderSafeMarkdown, renderSteppedBar } from '../format.mjs';
import { icon } from '../icons.mjs';

export function renderVaultWorkspace({ state, bridge }) {
  const groups = [
    { key: 'In Repair', label: 'IN REPAIR // PRIORITY FOCUS', cls: 'tag-warn' },
    { key: 'Blind Spots', label: 'BLIND SPOTS // QUEUED', cls: 'tag-danger' },
    { key: 'Verified', label: 'VERIFIED MASTERY', cls: 'tag-ok' },
  ];
  const verifiedCount = state.mastery.filter((m) => m.state === 'Verified').length;
  const inRepairCount = state.mastery.filter((m) => m.state === 'In Repair').length;
  const editingNote = state.editingNoteId
    ? state.notes.find((n) => n.id === state.editingNoteId) || null
    : null;

  return `
    <div class="monolith-page">
      <div class="workspace-summary-bar">
        <div class="summary-stats">
          <span class="summary-stat is-blue">VAULT NOTES: <strong>${state.notes.length}</strong></span>
          <span class="summary-stat is-ok">VERIFIED MASTERY: <strong>${verifiedCount}/${state.mastery.length}</strong></span>
          <span class="summary-stat ${inRepairCount > 0 ? 'is-crimson' : ''}">IN REPAIR: <strong>${inRepairCount}</strong></span>
          ${state.noteTag ? `<span class="summary-stat is-blue">TAG FILTER: <strong>#${esc(state.noteTag)}</strong> <button class="hud-link" data-action="clear-note-tag">[CLEAR]</button></span>` : ''}
        </div>
      </div>

      <div class="mono-split even">
        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${icon('vault', { size: 14 })} 03.A // KNOWLEDGE VAULT (${state.notes.length})</span>
            <div class="stream-actions">
              <button class="btn btn-sm btn-blue" data-action="sync-tine" title="Index local Tine POLARIS-Notes (.md)">${icon('sync', { size: 12 })} Sync Tine</button>
              <button class="btn btn-sm btn-primary" data-action="toggle-note-composer">${state.showNoteComposer ? 'Close' : '+ New Entry'}</button>
            </div>
          </div>
          <div class="form-row">
            <input id="vault-search" class="grow" type="text" placeholder="FTS5 full-text search across notes..." value="${esc(state.noteQuery)}" />
            <button class="btn btn-blue" data-action="search-notes">${icon('search', { size: 13 })} Search</button>
          </div>
          ${
            state.showNoteComposer
              ? `<div class="track-block" style="border-left:2px solid var(--blue);">
                  <div class="band-meta">${editingNote ? `EDITING NOTE #${editingNote.id}` : 'NEW KNOWLEDGE ENTRY'}</div>
                  <div class="form-row">
                    <input id="note-title" class="grow" type="text" placeholder="Note title..." value="${esc(editingNote?.title || '')}" />
                    <input id="note-tags" type="text" placeholder="tags (comma-separated)" value="${esc((editingNote?.tags || []).join(', '))}" />
                  </div>
                  <textarea id="note-body" placeholder="Markdown notes, troubleshooting discoveries, architecture summaries...">${esc(editingNote?.bodyMd || '')}</textarea>
                  <div class="form-row">
                    <button class="btn btn-sm btn-primary" data-action="add-note">${editingNote ? 'Update Entry' : 'Save Entry'}</button>
                    ${editingNote ? `<button class="btn btn-sm btn-ghost" data-action="cancel-note-edit">Cancel</button>` : ''}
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
                      const isLong = (n.bodyMd || '').length > 320;
                      const previewText = expanded || !isLong ? n.bodyMd : `${n.bodyMd.slice(0, 320)}…`;
                      return `
                <div class="stream-row" style="flex-direction:column;">
                  <div class="band-header" style="width:100%;">
                    <div class="stream-title">${esc(n.title)}</div>
                    <div class="stream-actions">
                      ${isLong ? `<button class="btn btn-sm btn-ghost" data-action="toggle-note-expand" data-id="${n.id}">${expanded ? 'Collapse' : 'Read Full'}</button>` : ''}
                      <button class="btn btn-sm btn-ghost" data-action="edit-note" data-id="${n.id}" aria-label="Edit note">${icon('edit', { size: 12 })}</button>
                      ${bridge.canAttachContext ? `<button class="btn btn-sm" data-action="attach-note" data-id="${n.id}" title="Attach to ALIE">${icon('attach', { size: 12 })}</button>` : ''}
                      <button class="btn btn-sm btn-ghost" data-action="confirm-delete-note" data-id="${n.id}" data-title="${esc(n.title)}" aria-label="Delete note">${icon('trash', { size: 13 })}</button>
                    </div>
                  </div>
                  <div class="stream-sub">
                    ${String(n.sourceRef || '').startsWith('tine:') ? `<span class="tag tag-info">TINE</span>` : ''}
                    ${(n.tags || []).map((tg) => `<button class="tag tag-btn" data-action="filter-note-tag" data-tag="${esc(tg)}">#${esc(tg)}</button>`).join('')}
                    <span class="mono">${esc(formatDateTime(n.updatedAt))}</span>
                  </div>
                  <div class="note-body alie-md">${renderSafeMarkdown(previewText)}</div>
                </div>`;
                    })
                    .join('')
            }
          </div>
        </section>

        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker is-crimson">${icon('spark', { size: 14 })} 03.B // STUDY DOJO MASTERY (${verifiedCount}/${state.mastery.length})</span>
            <button class="btn btn-sm btn-blue" data-action="toggle-mastery-form">${state.showMasteryForm ? 'Close' : '+ Track Topic'}</button>
          </div>
          ${renderSteppedBar(verifiedCount, state.mastery.length, Math.min(state.mastery.length || 9, 12), { tone: 'ok' })}
          ${
            state.showMasteryForm
              ? `<div class="track-block" style="border-left:2px solid var(--crimson);">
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
