import { DRIVING_LESSONS, DRIVING_MODULES, getDrivingLesson, getDrivingModule } from '../driving/curriculum.mjs';
import {
  DRIVING_QUESTIONS,
  getDrivingQuestion,
  getQuestionsByLesson,
  getQuestionsByTopic,
} from '../driving/questions.mjs';
import {
  CBR_EXAM_SPEC,
  CHANGE_LOG,
  COURSE_VERSION,
  LAST_VERIFIED_DATE,
  MASTERY_META,
  OFFICIAL_SOURCES,
} from '../driving/sources.mjs';
import { renderDrivingDiagram } from '../driving/svg-diagrams.mjs';
import { logActivity } from '../sync-log.mjs';

const VALID_CONFIDENCE = new Set(['onzeker', 'gemiddeld', 'zeker']);
const VALID_MODES = new Set(['lesson', 'practice', 'mixed', 'review', 'exam']);

function parseJson(raw, fallback) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function addHoursIso(now, hours) {
  return new Date(now.getTime() + hours * 3600 * 1000).toISOString();
}

function ensureTopicRow(db, topicId, nowIso) {
  const existing = db.prepare('SELECT * FROM driving_topic_progress WHERE topic_id = ?').get(topicId);
  if (existing) return existing;
  db.prepare(`
    INSERT INTO driving_topic_progress (topic_id, updated_at)
    VALUES (?, ?)
  `).run(topicId, nowIso);
  return db.prepare('SELECT * FROM driving_topic_progress WHERE topic_id = ?').get(topicId);
}

function getUnresolvedMistakeCount(db, topicId) {
  return db
    .prepare('SELECT COUNT(*) AS c FROM driving_mistakes WHERE topic_id = ? AND resolved = 0')
    .get(topicId).c;
}

/**
 * Strictly computes the 6 Dutch mastery levels from verified database evidence.
 * Reading lessons alone never reaches "beheerst" or "geverifieerd".
 */
export function computeMasteryLevel({
  completedLessonCount,
  totalLessonCount,
  attempts,
  correct,
  uniqueCorrectCount,
  hardCorrect,
  unresolvedMistakes,
  reviewStreak,
  confidence,
}) {
  if (completedLessonCount === 0 && attempts === 0) return 'niet_begonnen';
  if (attempts === 0) return 'aan_het_leren';

  const accuracy = correct / attempts;
  if (unresolvedMistakes > 0 || accuracy < 0.7) {
    return 'extra_oefening';
  }
  if (attempts < 3 || accuracy < 0.85) {
    return 'bijna_beheerst';
  }

  const allLessonsDone = completedLessonCount >= totalLessonCount;
  if (allLessonsDone && uniqueCorrectCount >= 5 && confidence !== 'onzeker') {
    if (accuracy >= 0.9 && hardCorrect >= 2 && reviewStreak >= 1) {
      return 'geverifieerd';
    }
    return 'beheerst';
  }

  return 'bijna_beheerst';
}

function computeNextReviewIso(level, isCorrect, now) {
  if (!isCorrect) return addHoursIso(now, 12);
  if (level === 'extra_oefening') return addHoursIso(now, 24);
  if (level === 'bijna_beheerst') return addHoursIso(now, 72);
  if (level === 'beheerst') return addHoursIso(now, 7 * 24);
  if (level === 'geverifieerd') return addHoursIso(now, 14 * 24);
  return addHoursIso(now, 24);
}

function recomputeTopicProgress(db, topicId, { now = new Date(), lastWasCorrect = true } = {}) {
  const mod = getDrivingModule(topicId);
  if (!mod) throw new Error(`Onbekend onderwerp: ${topicId}`);

  const nowIso = now.toISOString();
  const row = ensureTopicRow(db, topicId, nowIso);
  const completedLessons = db
    .prepare('SELECT lesson_id FROM driving_lesson_notes WHERE completed = 1')
    .all()
    .map((r) => r.lesson_id)
    .filter((id) => mod.lessons.some((l) => l.id === id));

  const uniqueCorrectIds = parseJson(row.unique_correct_ids_json, []);
  const unresolvedMistakes = getUnresolvedMistakeCount(db, topicId);

  const level = computeMasteryLevel({
    completedLessonCount: completedLessons.length,
    totalLessonCount: mod.lessons.length,
    attempts: row.attempts,
    correct: row.correct,
    uniqueCorrectCount: uniqueCorrectIds.length,
    hardCorrect: row.hard_correct,
    unresolvedMistakes,
    reviewStreak: row.review_streak,
    confidence: row.confidence,
  });

  const nextReviewAt = row.attempts > 0 ? computeNextReviewIso(level, lastWasCorrect, now) : row.next_review_at;
  const verifiedAt = level === 'geverifieerd' ? row.verified_at || nowIso : null;

  db.prepare(`
    UPDATE driving_topic_progress SET
      mastery_level = ?,
      lessons_completed_json = ?,
      next_review_at = ?,
      verified_at = ?,
      updated_at = ?
    WHERE topic_id = ?
  `).run(level, JSON.stringify(completedLessons), nextReviewAt, verifiedAt, nowIso, topicId);

  return formatTopicProgress(
    db.prepare('SELECT * FROM driving_topic_progress WHERE topic_id = ?').get(topicId),
    mod,
    unresolvedMistakes,
    now,
  );
}

