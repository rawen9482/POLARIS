import { esc, formatDateTime, renderSteppedBar } from '../format.mjs';
import { icon } from '../icons.mjs';

const RULE_TYPE_LABELS = {
  wettelijke_verplichting: { label: 'Wettelijke plicht', cls: 'tag-crimson' },
  exameneis: { label: 'CBR Exameneis', cls: 'tag-info' },
  veiligheidsadvies: { label: 'Veiligheidsadvies', cls: 'tag-ok' },
  ezelsbruggetje: { label: 'Ezelsbruggetje', cls: 'tag-warn' },
};

function fmtCountdown(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = String(Math.floor(s / 60)).padStart(2, '0');
  const r = String(s % 60).padStart(2, '0');
  return `${m}:${r}`;
}

function renderOverviewTab(d) {
  const p = d.progress;
  const rec = d.recommendation;

  return `
    <div class="mono-split">
      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker">${icon('target', { size: 14 })} AANBEVOLEN VOLGENDE STAP</span>
          <span class="tag ${d.readiness.ready ? 'tag-boven' : 'tag-info'}">${esc(d.readiness.statusLabel)}</span>
        </div>

        <div class="track-block" style="border-left:2px solid var(--crimson);">
          <div class="stream-title">${esc(rec.title)}</div>
          <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);">${esc(rec.reason)}</div>
          <div class="form-row" style="margin-top:4px;">
            <button class="btn btn-primary" data-action="driving-rec-go" data-rec-action="${esc(rec.action)}" data-lesson-id="${esc(rec.lessonId || '')}" data-topic-id="${esc(rec.topicId || '')}">${icon('play', { size: 12 })} ${esc(rec.ctaLabel)}</button>
            <button class="btn btn-blue" data-action="driving-subtab" data-sub="cursus">${icon('book', { size: 12 })} Open Cursus</button>
            <button class="btn" data-action="driving-subtab" data-sub="eind">${icon('award', { size: 12 })} Oefenexamen (50)</button>
          </div>
        </div>

        <div class="band-header" style="margin-top:4px;">
          <span class="band-kicker">${icon('car', { size: 14 })} BEHEERSING PER MODULE (${p.masteredTopics}/${p.totalTopics})</span>
          <span class="band-meta">${p.totalQuestionsInBank} ORIGINELE VRAGEN</span>
        </div>
        ${renderSteppedBar(p.masteredTopics, p.totalTopics, 10, { tone: 'blue' })}

        <div class="stream-list">
          ${d.topics
            .map(
              (t) => `
            <div class="stream-row ${t.masteryLevel === 'extra_oefening' ? 'is-focus' : ''}">
              <div class="stream-main">
                <div class="stream-title">
                  <span class="mono" style="color:var(--blue);">${esc(t.code)}</span>
                  <span>${esc(t.title)}</span>
                  <span class="tag ${t.masteryTagCls}">${esc(t.masteryLabel)}</span>
                </div>
                <div class="stream-sub">
                  <span>Lessen: ${t.lessonsCompleted}/${t.totalLessons}</span>
                  <span>Uniek goed: ${t.uniqueCorrectCount}/${t.totalQuestions}</span>
                  ${t.attempts > 0 ? `<span class="mono">${t.accuracyPct}% (${t.correct}/${t.attempts})</span>` : '<span>Nog niet geoefend</span>'}
                  ${t.unresolvedMistakes > 0 ? `<span class="tag tag-danger">${t.unresolvedMistakes} open fout</span>` : ''}
                  ${t.dueForReview ? `<span class="tag tag-warn">Herhaling klaar</span>` : ''}
                </div>
              </div>
              <div class="stream-actions">
                <button class="btn btn-sm btn-blue" data-action="driving-start-practice" data-topic="${esc(t.topicId)}" data-mode="practice">Oefen</button>
              </div>
            </div>`,
            )
            .join('')}
        </div>
      </section>

      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker is-crimson">${icon('shield', { size: 14 })} EXAMENFORMAT &amp; GEREEDHEID</span>
          <span class="band-meta">GEVERIFIEERD ${esc(d.lastVerified)}</span>
        </div>

        <div class="track-block">
          <div class="band-meta">OFFICIEEL CBR RIJBEWIJS B (SINDS ${esc(d.examSpec.effectiveSince)})</div>
          <div class="hud-line"><span>Examenvragen</span><strong class="mono">${d.examSpec.scoredQuestions} regulier (+ ${d.examSpec.unscoredTestQuestions} test)</strong></div>
          <div class="hud-line"><span>Tijdsduur</span><strong class="mono">${d.examSpec.standardDurationMinutes} min (extra tijd: ${d.examSpec.extendedDurationMinutes} min)</strong></div>
          <div class="hud-line"><span>Officiële CBR-slaaggrens</span><strong class="mono" style="color:var(--ok);">≥ ${d.examSpec.cbrPassScore}/${d.examSpec.scoredQuestions} (max ${d.examSpec.cbrMaxMistakes} fout)</strong></div>
          <div class="hud-line"><span>Strenge POLARIS-norm</span><strong class="mono" style="color:var(--crimson);">${d.examStats.consecutiveStrictStreak}/${d.examStats.strictTarget} × 50/50</strong></div>
          <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);margin-top:4px;">${esc(d.examSpec.formatSummary)}</div>
        </div>

        <div class="band-header">
          <span class="band-kicker">${icon('alert', { size: 14 })} RECENTE FOUTEN (${p.unresolvedMistakes} OPEN)</span>
          <button class="hud-link" data-action="driving-subtab" data-sub="fouten">LOGBOEK &rarr;</button>
        </div>
        ${
          d.recentMistakes.length === 0
            ? `<div class="empty-hairline">Nog geen fouten vastgelegd. Begin met Les 1.1 of start een oefensessie.</div>`
            : `<div class="stream-list">
                ${d.recentMistakes
                  .slice(0, 5)
                  .map(
                    (m) => `
                  <div class="stream-row ${m.resolved ? '' : 'is-focus'}">
                    <div class="stream-main">
                      <div class="stream-title">
                        <span class="tag ${m.resolved ? 'tag-ok' : 'tag-danger'}">${m.resolved ? 'Opgelost' : 'Open'}</span>
                        <span class="mono">${esc(m.topicCode)}</span>
                        <span>${esc(m.prompt.slice(0, 74))}${m.prompt.length > 74 ? '…' : ''}</span>
                      </div>
                      <div class="band-meta" style="font-family:var(--font-sans);margin-top:3px;">Denkfout: ${esc(m.probableCause)}</div>
                    </div>
                  </div>`,
                  )
                  .join('')}
              </div>`
        }

        <div class="band-header">
          <span class="band-kicker">${icon('award', { size: 14 })} LAATSTE OEFENEXAMENS</span>
          <button class="hud-link" data-action="driving-subtab" data-sub="eind">EINDTOETS &rarr;</button>
        </div>
        ${
          d.examStats.recentExams.length === 0
            ? `<div class="empty-hairline">Nog geen volledige 50-vragen oefenexamens afgerond.</div>`
            : `<div class="stream-list">
                ${d.examStats.recentExams
                  .slice(0, 4)
                  .map(
                    (ex) => `
                  <div class="stream-row">
                    <div class="stream-main">
                      <div class="stream-title">
                        <span class="tag ${ex.passedStrict ? 'tag-boven' : ex.passedCbr ? 'tag-ok' : 'tag-danger'}">${ex.score}/${ex.questionCount}</span>
                        <span>${ex.passedStrict ? '100% Strenge norm' : ex.passedCbr ? 'CBR-norm gehaald' : 'Extra training nodig'}</span>
                      </div>
                      <div class="stream-sub"><span class="mono">${fmtCountdown(ex.elapsedSeconds)}</span><span>${esc(formatDateTime(ex.completedAt))}</span></div>
                    </div>
                    <button class="btn btn-sm" data-action="driving-view-exam" data-id="${ex.id}">Bekijk</button>
                  </div>`,
                  )
                  .join('')}
              </div>`
        }
      </section>
    </div>
  `;
}

