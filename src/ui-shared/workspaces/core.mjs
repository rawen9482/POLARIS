import {
  countdownLabel,
  esc,
  formatDateTime,
  formatTimeRange,
  getAmsterdamGreeting,
  renderSteppedBar,
} from '../format.mjs';
import { icon } from '../icons.mjs';
import { parseScoreRatio } from '../radar.mjs';

export function renderCoreWorkspace({ state, bridge, coreStatus }) {
  const d = state.dashboard;
  if (!d) {
    return `
      <div class="orbit-home" style="justify-content:center;align-items:center;">
        <canvas id="orbitCoreCanvas" class="orbit-canvas"></canvas>
        <div class="core-kicker">INITIALIZING POLARIS CORE</div>
      </div>`;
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
    alertStrip = `<div class="alert-strip danger"><span>Last timetable sync failed (cached classes preserved): ${esc(sh.timetableLatest.errorMessage)}</span><button class="btn btn-sm btn-primary" data-action="sync-timetable">Retry</button></div>`;
  } else if (sh.timetableStale) {
    alertStrip = `<div class="alert-strip info"><span>Timetable cache is over 6h old (last sync: ${esc(formatDateTime(sh.timetableLastSuccess?.finishedAt))}).</span><button class="btn btn-sm btn-blue" data-action="sync-timetable">Refresh</button></div>`;
  }

  const docCount = d.counts.schoolDocuments ?? 0;
  const cmdPlaceholder = bridge.canMessageAlie
    ? 'Prompt ALIE directly, or run /search, /task, /sync, /python, /results...'
    : `Search ${docCount} school docs & vault notes, or run /task <title>, /sync, /python, /results...`;

  const syncLabel = !sh.timetableConfigured
    ? 'UNCONFIGURED'
    : sh.timetableLatest?.status === 'error'
      ? 'SYNC ERROR'
      : sh.timetableStale
        ? 'STALE (>6H)'
        : 'SYNCED';
  const syncTone = !sh.timetableConfigured || sh.timetableStale
    ? 'is-warn'
    : sh.timetableLatest?.status === 'error'
      ? 'is-crimson'
      : 'is-ok';

  const kickerCls =
    coreStatus === 'error' || coreStatus === 'thinking'
      ? 'is-crimson'
      : coreStatus === 'attention'
        ? 'is-warn'
        : '';

  return `
    ${alertStrip}
    <div class="orbit-home">
      <!-- COMPACT REAL-DATA SYSTEM SUMMARY STRIP -->
      <div class="core-telemetry-strip" aria-label="Live POLARIS overview">
        <div class="core-metric">
          <span class="core-metric-label">Upcoming Classes</span>
          <span class="core-metric-val is-blue">${d.todayClasses.length + d.upcomingClasses.length}</span>
        </div>
        <div class="core-metric">
          <span class="core-metric-label">Open Tasks</span>
          <span class="core-metric-val ${d.urgentTasks.length > 0 ? 'is-crimson' : ''}">${d.counts.openTasks}</span>
        </div>
        <div class="core-metric">
          <span class="core-metric-label">Study Dojo Verified</span>
          <span class="core-metric-val is-ok">${d.studySnapshot.verified}/${d.studySnapshot.total}</span>
        </div>
        <div class="core-metric">
          <span class="core-metric-label">Timetable Feed</span>
          <span class="core-metric-val ${syncTone}">${syncLabel}</span>
        </div>
      </div>

      <div class="orbit-grid">
        <!-- UPPER LEFT: 01 // ACTIVE DELIVERABLE LOCK (Crimson Command Accent) -->
        <section class="hud-bracket is-command">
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
              <strong class="mono" style="color:${activeTask.status === 'in_progress' ? 'var(--warn)' : 'var(--crimson)'};">${activeTask.status === 'in_progress' ? 'WORKING ON' : esc(activeTask.priority)}${activeCd ? ` &middot; ${esc(activeCd.toUpperCase())}` : ''}</strong>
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
              <button class="btn btn-sm btn-primary" data-action="complete-task" data-id="${activeTask.id}">${icon('check', { size: 12 })} Mark Done</button>
              ${bridge.canMessageAlie ? `<button class="btn btn-sm btn-blue" data-action="ask-dojo" data-topic="${esc(activeTask.title)}">Ask ALIE</button>` : ''}
            </div>`
              : `<div class="hud-title">No urgent deadlines</div><div class="hud-line"><span>All active deliverables clear</span><span class="mono">${d.counts.openTasks} open</span></div>`
          }
        </section>

        <!-- CENTERPIECE: POLARIS DUAL-COLOR AI CORE -->
        <div class="orbit-core-column">
          <canvas id="orbitCoreCanvas" class="orbit-canvas" title="Click to focus POLARIS command bar"></canvas>
          <div class="core-kicker ${kickerCls}">POLARIS CORE // ${esc(coreStatus.toUpperCase())}</div>
          <h2 class="core-greeting">${esc(getAmsterdamGreeting())}.</h2>
          <p class="core-readout">
            ${
              activeTask
                ? `Focus on <strong>${esc(activeTask.title)}</strong>${activeCd ? ` (${esc(activeCd)})` : ''}. `
                : ''
            }${
              nextClassFmt
                ? `Next session: <strong>${esc(nextClass.summary)}</strong> on ${esc(nextClassFmt.day)}.`
                : `${docCount} indexed school docs &middot; ${d.counts.openTasks} open items.`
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
                  <strong class="mono" style="color:${isExam ? 'var(--crimson)' : idx === 0 ? 'var(--blue)' : 'var(--silver)'};">${esc(tf.day)} ${esc(tf.time.split('–')[0])}</strong>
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
            <div class="hud-line"><span>Progress</span><span class="mono">${pythonProj.doneTasks}/${pythonProj.openTasks + pythonProj.doneTasks} completed &middot; Self-paced</span></div>
            ${renderSteppedBar(pythonProj.doneTasks, pythonProj.openTasks + pythonProj.doneTasks, 11, { tone: 'blue' })}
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
              ? `<div class="hud-line"><strong style="color:var(--crimson);">${esc(focusComp.comp)} ${esc(focusComp.score)}</strong><span>${esc(focusComp.level)}</span></div>`
              : ''
          }
          ${
            inRepair.length > 0
              ? `<div class="hud-line"><strong style="color:var(--warn);">In Repair (${inRepairCount})</strong><span>${esc(inRepair[0].topic.slice(0, 34))}${inRepair[0].topic.length > 34 ? '…' : ''}</span></div>`
              : `<div class="hud-line"><strong class="mono">${d.studySnapshot.verified}/${d.studySnapshot.total}</strong><span>Study Dojo Verified</span></div>`
          }
          <div class="hud-line">
            <span class="mono">${docCount} docs &middot; ${d.counts.notes} notes</span>
            <span class="mono">${esc(bridge.modeLabel || 'LOCAL')}</span>
          </div>
        </section>
      </div>

      <!-- POLARIS COMMAND INTERFACE -->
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
          <span class="cmd-kbd" title="Press / to focus">/</span>
          <button class="btn btn-sm btn-primary" data-action="run-cmd">Execute</button>
        </div>
        <div class="cmd-chips">
          ${bridge.canMessageAlie ? `<button class="cmd-chip is-emphasis" data-action="ask-next-prep">${icon('target', { size: 11 })} Volgende Les Voorbereiden</button>` : ''}
          ${bridge.canMessageAlie ? `<button class="cmd-chip is-emphasis" data-action="ask-briefing">${icon('spark', { size: 11 })} Dagelijkse Briefing</button>` : ''}
          <button class="cmd-chip" data-action="sync-timetable">${icon('sync', { size: 11 })} Sync Timetable</button>
          <button class="cmd-chip" data-action="go-school-results">${icon('award', { size: 11 })} KM1–KM5 Radar</button>
          <button class="cmd-chip" data-action="open-python-course">${icon('book', { size: 11 })} Python M0–M10</button>
          <button class="cmd-chip" data-action="go-tab" data-tab="vault">${icon('vault', { size: 11 })} Study Dojo</button>
        </div>
      </div>
    </div>
  `;
}