function formatTopicProgress(row, mod, unresolvedMistakes, now = new Date()) {
  const completedLessons = row ? parseJson(row.lessons_completed_json, []) : [];
  const uniqueCorrectIds = row ? parseJson(row.unique_correct_ids_json, []) : [];
  const attempts = row?.attempts || 0;
  const correct = row?.correct || 0;
  const accuracyPct = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
  const level = row?.mastery_level || 'niet_begonnen';
  const meta = MASTERY_META[level] || MASTERY_META.niet_begonnen;
  const nextReviewAt = row?.next_review_at || null;
  const dueForReview = Boolean(nextReviewAt && Date.parse(nextReviewAt) <= now.getTime());

  return {
    topicId: mod.id,
    code: mod.code,
    title: mod.title,
    summary: mod.summary,
    masteryLevel: level,
    masteryLabel: meta.label,
    masteryShort: meta.short,
    masteryTagCls: meta.tagCls,
    lessonsCompleted: completedLessons.length,
    totalLessons: mod.lessons.length,
    completedLessonIds: completedLessons,
    attempts,
    correct,
    accuracyPct,
    uniqueCorrectCount: uniqueCorrectIds.length,
    totalQuestions: getQuestionsByTopic(mod.id).length,
    hardCorrect: row?.hard_correct || 0,
    hardAttempts: row?.hard_attempts || 0,
    unresolvedMistakes,
    reviewStreak: row?.review_streak || 0,
    confidence: row?.confidence || 'gemiddeld',
    nextReviewAt,
    dueForReview,
    lastPracticedAt: row?.last_practiced_at || null,
    verifiedAt: row?.verified_at || null,
  };
}

export function sanitizeQuestionForClient(question) {
  if (!question) return null;
  return {
    id: question.id,
    topicId: question.topicId,
    lessonId: question.lessonId,
    type: question.type,
    difficulty: question.difficulty,
    diagramId: question.diagramId,
    diagramSvg: renderDrivingDiagram(question.diagramId),
    prompt: question.prompt,
    options: question.options,
    sourceId: question.sourceId,
    articleRef: question.articleRef,
    verifiedAt: question.verifiedAt,
  };
}

function getAllTopicProgress(db, now = new Date()) {
  const rows = db.prepare('SELECT * FROM driving_topic_progress').all();
  const rowMap = new Map(rows.map((r) => [r.topic_id, r]));
  const mistakeRows = db
    .prepare('SELECT topic_id, COUNT(*) AS c FROM driving_mistakes WHERE resolved = 0 GROUP BY topic_id')
    .all();
  const mistakeMap = new Map(mistakeRows.map((r) => [r.topic_id, r.c]));

  return DRIVING_MODULES.map((mod) =>
    formatTopicProgress(rowMap.get(mod.id) || null, mod, mistakeMap.get(mod.id) || 0, now),
  );
}

function computeExamStats(db) {
  const completed = db
    .prepare(`
      SELECT id, exam_type, question_count, duration_seconds, elapsed_seconds, score,
             passed_cbr, passed_strict, topic_breakdown_json, started_at, completed_at
      FROM driving_exams
      WHERE status = 'completed'
      ORDER BY id DESC
      LIMIT 30
    `)
    .all();

  const fullExams = completed.filter((e) => e.question_count >= CBR_EXAM_SPEC.scoredQuestions);
  let consecutiveStrictStreak = 0;
  for (const ex of fullExams) {
    if (ex.passed_strict === 1) consecutiveStrictStreak += 1;
    else break;
  }

  let consecutiveCbrPassStreak = 0;
  for (const ex of fullExams) {
    if (ex.passed_cbr === 1) consecutiveCbrPassStreak += 1;
    else break;
  }

  const bestScore = fullExams.reduce((acc, e) => Math.max(acc, e.score), 0);
  const avgScore =
    fullExams.length > 0
      ? Number((fullExams.reduce((sum, e) => sum + e.score, 0) / fullExams.length).toFixed(1))
      : null;

  return {
    totalCompleted: completed.length,
    fullExamCount: fullExams.length,
    consecutiveStrictStreak,
    strictTarget: CBR_EXAM_SPEC.strictPolarisStreakTarget,
    consecutiveCbrPassStreak,
    bestScore,
    avgScore,
    recentExams: completed.slice(0, 10).map((e) => ({
      id: e.id,
      examType: e.exam_type,
      questionCount: e.question_count,
      durationSeconds: e.duration_seconds,
      elapsedSeconds: e.elapsed_seconds,
      score: e.score,
      passedCbr: Boolean(e.passed_cbr),
      passedStrict: Boolean(e.passed_strict),
      topicBreakdown: parseJson(e.topic_breakdown_json, {}),
      startedAt: e.started_at,
      completedAt: e.completed_at,
    })),
  };
}