function renderCursusTab({ state, d }) {
  const lesson = state.drivingLesson;
  const search = state.drivingSearchResults;

  return `
    <div class="mono-split left-narrow">
      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker">${icon('book', { size: 14 })} CURRICULUM (10 MODULES · 20 LESSEN)</span>
        </div>

        <div class="form-row">
          <input id="driving-search-input" class="grow" type="text" placeholder="Zoek op regel, bord, artikel (bijv. mistlicht, art. 15, 750 kg)..." value="${esc(state.drivingSearchQuery)}" />
          <button class="btn btn-blue" data-action="driving-search">${icon('search', { size: 13 })} Zoek</button>
        </div>

        ${
          search
            ? `<div class="track-block" style="border-left:2px solid var(--blue);">
                <div class="band-header">
                  <span class="band-meta">ZOEKRESULTAAT "${esc(search.query)}" (${search.lessons.length} lessen, ${search.questions.length} vragen)</span>
                  <button class="hud-link" data-action="driving-clear-search">SLUIT</button>
                </div>
                ${
                  search.lessons.length === 0 && search.questions.length === 0
                    ? `<div class="band-meta">Geen overeenkomsten gevonden.</div>`
                    : `
                  ${search.lessons
                    .map(
                      (l) => `<div class="hud-line"><span><strong>Les ${esc(l.code)}</strong> ${esc(l.title)}</span><button class="hud-link" data-action="driving-open-lesson" data-id="${esc(l.id)}">OPEN</button></div>`,
                    )
                    .join('')}
                  ${search.questions
                    .slice(0, 5)
                    .map(
                      (q) => `<div class="hud-line"><span>[VRAAG] ${esc(q.prompt.slice(0, 62))}…</span><button class="hud-link" data-action="driving-start-practice" data-topic="${esc(q.topicId)}" data-mode="practice">OEFEN</button></div>`,
                    )
                    .join('')}`
                }
              </div>`
            : ''
        }

        <div style="display:flex;flex-direction:column;gap:10px;">
          ${d.curriculumSummary
            .map((mod) => {
              const tp = d.topics.find((t) => t.topicId === mod.id);
              return `
              <div class="track-block" style="padding:12px 13px;gap:6px;">
                <div class="band-header">
                  <span class="mono" style="color:var(--blue);font-size:11px;font-weight:700;">${esc(mod.code)} // ${esc(mod.title)}</span>
                  ${tp ? `<span class="tag ${tp.masteryTagCls}">${esc(tp.masteryShort)}</span>` : ''}
                </div>
                <div class="stream-list">
                  ${mod.lessons
                    .map(
                      (l) => `
                    <div class="stream-row ${lesson?.id === l.id ? 'is-focus' : ''}" style="padding:8px 8px 8px 10px;">
                      <div class="stream-main">
                        <div class="stream-title" style="font-size:12.5px;">
                          <span class="tag ${l.completed ? 'tag-ok' : ''}">${l.completed ? '✓' : esc(l.code)}</span>
                          <span>${esc(l.title)}</span>
                          ${l.isManualExtra ? `<span class="tag tag-warn">Schakelauto</span>` : ''}
                        </div>
                        <div class="stream-sub"><span>~${l.estimatedMinutes} min</span><span>${l.questionCount} oefenvragen</span></div>
                      </div>
                      <button class="btn btn-sm ${lesson?.id === l.id ? 'btn-primary' : 'btn-blue'}" data-action="driving-open-lesson" data-id="${esc(l.id)}">Open</button>
                    </div>`,
                    )
                    .join('')}
                </div>
              </div>`;
            })
            .join('')}
        </div>
      </section>

      <section class="mono-col">
        ${
          !lesson
            ? `<div class="empty-hairline">Kies een les links (start bij Les 1.1 als je vanaf nul begint) om de volledige uitleg, voorbeelden, examenvallen en korte oefentoets te openen.</div>`
            : `
          <div class="band-header">
            <span class="band-kicker">${icon('book', { size: 14 })} LES ${esc(lesson.code)} // ${esc(lesson.moduleTitle)}</span>
            <div class="stream-actions">
              <span class="tag ${lesson.completed ? 'tag-ok' : 'tag-info'}">${lesson.completed ? 'Afgerond' : 'Bezig'}</span>
              ${lesson.isManualExtra ? `<span class="tag tag-warn">Schakelauto + Theorie</span>` : ''}
            </div>
          </div>

          <h2 style="margin:0;font-size:19px;font-weight:600;color:var(--text);">${esc(lesson.title)}</h2>
          <p style="margin:0;color:var(--silver);line-height:1.6;">${esc(lesson.intro)}</p>

          ${lesson.diagramSvg || ''}

          <!-- 1. BEGRIPPENLIJST -->
          <div class="track-block">
            <div class="band-kicker" style="font-size:10.5px;">BEGRIPPEN &amp; VERKEERSTERMEN</div>
            ${lesson.glossary
              .map(
                (g) => `<div class="hud-line" style="flex-direction:column;align-items:flex-start;gap:2px;"><strong>${esc(g.term)}</strong><span>${esc(g.def)}</span></div>`,
              )
              .join('')}
          </div>

          <!-- 2. EXACTE REGELS, UITZONDERINGEN & BRONNEN -->
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div class="band-kicker" style="font-size:10.5px;">EXACTE REGELS, UITZONDERINGEN &amp; OFFICIELE BRON</div>
            ${lesson.rules
              .map((r) => {
                const rt = RULE_TYPE_LABELS[r.type] || { label: r.type, cls: '' };
                return `
              <div class="driving-rule-card">
                <div class="band-header">
                  <strong style="color:var(--text);">${esc(r.title)}</strong>
                  <span class="tag ${rt.cls}">${esc(rt.label)}</span>
                </div>
                <p style="margin:6px 0;color:var(--text);">${esc(r.rule)}</p>
                <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);"><strong>Wanneer:</strong> ${esc(r.when)}</div>
                <div class="band-meta" style="font-family:var(--font-sans);color:var(--warn);margin-top:3px;"><strong>Uitzonderingen:</strong> ${esc(r.exceptions)}</div>
                <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);margin-top:3px;"><strong>Waarom:</strong> ${esc(r.why)}</div>
                <div class="stream-sub" style="margin-top:6px;">
                  <span class="tag tag-info">${esc(r.articleRef)}</span>
                  <span class="mono">Gecontroleerd: ${esc(r.verifiedAt)}</span>
                </div>
              </div>`;
              })
              .join('')}
          </div>

          <!-- 3. PRAKTIJKVOORBEELDEN & EXAMENVALLEN -->
          <div class="vitals-grid">
            <div class="vitals-card">
              <div class="band-kicker" style="font-size:10.5px;">PRAKTIJKVOORBEELDEN</div>
              <ul style="margin:0;padding-left:18px;color:var(--silver);display:flex;flex-direction:column;gap:6px;">
                ${lesson.examples.map((ex) => `<li>${esc(ex)}</li>`).join('')}
              </ul>
            </div>
            <div class="vitals-card" style="border-left:2px solid var(--crimson);">
              <div class="band-kicker is-crimson" style="font-size:10.5px;">VEELGEMAAKTE FOUTEN &amp; EXAMENVALLEN</div>
              <ul style="margin:0;padding-left:18px;color:var(--silver);display:flex;flex-direction:column;gap:6px;">
                ${lesson.pitfalls.map((pf) => `<li>${esc(pf)}</li>`).join('')}
              </ul>
            </div>
          </div>

          <!-- 4. VERGELIJKINGEN -->
          <div class="table-wrap">
            <table>
              <thead><tr><th>Regel / Situatie A</th><th>Niet verwarren met B</th></tr></thead>
              <tbody>
                ${lesson.comparisons
                  .map((c) => `<tr><td>${esc(c.left)}</td><td style="color:var(--blue);">${esc(c.right)}</td></tr>`)
                  .join('')}
              </tbody>
            </table>
          </div>

          <!-- 5. PERSOONLIJKE NOTITIES & LES AFRONDEN -->
          <div class="track-block">
            <div class="band-header">
              <span class="band-kicker" style="font-size:10.5px;">PERSOONLIJKE LESNOTITIES</span>
              <div class="stream-actions">
                <button class="btn btn-sm btn-blue" data-action="driving-save-lesson-notes" data-id="${esc(lesson.id)}">Bewaar notitie</button>
                <button class="btn btn-sm ${lesson.completed ? '' : 'btn-primary'}" data-action="driving-toggle-lesson-complete" data-id="${esc(lesson.id)}" data-completed="${lesson.completed ? '1' : '0'}">${icon('check', { size: 12 })} ${lesson.completed ? 'Gemarkeerd als afgerond' : 'Markeer les afgerond'}</button>
              </div>
            </div>
            <textarea id="driving-lesson-note" placeholder="Schrijf hier je eigen ezelsbruggetje of lastige punten voor deze les...">${esc(lesson.userNotes || '')}</textarea>
            <div class="form-row" style="justify-content:space-between;">
              <div>
                ${lesson.prevLessonId ? `<button class="btn btn-sm" data-action="driving-open-lesson" data-id="${esc(lesson.prevLessonId)}">&larr; Vorige les</button>` : ''}
                ${lesson.nextLessonId ? `<button class="btn btn-sm btn-blue" data-action="driving-open-lesson" data-id="${esc(lesson.nextLessonId)}">Volgende les &rarr;</button>` : ''}
              </div>
              <button class="btn btn-sm btn-primary" data-action="driving-start-practice" data-lesson="${esc(lesson.id)}" data-topic="${esc(lesson.moduleId)}" data-mode="lesson">${icon('play', { size: 12 })} Start korte lestoets (${lesson.questions.length} vragen)</button>
            </div>
          </div>`
        }
      </section>
    </div>
  `;
}

