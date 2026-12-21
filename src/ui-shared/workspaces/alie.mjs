import { esc, formatDateTime, renderSafeMarkdown } from '../format.mjs';
import { icon } from '../icons.mjs';

export function renderAlieConsole({ state }) {
  const active = state.alieActiveSession;
  const msgs = active?.messages || [];
  const docCount = state.dashboard?.counts?.schoolDocuments;
  const docLabel = typeof docCount === 'number' ? `${docCount} school docs` : 'indexed school docs';
  const currentMode = state.alieMode || 'general';

  const modes = [
    { id: 'general', label: 'Algemeen' },
    { id: 'prep', label: 'Voorbereiden' },
    { id: 'dojo', label: 'Study Dojo' },
  ];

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
            <div class="band-meta">${esc(active?.title || 'Linked to live POLARIS database · Dutch responses')}</div>
          </div>
          <div class="stream-actions">
            <div class="km-selector" role="group" aria-label="ALIE mode">
              ${modes
                .map(
                  (m) =>
                    `<button class="km-btn ${currentMode === m.id ? 'active' : ''}" data-action="alie-set-mode" data-mode="${m.id}" ${state.alieStreaming ? 'disabled' : ''}>${esc(m.label)}</button>`,
                )
                .join('')}
            </div>
            <button class="btn btn-sm" data-action="alie-new-session" ${state.alieStreaming ? 'disabled' : ''}>${icon('plus', { size: 12 })} New</button>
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
              <p>Connected directly to your live Windesheim timetable, KM1–KM5 scores, ${esc(docLabel)}, Python curriculum, and Study Dojo mastery tracker.</p>
              <div class="cmd-chips">
                <button class="cmd-chip is-emphasis" data-action="alie-quick-prompt" data-mode="prep" data-prompt="Geef me een korte voorbereiding (sneak peek) op mijn eerstvolgende Windesheim-les in POLARIS. Check mijn rooster, Brightspace-documenten en Study Dojo mastery: waar gaat de les over, wat kan ik verwachten, welke bestanden zijn relevant en stel 1 snelle warm-up vraag.">${icon('target', { size: 11 })} Volgende Les Voorbereiden</button>
                <button class="cmd-chip is-emphasis" data-action="alie-quick-prompt" data-mode="briefing" data-prompt="ALIE, geef me een korte POLARIS-briefing in het Nederlands: actieve Datapunt-focus, eerstvolgende lessen, Python-voortgang en de belangrijkste volgende stap.">${icon('spark', { size: 11 })} Dagelijkse Briefing</button>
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
                      : `<span class="band-meta">CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>`
                  }
                </div>
              </article>`
                : ''
            }`
          }
        </div>

        <div class="alie-composer">
          <div class="alie-composer-row">
            <textarea id="alie-chat-input" placeholder="Stuur een bericht naar ALIE (Voorbereiden, Study Dojo, Python, rooster, taken)..." ${state.alieStreaming ? 'disabled' : ''}>${esc(state.alieDraft)}</textarea>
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