export function getDrivingDashboard(db, { now = new Date() } = {}) {
  const topics = getAllTopicProgress(db, now);
  const lessonNoteRows = db.prepare('SELECT lesson_id, completed, notes, updated_at FROM driving_lesson_notes').all();
  const lessonStateMap = new Map(lessonNoteRows.map((r) => [r.lesson_id, r]));

  const completedLessonIds = new Set(lessonNoteRows.filter((r) => r.completed === 1).map((r) => r.lesson_id));
  const currentLesson =
    DRIVING_LESSONS.find((l) => !completedLessonIds.has(l.id)) || DRIVING_LESSONS[DRIVING_LESSONS.length - 1];

  const totalAttempts = topics.reduce((s, t) => s + t.attempts, 0);
  const totalCorrect = topics.reduce((s, t) => s + t.correct, 0);
  const overallAccuracyPct = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const weakTopics = topics.filter((t) => t.masteryLevel === 'extra_oefening' || t.unresolvedMistakes > 0);
  const dueTopics = topics
    .filter((t) => t.dueForReview)
    .sort((a, b) => Date.parse(a.nextReviewAt) - Date.parse(b.nextReviewAt));
  const masteredTopics = topics.filter(
    (t) => t.masteryLevel === 'beheerst' || t.masteryLevel === 'geverifieerd',
  );
  const verifiedTopics = topics.filter((t) => t.masteryLevel === 'geverifieerd');

  const recentMistakes = listDrivingMistakes(db, { unresolvedOnly: false, limit: 8 });
  const unresolvedMistakeTotal = db
    .prepare('SELECT COUNT(*) AS c FROM driving_mistakes WHERE resolved = 0')
    .get().c;

  const examStats = computeExamStats(db);

  // Strict readiness evaluation (Section 8)
  const readinessChecks = [
    {
      id: 'lessons',
      label: `Alle ${DRIVING_LESSONS.length} lessen afgerond`,
      done: completedLessonIds.size >= DRIVING_LESSONS.length,
      detail: `${completedLessonIds.size}/${DRIVING_LESSONS.length}`,
    },
    {
      id: 'mastery',
      label: `Alle ${DRIVING_MODULES.length} onderwerpen minimaal Beheerst`,
      done: masteredTopics.length >= DRIVING_MODULES.length,
      detail: `${masteredTopics.length}/${DRIVING_MODULES.length}`,
    },
    {
      id: 'mistakes',
      label: 'Geen onopgeloste fouten in foutenlogboek',
      done: unresolvedMistakeTotal === 0 && totalAttempts > 0,
      detail: `${unresolvedMistakeTotal} open`,
    },
    {
      id: 'strict_exams',
      label: `${CBR_EXAM_SPEC.strictPolarisStreakTarget} opeenvolgende volledige oefenexamens 50/50 (100%)`,
      done: examStats.consecutiveStrictStreak >= CBR_EXAM_SPEC.strictPolarisStreakTarget,
      detail: `${examStats.consecutiveStrictStreak}/${CBR_EXAM_SPEC.strictPolarisStreakTarget}`,
    },
  ];

  const isStrictReady = readinessChecks.every((c) => c.done);
  const readinessStatus = isStrictReady
    ? 'Klaar volgens strenge POLARIS-norm'
    : masteredTopics.length >= DRIVING_MODULES.length
      ? 'Eindvoorbereiding (oefenexamens)'
      : completedLessonIds.size > 0 || totalAttempts > 0
        ? 'In opleiding'
        : 'Nog niet gestart';

  // Adaptive Next-Step Recommendation
  let recommendation;
  if (weakTopics.length > 0) {
    const wt = weakTopics[0];
    recommendation = {
      action: 'practice_topic',
      topicId: wt.topicId,
      title: `Herstel zwak punt: ${wt.code} ${wt.title}`,
      reason: `${wt.unresolvedMistakes} open fout(en) · ${wt.accuracyPct}% goed. Los de denkfout op met nieuwe situaties.`,
      ctaLabel: 'Oefen onderwerp',
    };
  } else if (dueTopics.length > 0) {
    const dt = dueTopics[0];
    recommendation = {
      action: 'review_topic',
      topicId: dt.topicId,
      title: `Geplande herhaling: ${dt.code} ${dt.title}`,
      reason: 'Gespreide herhaling is aan de beurt zodat de regel duurzaam blijft hangen.',
      ctaLabel: 'Start herhaling',
    };
  } else if (completedLessonIds.size < DRIVING_LESSONS.length) {
    recommendation = {
      action: 'open_lesson',
      lessonId: currentLesson.id,
      topicId: currentLesson.moduleId,
      title: `Volgende les ${currentLesson.code}: ${currentLesson.title}`,
      reason: `Je hebt ${completedLessonIds.size} van de ${DRIVING_LESSONS.length} lessen afgerond. Bouw stap voor stap op vanaf de basis.`,
      ctaLabel: 'Open les',
    };
  } else if (masteredTopics.length < DRIVING_MODULES.length) {
    const nextTopic = topics.find(
      (t) => t.masteryLevel !== 'beheerst' && t.masteryLevel !== 'geverifieerd',
    );
    recommendation = {
      action: 'practice_topic',
      topicId: nextTopic.topicId,
      title: `Rond beheersing af: ${nextTopic.code} ${nextTopic.title}`,
      reason: `Status: ${nextTopic.masteryLabel}. Beantwoord minstens 5 unieke vragen met ≥85% goed.`,
      ctaLabel: 'Train onderwerp',
    };
  } else if (!isStrictReady) {
    recommendation = {
      action: 'start_exam',
      title: `Maak volledig CBR-oefenexamen (${examStats.consecutiveStrictStreak}/${CBR_EXAM_SPEC.strictPolarisStreakTarget} op 50/50)`,
      reason: 'Alle onderwerpen zijn beheerst. Werk nu aan 5 opeenvolgende foutloze 50-vragen examens binnen 30 minuten.',
      ctaLabel: 'Start oefenexamen',
    };
  } else {
    recommendation = {
      action: 'start_exam',
      title: 'Strenge POLARIS-norm behaald — blijf scherp met herhalingsexamens',
      reason: 'Je voldoet aan alle interne criteria. Houd je kennis warm tot aan je echte CBR-examendatum.',
      ctaLabel: 'Nieuw oefenexamen',
    };
  }

  const coursePct = Math.round(
    ((completedLessonIds.size / DRIVING_LESSONS.length) * 0.5 +
      (masteredTopics.length / DRIVING_MODULES.length) * 0.5) *
      100,
  );

  return {
    version: COURSE_VERSION,
    lastVerified: LAST_VERIFIED_DATE,
    examSpec: CBR_EXAM_SPEC,
    progress: {
      coursePct,
      completedLessons: completedLessonIds.size,
      totalLessons: DRIVING_LESSONS.length,
      masteredTopics: masteredTopics.length,
      verifiedTopics: verifiedTopics.length,
      totalTopics: DRIVING_MODULES.length,
      totalQuestionsInBank: DRIVING_QUESTIONS.length,
      totalAttempts,
      totalCorrect,
      overallAccuracyPct,
      unresolvedMistakes: unresolvedMistakeTotal,
    },
    currentLesson: {
      id: currentLesson.id,
      code: currentLesson.code,
      title: currentLesson.title,
      moduleId: currentLesson.moduleId,
      moduleCode: currentLesson.moduleCode,
      completed: completedLessonIds.has(currentLesson.id),
    },
    recommendation,
    topics,
    weakTopics,
    dueTopics,
    recentMistakes,
    examStats,
    readiness: {
      ready: isStrictReady,
      statusLabel: readinessStatus,
      checks: readinessChecks,
      disclaimer: CBR_EXAM_SPEC.disclaimer,
    },
    curriculumSummary: DRIVING_MODULES.map((m) => ({
      id: m.id,
      code: m.code,
      title: m.title,
      summary: m.summary,
      lessons: m.lessons.map((l) => {
        const ls = lessonStateMap.get(l.id);
        return {
          id: l.id,
          code: l.code,
          title: l.title,
          estimatedMinutes: l.estimatedMinutes,
          isManualExtra: Boolean(l.isManualExtra),
          completed: Boolean(ls?.completed),
          hasNotes: Boolean(ls?.notes?.trim()),
          questionCount: getQuestionsByLesson(l.id).length,
        };
      }),
    })),
    sources: Object.values(OFFICIAL_SOURCES),
    changeLog: CHANGE_LOG,
  };
}