function renderOefenenTab({ state, d }) {
  const qs = state.drivingPracticeQuestions || [];
  const idx = state.drivingPracticeIndex || 0;
  const cur = qs[idx] || null;
  const fb = state.drivingLastFeedback;

  return `
    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker">${icon('target', { size: 14 })} ADAPTIEF OEFENEN &amp; TOETSEN</span>
        <span class="band-meta">ANTWOORDEN BLIJVEN VERBORGEN TOT JE KIEST</span>
      </div>

      <div class="form-row">
        <select id="driving-practice-topic" aria-label="Kies onderwerp">
          <option value="">Alle onderwerpen (gemengd)</option>
          ${d.topics
            .map(
              (t) =>
                `<option value="${esc(t.topicId)}" ${state.drivingPracticeTopic === t.topicId ? 'selected' : ''}>${esc(t.code)} — ${esc(t.title)} (${esc(t.masteryShort)})</option>`,
            )
            .join('')}
        </select>
        <select id="driving-practice-diff" aria-label="Moeilijkheidsgraad">
          <option value="" ${!state.drivingPracticeDiff ? 'selected' : ''}>Alle niveaus</option>
          <option value="basis" ${state.drivingPracticeDiff === 'basis' ? 'selected' : ''}>Basis</option>
          <option value="gemiddeld" ${state.drivingPracticeDiff === 'gemiddeld' ? 'selected' : ''}>Gemiddeld</option>
          <option value="moeilijk" ${state.drivingPracticeDiff === 'moeilijk' ? 'selected' : ''}>Moeilijk (examenvallen)</option>
        </select>
        <button class="btn btn-primary" data-action="driving-load-practice" data-mode="practice">${icon('play', { size: 12 })} Start oefenset</button>
        <button class="btn btn-blue" data-action="driving-load-practice" data-mode="review">${icon('sync', { size: 12 })} Herhaal fouten</button>
        <button class="btn" data-action="driving-load-practice" data-mode="mixed">Gemengde 15-vragen toets</button>
      </div>

      ${
        !cur
          ? `<div class="empty-hairline">Kies een onderwerp of klik op <strong>Start oefenset</strong> om met originele CBR-oefenvragen te trainen.</div>`
          : `
        <div class="track-block" style="max-width:860px;">
          <div class="band-header">
            <div class="stream-actions">
              <span class="tag tag-info">VRAAG ${idx + 1} / ${qs.length}</span>
              <span class="tag">${esc(cur.type)}</span>
              <span class="tag ${cur.difficulty === 'moeilijk' ? 'tag-crimson' : cur.difficulty === 'gemiddeld' ? 'tag-warn' : 'tag-ok'}">${esc(cur.difficulty)}</span>
            </div>
            <span class="band-meta mono">${esc(cur.articleRef)}</span>
          </div>

          ${cur.diagramSvg || ''}

          <div style="font-size:15.5px;font-weight:600;color:var(--text);line-height:1.5;">${esc(cur.prompt)}</div>

          <div class="driving-options">
            ${cur.options
              .map((opt, optIdx) => {
                let stateCls = '';
                if (fb && fb.questionId === cur.id) {
                  if (optIdx === fb.correctIndex) stateCls = 'is-correct';
                  else if (optIdx === fb.selectedIndex && !fb.isCorrect) stateCls = 'is-wrong';
                }
                const letter = String.fromCharCode(65 + optIdx);
                return `
              <button class="driving-option-btn ${stateCls}" data-action="driving-answer" data-qid="${esc(cur.id)}" data-idx="${optIdx}" ${fb && fb.questionId === cur.id ? 'disabled' : ''}>
                <span class="driving-opt-key">${letter}</span>
                <span>${esc(opt)}</span>
              </button>`;
              })
              .join('')}
          </div>

          ${
            fb && fb.questionId === cur.id
              ? `
            <div class="driving-feedback ${fb.isCorrect ? 'is-ok' : 'is-wrong'}">
              <div class="band-header">
                <strong style="color:${fb.isCorrect ? 'var(--ok)' : 'var(--crimson)'};">${fb.isCorrect ? '✓ GOED BEANTWOORD' : '✕ FOUT BEANTWOORD — DENKFOUT GEVONDEN'}</strong>
                <span class="tag ${fb.topicProgress.masteryTagCls}">${esc(fb.topicProgress.masteryLabel)} (${fb.topicProgress.accuracyPct}%)</span>
              </div>
              ${!fb.isCorrect && fb.probableCause ? `<div style="margin-top:6px;color:var(--warn);"><strong>Vermoedelijke denkfout:</strong> ${esc(fb.probableCause)}</div>` : ''}
              <p style="margin:8px 0 4px;color:var(--text);line-height:1.55;">${esc(fb.explanation)}</p>
              <div class="stream-sub">
                <span class="tag tag-info">${esc(fb.articleRef)}</span>
                <span class="mono">Bron gecontroleerd: ${esc(fb.verifiedAt)}</span>
              </div>
              <div class="form-row" style="margin-top:10px;">
                ${
                  !fb.isCorrect && fb.followUpQuestion
                    ? `<button class="btn btn-primary" data-action="driving-load-followup">Nieuwe vraag over dit onderwerp &rarr;</button>`
                    : ''
                }
                ${
                  idx + 1 < qs.length
                    ? `<button class="btn btn-blue" data-action="driving-next-question">Volgende vraag &rarr;</button>`
                    : `<button class="btn btn-blue" data-action="driving-load-practice" data-mode="practice">Nieuwe oefenset laden</button>`
                }
              </div>
            </div>`
              : ''
          }
        </div>`
      }
    </section>
  `;
}