export function getLessonDetail(db, lessonId) {
  const lesson = getDrivingLesson(lessonId);
  if (!lesson) throw new Error(`Les niet gevonden: ${lessonId}`);

  const noteRow = db.prepare('SELECT completed, notes, completed_at, updated_at FROM driving_lesson_notes WHERE lesson_id = ?').get(lessonId);
  const questions = getQuestionsByLesson(lessonId).map(sanitizeQuestionForClient);
  const idx = DRIVING_LESSONS.findIndex((l) => l.id === lessonId);

  return {
    ...lesson,
    diagramSvg: renderDrivingDiagram(lesson.diagramId),
    completed: Boolean(noteRow?.completed),
    userNotes: noteRow?.notes || '',
    completedAt: noteRow?.completed_at || null,
    rules: lesson.rules.map((r) => ({
      ...r,
      source: OFFICIAL_SOURCES[r.sourceId] || null,
    })),
    questions,
    prevLessonId: idx > 0 ? DRIVING_LESSONS[idx - 1].id : null,
    nextLessonId: idx < DRIVING_LESSONS.length - 1 ? DRIVING_LESSONS[idx + 1].id : null,
  };
}

export function saveLessonProgress(db, lessonId, { completed, notes, now = new Date() } = {}) {
  const lesson = getDrivingLesson(lessonId);
  if (!lesson) throw new Error(`Les niet gevonden: ${lessonId}`);

  const nowIso = now.toISOString();
  const prev = db.prepare('SELECT * FROM driving_lesson_notes WHERE lesson_id = ?').get(lessonId);
  const nextCompleted = completed === undefined ? Boolean(prev?.completed) : Boolean(completed);
  const nextNotes = notes === undefined ? (prev?.notes || '') : String(notes);
  const completedAt = nextCompleted ? prev?.completed_at || nowIso : null;

  db.prepare(`
    INSERT INTO driving_lesson_notes (lesson_id, completed, notes, completed_at, updated_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(lesson_id) DO UPDATE SET
      completed = excluded.completed,
      notes = excluded.notes,
      completed_at = excluded.completed_at,
      updated_at = excluded.updated_at
  `).run(lessonId, nextCompleted ? 1 : 0, nextNotes, completedAt, nowIso);

  const topicProgress = recomputeTopicProgress(db, lesson.moduleId, { now });

  if (nextCompleted && !prev?.completed) {
    logActivity(db, {
      category: 'driving',
      action: 'complete_lesson',
      summary: `Rijbewijsacademie les ${lesson.code} afgerond: ${lesson.title}`,
      entityType: 'driving_lesson',
      entityId: lessonId,
    });
  }

  return {
    lessonId,
    completed: nextCompleted,
    userNotes: nextNotes,
    topicProgress,
  };
}

export function setTopicConfidence(db, topicId, confidence, { now = new Date() } = {}) {
  if (!getDrivingModule(topicId)) throw new Error(`Onbekend onderwerp: ${topicId}`);
  if (!VALID_CONFIDENCE.has(confidence)) {
    throw new Error(`Ongeldig zekerheidsniveau: ${confidence}`);
  }
  const nowIso = now.toISOString();
  ensureTopicRow(db, topicId, nowIso);
  db.prepare('UPDATE driving_topic_progress SET confidence = ?, updated_at = ? WHERE topic_id = ?').run(
    confidence,
    nowIso,
    topicId,
  );
  return recomputeTopicProgress(db, topicId, { now });
}

/**
 * Selects practice questions prioritizing unseen questions and previously missed questions.
 */
export function getPracticeSet(
  db,
  { topicId = '', lessonId = '', difficulty = '', mode = 'practice', excludeIds = [], limit = 10 } = {},
) {
  const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 50);
  const excluded = new Set(Array.isArray(excludeIds) ? excludeIds : []);

  let pool = DRIVING_QUESTIONS.filter((item) => !excluded.has(item.id));
  if (lessonId) {
    pool = pool.filter((item) => item.lessonId === lessonId);
  } else if (topicId) {
    pool = pool.filter((item) => item.topicId === topicId);
  }
  if (difficulty && ['basis', 'gemiddeld', 'moeilijk'].includes(difficulty)) {
    pool = pool.filter((item) => item.difficulty === difficulty);
  }

  // Score priority: unresolved mistake > never attempted > previously wrong > least recently attempted
  const attemptCounts = new Map();
  for (const r of db.prepare('SELECT question_id, COUNT(*) c, SUM(is_correct) ok FROM driving_question_attempts GROUP BY question_id').all()) {
    attemptCounts.set(r.question_id, { total: r.c, ok: r.ok || 0 });
  }
  const unresolvedSet = new Set(
    db.prepare('SELECT DISTINCT question_id FROM driving_mistakes WHERE resolved = 0').all().map((r) => r.question_id),
  );

  const scored = pool.map((item) => {
    const st = attemptCounts.get(item.id);
    let priority = 0;
    if (mode === 'review' && unresolvedSet.has(item.id)) priority += 100;
    else if (!st) priority += 80; // unseen question prioritized for real comprehension!
    else if (st.ok < st.total) priority += 50;
    else priority += Math.max(0, 20 - st.total * 3);

    // Deterministic slight tie-breaker variety using hash-like jitter
    return { item, score: priority + Math.random() * 8 };
  });

  scored.sort((a, b) => b.score - a.score);
  return {
    mode,
    totalMatching: pool.length,
    questions: scored.slice(0, safeLimit).map((s) => sanitizeQuestionForClient(s.item)),
  };
}

/**
 * Evaluates a single practice/lesson/review answer, updates mastery, logs mistakes,
 * and suggests a brand-new follow-up question on the same topic if answered incorrectly.
 */