function renderFoutenTab({ state, d }) {
  const mistakes = state.drivingMistakes || [];
  const openCount = mistakes.filter((m) => !m.resolved).length;

  return `
    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker is-crimson">${icon('alert', { size: 14 })} PERSOONLIJK FOUTENLOGBOEK (${openCount} OPEN / ${mistakes.length} TOTAAL)</span>
        <div class="stream-actions">
          <select id="driving-mistake-topic" aria-label="Filter fouten op onderwerp">
            <option value="">Alle onderwerpen</option>
            ${d.topics
              .map(
                (t) =>
                  `<option value="${esc(t.topicId)}" ${state.drivingMistakeTopic === t.topicId ? 'selected' : ''}>${esc(t.code)} — ${esc(t.title)}</option>`,
              )
              .join('')}
          </select>
          <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
            <input id="driving-mistake-open-only" type="checkbox" ${state.drivingMistakeOpenOnly ? 'checked' : ''} /> ALLEEN OPEN
          </label>
        </div>
      </div>

      <div class="band-meta" style="font-family:var(--font-sans);">
        Een open fout wordt pas opgelost wanneer je een <strong>andere, nieuwe vraag</strong> binnen hetzelfde onderwerp correct beantwoordt — zo bewijs je dat je de regel echt begrijpt.
      </div>

      ${
        mistakes.length === 0
          ? `<div class="empty-hairline">Geen fouten in dit filter. Ga door met oefenen of start een oefenexamen.</div>`
          : `<div class="stream-list">
              ${mistakes
                .map(
                  (m) => `
                <div class="stream-row ${m.resolved ? '' : 'is-focus'}">
                  <div class="stream-main">
                    <div class="stream-title">
                      <span class="tag ${m.resolved ? 'tag-ok' : 'tag-danger'}">${m.resolved ? 'Opgelost' : 'Open'}</span>
                      <span class="mono" style="color:var(--blue);">${esc(m.topicCode)}</span>
                      <span>${esc(m.prompt)}</span>
                    </div>
                    <div class="stream-sub">
                      <span style="color:var(--crimson);">Jouw keuze: ${esc(m.selectedOption)}</span>
                      <span style="color:var(--ok);">Juist: ${esc(m.correctOption)}</span>
                    </div>
                    <div class="band-meta" style="font-family:var(--font-sans);color:var(--warn);margin-top:4px;"><strong>Denkfout:</strong> ${esc(m.probableCause)}</div>
                    <div class="band-meta" style="font-family:var(--font-sans);margin-top:3px;">${esc(m.explanation)} <span class="mono">(${esc(m.articleRef)})</span></div>
                  </div>
                  <div class="stream-actions">
                    <button class="btn btn-sm btn-blue" data-action="driving-start-practice" data-topic="${esc(m.topicId)}" data-mode="review">Herstel</button>
                  </div>
                </div>`,
                )
                .join('')}
            </div>`
      }
    </section>
  `;
}