export function submitPracticeAnswer(
  db,
  { questionId, selectedIndex, mode = 'practice', now = new Date() },
) {
  const question = getDrivingQuestion(questionId);
  if (!question) throw new Error(`Vraag niet gevonden: ${questionId}`);
  const idx = Number(selectedIndex);
  if (!Number.isInteger(idx) || idx < 0 || idx >= question.options.length) {
    throw new Error('Ongeldige antwoordkeuze.');
  }
  const safeMode = VALID_MODES.has(mode) ? mode : 'practice';
  const isCorrect = idx === question.correctIndex;
  const nowIso = now.toISOString();
  const probableCause = isCorrect
    ? ''
    : question.mistakeHints?.[idx] || 'Regel of uitzondering nog niet scherp genoeg toegepast.';

  db.exec('BEGIN');
  try {
    const row = ensureTopicRow(db, question.topicId, nowIso);
    const uniqueCorrect = new Set(parseJson(row.unique_correct_ids_json, []));
    const prevWasDue = Boolean(row.next_review_at && Date.parse(row.next_review_at) <= now.getTime());

    if (isCorrect) uniqueCorrect.add(question.id);

    const nextAttempts = row.attempts + 1;
    const nextCorrect = row.correct + (isCorrect ? 1 : 0);
    const isHard = question.difficulty === 'moeilijk';
    const nextHardAttempts = row.hard_attempts + (isHard ? 1 : 0);
    const nextHardCorrect = row.hard_correct + (isHard && isCorrect ? 1 : 0);
    const nextReviewStreak = isCorrect
      ? row.review_streak + (prevWasDue || safeMode === 'review' ? 1 : 0)
      : 0;

    db.prepare(`
      UPDATE driving_topic_progress SET
        attempts = ?,
        correct = ?,
        unique_correct_ids_json = ?,
        hard_attempts = ?,
        hard_correct = ?,
        review_streak = ?,
        last_practiced_at = ?,
        updated_at = ?
      WHERE topic_id = ?
    `).run(
      nextAttempts,
      nextCorrect,
      JSON.stringify([...uniqueCorrect]),
      nextHardAttempts,
      nextHardCorrect,
      nextReviewStreak,
      nowIso,
      nowIso,
      question.topicId,
    );

    db.prepare(`
      INSERT INTO driving_question_attempts (
        question_id, topic_id, mode, selected_index, is_correct, mistake_cause, answered_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(question.id, question.topicId, safeMode, idx, isCorrect ? 1 : 0, probableCause, nowIso);

    if (!isCorrect) {
      db.prepare(`
        INSERT INTO driving_mistakes (
          question_id, topic_id, selected_index, correct_index, probable_cause, created_at
        ) VALUES (?, ?, ?, ?, ?, ?)
      `).run(question.id, question.topicId, idx, question.correctIndex, probableCause, nowIso);
    } else {
      // Resolving a mistake requires getting a DIFFERENT question on the same topic right (proves rule transfer!)
      const openDifferent = db
        .prepare(`
          SELECT id FROM driving_mistakes
          WHERE topic_id = ? AND resolved = 0 AND question_id != ?
          ORDER BY id ASC LIMIT 1
        `)
        .get(question.topicId, question.id);
      if (openDifferent) {
        db.prepare('UPDATE driving_mistakes SET resolved = 1, resolved_at = ? WHERE id = ?').run(
          nowIso,
          openDifferent.id,
        );
      }
    }

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  const topicProgress = recomputeTopicProgress(db, question.topicId, { now, lastWasCorrect: isCorrect });

  // When wrong, immediately supply a NEW question on the same topic (different situation!)
  let followUpQuestion = null;
  if (!isCorrect) {
    const candidates = getQuestionsByTopic(question.topicId).filter((q) => q.id !== question.id);
    if (candidates.length > 0) {
      const sameDiff = candidates.filter((q) => q.difficulty === question.difficulty);
      const pickPool = sameDiff.length > 0 ? sameDiff : candidates;
      followUpQuestion = sanitizeQuestionForClient(pickPool[Math.floor(Math.random() * pickPool.length)]);
    }
  }

  return {
    questionId: question.id,
    topicId: question.topicId,
    isCorrect,
    selectedIndex: idx,
    correctIndex: question.correctIndex,
    correctOption: question.options[question.correctIndex],
    explanation: question.explanation,
    probableCause,
    source: OFFICIAL_SOURCES[question.sourceId] || null,
    articleRef: question.articleRef,
    verifiedAt: question.verifiedAt,
    topicProgress,
    followUpQuestion,
  };
}

export function listDrivingMistakes(db, { topicId = '', unresolvedOnly = false, limit = 50 } = {}) {
  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 200);
  const clauses = [];
  const params = [];
  if (topicId) {
    clauses.push('topic_id = ?');
    params.push(topicId);
  }
  if (unresolvedOnly) {
    clauses.push('resolved = 0');
  }
  const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  params.push(safeLimit);

  const rows = db
    .prepare(`SELECT * FROM driving_mistakes ${where} ORDER BY resolved ASC, id DESC LIMIT ?`)
    .all(...params);

  return rows.map((r) => {
    const q = getDrivingQuestion(r.question_id);
    const mod = getDrivingModule(r.topic_id);
    return {
      id: r.id,
      questionId: r.question_id,
      topicId: r.topic_id,
      topicCode: mod?.code || r.topic_id,
      topicTitle: mod?.title || r.topic_id,
      prompt: q?.prompt || r.question_id,
      selectedOption: q?.options?.[r.selected_index] ?? String(r.selected_index),
      correctOption: q?.options?.[r.correct_index] ?? String(r.correct_index),
      explanation: q?.explanation || '',
      articleRef: q?.articleRef || '',
      probableCause: r.probable_cause,
      resolved: Boolean(r.resolved),
      resolvedAt: r.resolved_at || null,
      createdAt: r.created_at,
    };
  });
}

/**
 * Starts a balanced 50-question timed CBR mock exam (30 minutes, 5 questions per module),
 * prioritizing questions not seen in recent exams. Answers remain strictly hidden until submission.
 */
export function startMockExam(
  db,
  { questionCount = CBR_EXAM_SPEC.scoredQuestions, durationSeconds = CBR_EXAM_SPEC.standardDurationSeconds, now = new Date() } = {},
) {
  const targetCount = Math.min(Math.max(Number(questionCount) || 50, 10), DRIVING_QUESTIONS.length);
  const safeDuration = Math.max(Number(durationSeconds) || 1800, 60);

  // Check recently used exam questions to maximize fresh questions
  const recentExams = db
    .prepare('SELECT questions_json FROM driving_exams ORDER BY id DESC LIMIT 2')
    .all();
  const recentlyUsed = new Set();
  for (const ex of recentExams) {
    for (const qid of parseJson(ex.questions_json, [])) recentlyUsed.add(qid);
  }

  const perModule = Math.floor(targetCount / DRIVING_MODULES.length);
  const selectedIds = [];
  const selectedSet = new Set();

  for (const mod of DRIVING_MODULES) {
    const modQs = getQuestionsByTopic(mod.id);
    const fresh = modQs.filter((q) => !recentlyUsed.has(q.id)).sort(() => Math.random() - 0.5);
    const older = modQs.filter((q) => recentlyUsed.has(q.id)).sort(() => Math.random() - 0.5);
    const ordered = [...fresh, ...older];
    for (const item of ordered.slice(0, perModule)) {
      selectedIds.push(item.id);
      selectedSet.add(item.id);
    }
  }

  // Top up any remainder cleanly if targetCount isn't a multiple of 10
  if (selectedIds.length < targetCount) {
    const remaining = DRIVING_QUESTIONS.filter((q) => !selectedSet.has(q.id)).sort(() => Math.random() - 0.5);
    for (const item of remaining.slice(0, targetCount - selectedIds.length)) {
      selectedIds.push(item.id);
      selectedSet.add(item.id);
    }
  }

  // Shuffle full exam so topics and question types appear mixed just like the real CBR exam
  selectedIds.sort(() => Math.random() - 0.5);

  const nowIso = now.toISOString();
  const info = db
    .prepare(`
      INSERT INTO driving_exams (
        exam_type, question_count, duration_seconds, questions_json, status, started_at
      ) VALUES ('cbr_mock', ?, ?, ?, 'in_progress', ?)
    `)
    .run(selectedIds.length, safeDuration, JSON.stringify(selectedIds), nowIso);

  const examId = Number(info.lastInsertRowid);
  return {
    id: examId,
    status: 'in_progress',
    questionCount: selectedIds.length,
    durationSeconds: safeDuration,
    startedAt: nowIso,
    questions: selectedIds.map((id) => sanitizeQuestionForClient(getDrivingQuestion(id))),
  };
}

/**
 * Grades a completed CBR mock exam, updates per-topic mastery and mistake log,
 * and returns complete post-exam explanations and per-topic breakdown.
 */
export function submitMockExam(db, examId, { answers = {}, elapsedSeconds = 0, now = new Date() } = {}) {
  const row = db.prepare('SELECT * FROM driving_exams WHERE id = ?').get(Number(examId));
  if (!row) throw new Error(`Oefenexamen niet gevonden: ${examId}`);
  if (row.status === 'completed') {
    return getMockExamDetail(db, examId);
  }

  const questionIds = parseJson(row.questions_json, []);
  const nowIso = now.toISOString();
  const topicBreakdown = {};
  const reviewItems = [];
  let score = 0;

  db.exec('BEGIN');
  try {
    for (const qid of questionIds) {
      const q = getDrivingQuestion(qid);
      if (!q) continue;
      if (!topicBreakdown[q.topicId]) {
        const mod = getDrivingModule(q.topicId);
        topicBreakdown[q.topicId] = {
          topicId: q.topicId,
          code: mod?.code || q.topicId,
          title: mod?.title || q.topicId,
          correct: 0,
          total: 0,
        };
      }
      topicBreakdown[q.topicId].total += 1;

      const rawSel = answers[qid];
      const selectedIndex =
        rawSel !== undefined && rawSel !== null && Number.isInteger(Number(rawSel))
          ? Number(rawSel)
          : -1;
      const isCorrect = selectedIndex === q.correctIndex;
      if (isCorrect) {
        score += 1;
        topicBreakdown[q.topicId].correct += 1;
      }

      const probableCause = isCorrect
        ? ''
        : selectedIndex === -1
          ? 'Vraag niet beantwoord binnen de tijdslimiet.'
          : q.mistakeHints?.[selectedIndex] || 'Fout antwoord tijdens tijdsdruk op oefenexamen.';

      const tp = ensureTopicRow(db, q.topicId, nowIso);
      const uniqueCorrect = new Set(parseJson(tp.unique_correct_ids_json, []));
      if (isCorrect) uniqueCorrect.add(q.id);
      const isHard = q.difficulty === 'moeilijk';

      db.prepare(`
        UPDATE driving_topic_progress SET
          attempts = attempts + 1,
          correct = correct + ?,
          unique_correct_ids_json = ?,
          hard_attempts = hard_attempts + ?,
          hard_correct = hard_correct + ?,
          review_streak = CASE WHEN ? = 1 THEN review_streak + 1 ELSE 0 END,
          last_practiced_at = ?,
          updated_at = ?
        WHERE topic_id = ?
      `).run(
        isCorrect ? 1 : 0,
        JSON.stringify([...uniqueCorrect]),
        isHard ? 1 : 0,
        isHard && isCorrect ? 1 : 0,
        isCorrect ? 1 : 0,
        nowIso,
        nowIso,
        q.topicId,
      );

      db.prepare(`
        INSERT INTO driving_question_attempts (
          question_id, topic_id, mode, exam_id, selected_index, is_correct, mistake_cause, answered_at
        ) VALUES (?, ?, 'exam', ?, ?, ?, ?, ?)
      `).run(q.id, q.topicId, row.id, selectedIndex, isCorrect ? 1 : 0, probableCause, nowIso);

      if (!isCorrect) {
        db.prepare(`
          INSERT INTO driving_mistakes (
            question_id, topic_id, selected_index, correct_index, probable_cause, created_at
          ) VALUES (?, ?, ?, ?, ?, ?)
        `).run(q.id, q.topicId, selectedIndex, q.correctIndex, probableCause, nowIso);
      }

      reviewItems.push({
        questionId: q.id,
        topicId: q.topicId,
        difficulty: q.difficulty,
        prompt: q.prompt,
        options: q.options,
        selectedIndex,
        correctIndex: q.correctIndex,
        isCorrect,
        probableCause,
        explanation: q.explanation,
        articleRef: q.articleRef,
      });
    }

    for (const tb of Object.values(topicBreakdown)) {
      tb.pct = tb.total > 0 ? Math.round((tb.correct / tb.total) * 100) : 0;
    }

    const scaledCbrPass = Math.ceil((CBR_EXAM_SPEC.cbrPassScore / CBR_EXAM_SPEC.scoredQuestions) * questionIds.length);
    const passedCbr = score >= scaledCbrPass;
    const passedStrict = score === questionIds.length && questionIds.length >= CBR_EXAM_SPEC.scoredQuestions;

    db.prepare(`
      UPDATE driving_exams SET
        elapsed_seconds = ?,
        score = ?,
        passed_cbr = ?,
        passed_strict = ?,
        topic_breakdown_json = ?,
        answers_json = ?,
        status = 'completed',
        completed_at = ?
      WHERE id = ?
    `).run(
      Math.max(0, Math.round(Number(elapsedSeconds) || 0)),
      score,
      passedCbr ? 1 : 0,
      passedStrict ? 1 : 0,
      JSON.stringify(topicBreakdown),
      JSON.stringify(answers),
      nowIso,
      row.id,
    );

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  for (const tid of Object.keys(topicBreakdown)) {
    const tb = topicBreakdown[tid];
    recomputeTopicProgress(db, tid, { now, lastWasCorrect: tb.correct === tb.total });
  }

  logActivity(db, {
    category: 'driving',
    action: 'complete_exam',
    summary: `CBR-oefenexamen #${row.id}: ${score}/${questionIds.length} (${score === questionIds.length ? '100% STRICT PASS' : score >= 44 ? 'CBR-norm gehaald' : 'Gezakt'}).`,
    entityType: 'driving_exam',
    entityId: String(row.id),
  });

  return getMockExamDetail(db, row.id);
}

export function getMockExamDetail(db, examId) {
  const row = db.prepare('SELECT * FROM driving_exams WHERE id = ?').get(Number(examId));
  if (!row) throw new Error(`Oefenexamen niet gevonden: ${examId}`);

  const questionIds = parseJson(row.questions_json, []);
  const answers = parseJson(row.answers_json, {});

  if (row.status !== 'completed') {
    return {
      id: row.id,
      status: row.status,
      questionCount: row.question_count,
      durationSeconds: row.duration_seconds,
      startedAt: row.started_at,
      questions: questionIds.map((id) => sanitizeQuestionForClient(getDrivingQuestion(id))),
    };
  }

  const reviewItems = questionIds.map((qid) => {
    const q = getDrivingQuestion(qid);
    const rawSel = answers[qid];
    const selectedIndex =
      rawSel !== undefined && rawSel !== null && Number.isInteger(Number(rawSel))
        ? Number(rawSel)
        : -1;
    const isCorrect = q ? selectedIndex === q.correctIndex : false;
    return {
      questionId: qid,
      topicId: q?.topicId || '',
      difficulty: q?.difficulty || 'basis',
      diagramSvg: renderDrivingDiagram(q?.diagramId),
      prompt: q?.prompt || qid,
      options: q?.options || [],
      selectedIndex,
      correctIndex: q?.correctIndex ?? 0,
      isCorrect,
      explanation: q?.explanation || '',
      probableCause: isCorrect
        ? ''
        : selectedIndex === -1
          ? 'Niet beantwoord binnen de tijd.'
          : q?.mistakeHints?.[selectedIndex] || '',
      articleRef: q?.articleRef || '',
    };
  });

  return {
    id: row.id,
    status: row.status,
    questionCount: row.question_count,
    durationSeconds: row.duration_seconds,
    elapsedSeconds: row.elapsed_seconds,
    score: row.score,
    passedCbr: Boolean(row.passed_cbr),
    passedStrict: Boolean(row.passed_strict),
    topicBreakdown: parseJson(row.topic_breakdown_json, {}),
    startedAt: row.started_at,
    completedAt: row.completed_at,
    reviewItems,
    examStats: computeExamStats(db),
  };
}