function renderVoortgangTab(d) {
  return `
    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker">${icon('award', { size: 14 })} VOORTGANG, BEHEERSING &amp; GESPREIDE HERHALING</span>
        <span class="band-meta">CURSUS v${esc(d.version)} · GECONTROLEERD ${esc(d.lastVerified)}</span>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Module</th>
              <th>Beheersingsniveau</th>
              <th>Lessen</th>
              <th>Score &amp; Uniek</th>
              <th>Moeilijk</th>
              <th>Zekerheid</th>
              <th>Volgende herhaling</th>
            </tr>
          </thead>
          <tbody>
            ${d.topics
              .map(
                (t) => `
              <tr>
                <td><strong class="mono" style="color:var(--blue);">${esc(t.code)}</strong> ${esc(t.title)}</td>
                <td><span class="tag ${t.masteryTagCls}">${esc(t.masteryLabel)}</span></td>
                <td class="mono">${t.lessonsCompleted}/${t.totalLessons}</td>
                <td class="mono">${t.attempts > 0 ? `${t.accuracyPct}% (${t.correct}/${t.attempts})` : '—'} · ${t.uniqueCorrectCount}/${t.totalQuestions}</td>
                <td class="mono">${t.hardCorrect}/${t.hardAttempts}</td>
                <td>
                  <select id="driving-conf-${esc(t.topicId)}" name="driving-conf-${esc(t.topicId)}" class="driving-conf-select" data-topic-id="${esc(t.topicId)}" aria-label="Zekerheid ${esc(t.code)}">
                    <option value="onzeker" ${t.confidence === 'onzeker' ? 'selected' : ''}>Onzeker</option>
                    <option value="gemiddeld" ${t.confidence === 'gemiddeld' ? 'selected' : ''}>Gemiddeld</option>
                    <option value="zeker" ${t.confidence === 'zeker' ? 'selected' : ''}>Zeker</option>
                  </select>
                </td>
                <td class="mono">${t.nextReviewAt ? `${t.dueForReview ? '<span class="tag tag-warn">Nu</span> ' : ''}${esc(formatDateTime(t.nextReviewAt))}` : '—'}</td>
              </tr>`,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker">${icon('shield', { size: 14 })} OFFICIEEL BRONNENREGISTER &amp; VERSIEBEHEER</span>
        <span class="band-meta">${d.sources.length} OFFICIELE BRONNEN</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Bron</th><th>Dekking</th><th>URL</th><th>Gecontroleerd</th></tr></thead>
          <tbody>
            ${d.sources
              .map(
                (s) => `
              <tr>
                <td><strong>${esc(s.name)}</strong></td>
                <td style="color:var(--silver);">${esc(s.scope)}</td>
                <td class="mono" style="font-size:11px;color:var(--blue);">${esc(s.url)}</td>
                <td class="mono">${esc(s.verifiedAt)}</td>
              </tr>`,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderEindTab({ state, d }) {
  const active = state.drivingActiveExam;
  const review = state.drivingExamReview;

  // Active timed exam mode (answers hidden until submission!)
  if (active && active.status === 'in_progress') {
    const idx = state.drivingExamIndex || 0;
    const q = active.questions[idx];
    const answers = state.drivingExamAnswers || {};
    const answeredCount = Object.keys(answers).length;
    const remainingSec = Math.max(0, active.durationSeconds - (state.drivingExamElapsedSec || 0));

    return `
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker is-crimson">${icon('clock', { size: 14 })} CBR-OEFENEXAMEN #${active.id} — EXAMENOMSTANDIGHEDEN</span>
          <div class="stream-actions">
            <span class="driving-timer ${remainingSec <= 300 ? 'is-low' : ''}" id="driving-exam-timer">${fmtCountdown(remainingSec)}</span>
            <span class="tag tag-info">${answeredCount}/${active.questionCount} BEANTWOORD</span>
            <button class="btn btn-sm btn-primary" data-action="driving-submit-exam">Inleveren &amp; Nakijken</button>
          </div>
        </div>

        <div class="driving-exam-grid" aria-label="Vraagnavigatie">
          ${active.questions
            .map((item, i) => {
              const isAns = answers[item.id] !== undefined;
              return `<button class="exam-cell ${i === idx ? 'is-current' : ''} ${isAns ? 'is-answered' : ''}" data-action="driving-exam-jump" data-idx="${i}">${i + 1}</button>`;
            })
            .join('')}
        </div>

        ${
          q
            ? `
          <div class="track-block" style="max-width:860px;">
            <div class="band-header">
              <span class="tag tag-info">VRAAG ${idx + 1} VAN ${active.questionCount}</span>
              <span class="tag">${esc(q.type)}</span>
            </div>
            ${q.diagramSvg || ''}
            <div style="font-size:15.5px;font-weight:600;color:var(--text);line-height:1.5;">${esc(q.prompt)}</div>
            <div class="driving-options">
              ${q.options
                .map((opt, optIdx) => {
                  const chosen = answers[q.id] === optIdx;
                  const letter = String.fromCharCode(65 + optIdx);
                  return `
                <button class="driving-option-btn ${chosen ? 'is-selected' : ''}" data-action="driving-exam-pick" data-qid="${esc(q.id)}" data-idx="${optIdx}">
                  <span class="driving-opt-key">${letter}</span>
                  <span>${esc(opt)}</span>
                </button>`;
                })
                .join('')}
            </div>
            <div class="form-row" style="justify-content:space-between;margin-top:8px;">
              <button class="btn" data-action="driving-exam-jump" data-idx="${Math.max(0, idx - 1)}" ${idx === 0 ? 'disabled' : ''}>&larr; Vorige</button>
              ${
                idx + 1 < active.questionCount
                  ? `<button class="btn btn-blue" data-action="driving-exam-jump" data-idx="${idx + 1}">Volgende &rarr;</button>`
                  : `<button class="btn btn-primary" data-action="driving-submit-exam">Examen inleveren (${answeredCount}/${active.questionCount})</button>`
              }
            </div>
          </div>`
            : ''
        }
      </section>
    `;
  }

  return `
    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker is-crimson">${icon('award', { size: 14 })} EINDVOORBEREIDING &amp; STRENGE GEREEDHEIDSNORM</span>
        <div class="stream-actions">
          <button class="btn btn-primary" data-action="driving-start-exam" data-count="50" data-duration="1800">${icon('play', { size: 12 })} Start Volledig CBR-Examen (50 vragen · 30 min)</button>
          <button class="btn btn-blue" data-action="driving-start-exam" data-count="50" data-duration="2700">Extra tijd (45 min)</button>
        </div>
      </div>

      <div class="alert-strip info" style="border:1px solid var(--blue-line);border-radius:var(--radius-sm);">
        <span>${esc(d.readiness.disclaimer)}</span>
      </div>

      <div class="vitals-grid">
        <div class="vitals-card">
          <div class="band-kicker" style="font-size:10.5px;">GEREEDHEIDSCHECKLIST</div>
          ${d.readiness.checks
            .map(
              (c) => `
            <div class="hud-line">
              <span>${c.done ? '✓' : '○'} ${esc(c.label)}</span>
              <span class="tag ${c.done ? 'tag-ok' : 'tag-warn'}">${esc(c.detail)}</span>
            </div>`,
            )
            .join('')}
        </div>

        <div class="vitals-card">
          <div class="band-kicker" style="font-size:10.5px;">OPEENVOLGENDE 50/50 REEKS</div>
          <div class="hud-line"><span>Huidige foutloze reeks</span><strong class="mono" style="color:var(--crimson);">${d.examStats.consecutiveStrictStreak} / ${d.examStats.strictTarget}</strong></div>
          ${renderSteppedBar(d.examStats.consecutiveStrictStreak, d.examStats.strictTarget, 5, { tone: 'ok' })}
          <div class="hud-line"><span>Gemaakte volledige examens</span><strong class="mono">${d.examStats.fullExamCount}</strong></div>
          <div class="hud-line"><span>Beste score</span><strong class="mono">${d.examStats.bestScore}/50</strong></div>
          <div class="hud-line"><span>Gemiddelde score</span><strong class="mono">${d.examStats.avgScore !== null ? `${d.examStats.avgScore}/50` : '—'}</strong></div>
        </div>
      </div>

      ${
        review
          ? `
        <div class="track-block" style="border-left:2px solid ${review.passedStrict ? 'var(--ok)' : review.passedCbr ? 'var(--blue)' : 'var(--crimson)'};">
          <div class="band-header">
            <span class="band-kicker">UITSLAG OEFENEXAMEN #${review.id}: ${review.score}/${review.questionCount} (${fmtCountdown(review.elapsedSeconds)})</span>
            <div class="stream-actions">
              <span class="tag ${review.passedStrict ? 'tag-boven' : review.passedCbr ? 'tag-ok' : 'tag-danger'}">${review.passedStrict ? '100% STRENGE NORM' : review.passedCbr ? 'CBR-NORM GEHAALD (≥44)' : 'ONVOLDOENDE (<44)'}</span>
              <button class="btn btn-sm btn-ghost" data-action="driving-close-exam-review">Sluit</button>
            </div>
          </div>

          <div class="table-wrap">
            <table>
              <thead><tr><th>Onderwerp</th><th>Score</th><th>Status</th><th>Actie</th></tr></thead>
              <tbody>
                ${Object.values(review.topicBreakdown || {})
                  .map(
                    (tb) => `
                  <tr>
                    <td><strong class="mono">${esc(tb.code)}</strong> ${esc(tb.title)}</td>
                    <td class="mono">${tb.correct}/${tb.total} (${tb.pct}%)</td>
                    <td><span class="tag ${tb.pct === 100 ? 'tag-ok' : tb.pct >= 80 ? 'tag-warn' : 'tag-danger'}">${tb.pct === 100 ? 'Foutloos' : 'Herhaling nodig'}</span></td>
                    <td>${tb.pct < 100 ? `<button class="btn btn-sm btn-blue" data-action="driving-start-practice" data-topic="${esc(tb.topicId)}" data-mode="review">Train zwak punt</button>` : '—'}</td>
                  </tr>`,
                  )
                  .join('')}
              </tbody>
            </table>
          </div>

          <div class="band-meta">FOUT BEANTWOORDE VRAGEN (${(review.reviewItems || []).filter((i) => !i.isCorrect).length})</div>
          <div class="stream-list">
            ${(review.reviewItems || [])
              .filter((i) => !i.isCorrect)
              .map(
                (item) => `
              <div class="stream-row is-focus">
                <div class="stream-main">
                  <div class="stream-title">${esc(item.prompt)}</div>
                  <div class="stream-sub">
                    <span style="color:var(--crimson);">Jouw antwoord: ${item.selectedIndex >= 0 ? esc(item.options[item.selectedIndex]) : 'Niet beantwoord'}</span>
                    <span style="color:var(--ok);">Juist: ${esc(item.options[item.correctIndex])}</span>
                  </div>
                  <div class="band-meta" style="font-family:var(--font-sans);margin-top:4px;">${esc(item.explanation)} <span class="mono">(${esc(item.articleRef)})</span></div>
                </div>
              </div>`,
              )
              .join('') || `<div class="empty-hairline" style="color:var(--ok);">Foutloos examen! Alle ${review.questionCount} vragen juist beantwoord.</div>`}
          </div>
        </div>`
          : ''
      }
    </section>
  `;
}

export function renderDrivingWorkspace({ state }) {
  const d = state.drivingDashboard;
  if (!d) {
    return `<div class="mono-band"><div class="empty-hairline">POLARIS // RIJBEWIJSACADEMIE wordt geladen...</div></div>`;
  }

  const sub = state.drivingSubTab || 'overzicht';
  const tabs = [
    { id: 'overzicht', label: 'A // Overzicht' },
    { id: 'cursus', label: `B // Cursus (${d.progress.completedLessons}/${d.progress.totalLessons})` },
    { id: 'oefenen', label: 'C // Oefenen' },
    { id: 'fouten', label: `D // Foutenlogboek (${d.progress.unresolvedMistakes})` },
    { id: 'voortgang', label: 'E // Voortgang & Bronnen' },
    { id: 'eind', label: `F // Eindvoorbereiding (${d.examStats.consecutiveStrictStreak}/${d.examStats.strictTarget})` },
  ];

  let body = '';
  if (sub === 'overzicht') body = renderOverviewTab(d);
  else if (sub === 'cursus') body = renderCursusTab({ state, d });
  else if (sub === 'oefenen') body = renderOefenenTab({ state, d });
  else if (sub === 'fouten') body = renderFoutenTab({ state, d });
  else if (sub === 'voortgang') body = renderVoortgangTab(d);
  else if (sub === 'eind') body = renderEindTab({ state, d });

  return `
    <div class="monolith-page">
      <div class="sub-strip">
        <div class="sub-tabs" role="tablist">
          ${tabs
            .map(
              (t) =>
                `<button class="sub-tab ${sub === t.id ? 'active' : ''}" data-action="driving-subtab" data-sub="${t.id}">${esc(t.label)}</button>`,
            )
            .join('')}
        </div>
        <span class="band-meta">POLARIS // RIJBEWIJSACADEMIE (B · SCHAKELAUTO)</span>
      </div>

      <div class="workspace-summary-bar">
        <div class="summary-stats">
          <span class="summary-stat is-blue">VOORTGANG: <strong>${d.progress.coursePct}%</strong></span>
          <span class="summary-stat">LESSEN: <strong>${d.progress.completedLessons}/${d.progress.totalLessons}</strong></span>
          <span class="summary-stat is-ok">BEHEERST: <strong>${d.progress.masteredTopics}/${d.progress.totalTopics}</strong></span>
          <span class="summary-stat ${d.progress.unresolvedMistakes > 0 ? 'is-crimson' : ''}">OPEN FOUTEN: <strong>${d.progress.unresolvedMistakes}</strong></span>
          <span class="summary-stat">50/50 REEKS: <strong>${d.examStats.consecutiveStrictStreak}/${d.examStats.strictTarget}</strong></span>
        </div>
      </div>

      ${body}
    </div>
  `;
}