/**
 * Searches lessons (titles, intros, glossary, rules, pitfalls) and questions cleanly.
 */
export function searchDrivingContent(query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) {
    return { query: '', lessons: [], questions: [] };
  }
  const terms = q.split(/\s+/).filter(Boolean);
  const matchesAll = (text) => {
    const hay = String(text || '').toLowerCase();
    return terms.every((t) => hay.includes(t));
  };

  const lessons = DRIVING_LESSONS.filter((l) => {
    const blob = [
      l.code,
      l.title,
      l.moduleTitle,
      l.intro,
      ...l.glossary.map((g) => `${g.term} ${g.def}`),
      ...l.rules.map((r) => `${r.title} ${r.rule} ${r.exceptions} ${r.articleRef}`),
      ...l.pitfalls,
    ].join(' ');
    return matchesAll(blob);
  }).map((l) => ({
    id: l.id,
    code: l.code,
    title: l.title,
    moduleId: l.moduleId,
    moduleCode: l.moduleCode,
    moduleTitle: l.moduleTitle,
    isManualExtra: Boolean(l.isManualExtra),
  }));

  const questions = DRIVING_QUESTIONS.filter((item) => {
    const blob = `${item.prompt} ${item.options.join(' ')} ${item.explanation} ${item.articleRef} ${item.type}`;
    return matchesAll(blob);
  })
    .slice(0, 20)
    .map(sanitizeQuestionForClient);

  return { query: q, lessons, questions };
}
