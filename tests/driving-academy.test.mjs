import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { openDatabase } from '../src/core/db.mjs';
import {
  DRIVING_LESSONS,
  DRIVING_MODULES,
  getDrivingLesson,
  getDrivingModule,
} from '../src/core/driving/curriculum.mjs';
import {
  DRIVING_QUESTIONS,
  getDrivingQuestion,
  getQuestionsByTopic,
} from '../src/core/driving/questions.mjs';
import {
  CBR_EXAM_SPEC,
  LAST_VERIFIED_DATE,
  OFFICIAL_SOURCES,
} from '../src/core/driving/sources.mjs';
import { renderDrivingDiagram } from '../src/core/driving/svg-diagrams.mjs';
import {
  getDrivingDashboard,
  getLessonDetail,
  getMockExamDetail,
  getPracticeSet,
  listDrivingMistakes,
  saveLessonProgress,
  searchDrivingContent,
  setTopicConfidence,
  startMockExam,
  submitMockExam,
  submitPracticeAnswer,
} from '../src/core/services/driving.mjs';
import { renderDrivingWorkspace } from '../src/ui-shared/workspaces/driving.mjs';
import { createPolarisWebServer } from '../src/web/server.mjs';

const VALID_RULE_TYPES = new Set([
  'wettelijke_verplichting',
  'exameneis',
  'veiligheidsadvies',
  'ezelsbruggetje',
]);

function openTempDb() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-test-driving-db-'));
  const db = openDatabase(dir);
  return {
    db,
    cleanup() {
      db.close();
      fs.rmSync(dir, { recursive: true, force: true });
    },
  };
}

test('driving curriculum, source registry, SVG diagrams, and 120-question bank pass strict integrity checks', () => {
  // Official CBR April 2025 reform parameters
  assert.equal(CBR_EXAM_SPEC.scoredQuestions, 50);
  assert.equal(CBR_EXAM_SPEC.standardDurationMinutes, 30);
  assert.equal(CBR_EXAM_SPEC.extendedDurationMinutes, 45);
  assert.equal(CBR_EXAM_SPEC.cbrPassScore, 44);
  assert.equal(CBR_EXAM_SPEC.strictPolarisStreakTarget, 5);
  assert.ok(CBR_EXAM_SPEC.disclaimer.toLowerCase().includes('garantie'));

  // 10 modules, 20 lessons, 120 questions
  assert.equal(DRIVING_MODULES.length, 10);
  assert.equal(DRIVING_LESSONS.length, 20);
  assert.equal(DRIVING_QUESTIONS.length, 120);

  const lessonIds = new Set();
  for (const mod of DRIVING_MODULES) {
    assert.ok(mod.id && mod.code && mod.title);
    assert.equal(mod.lessons.length, 2, `Module ${mod.id} should have 2 lessons`);
    const modQs = getQuestionsByTopic(mod.id);
    assert.equal(modQs.length, 12, `Module ${mod.id} should have 12 questions`);
    const basis = modQs.filter((q) => q.difficulty === 'basis').length;
    const gem = modQs.filter((q) => q.difficulty === 'gemiddeld').length;
    const moei = modQs.filter((q) => q.difficulty === 'moeilijk').length;
    assert.equal(basis, 4, `${mod.id} basis count`);
    assert.equal(gem, 4, `${mod.id} gemiddeld count`);
    assert.equal(moei, 4, `${mod.id} moeilijk count`);

    for (const lesson of mod.lessons) {
      assert.ok(!lessonIds.has(lesson.id), `Duplicate lesson id ${lesson.id}`);
      lessonIds.add(lesson.id);
      assert.ok(lesson.glossary.length >= 2, `Lesson ${lesson.id} needs glossary`);
      assert.ok(lesson.rules.length >= 1, `Lesson ${lesson.id} needs rules`);
      assert.ok(lesson.examples.length >= 2, `Lesson ${lesson.id} needs examples`);
      assert.ok(lesson.pitfalls.length >= 2, `Lesson ${lesson.id} needs pitfalls`);
      assert.ok(lesson.comparisons.length >= 1, `Lesson ${lesson.id} needs comparisons`);

      if (lesson.diagramId) {
        const svg = renderDrivingDiagram(lesson.diagramId);
        assert.ok(svg.includes('<svg'), `Lesson ${lesson.id} diagram ${lesson.diagramId} failed to render`);
      }

      for (const r of lesson.rules) {
        assert.ok(VALID_RULE_TYPES.has(r.type), `Invalid rule type ${r.type} in ${lesson.id}`);
        assert.ok(OFFICIAL_SOURCES[r.sourceId], `Unknown sourceId ${r.sourceId} in ${lesson.id}`);
        assert.equal(r.verifiedAt, LAST_VERIFIED_DATE);
      }
    }
  }

  // Manual transmission lesson is clearly distinguished
  const manualLesson = getDrivingLesson('l10_1_schakelauto_milieu');
  assert.ok(manualLesson && manualLesson.isManualExtra === true);

  // Every question validates cleanly
  const questionIds = new Set();
  for (const q of DRIVING_QUESTIONS) {
    assert.ok(!questionIds.has(q.id), `Duplicate question id ${q.id}`);
    questionIds.add(q.id);
    assert.ok(getDrivingModule(q.topicId), `Invalid topicId ${q.topicId} on ${q.id}`);
    assert.ok(getDrivingLesson(q.lessonId), `Invalid lessonId ${q.lessonId} on ${q.id}`);
    assert.ok(Array.isArray(q.options) && q.options.length >= 2, `Options missing on ${q.id}`);
    assert.ok(
      Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < q.options.length,
      `Invalid correctIndex on ${q.id}`,
    );
    assert.ok(q.explanation && q.explanation.length > 20, `Short/missing explanation on ${q.id}`);
    assert.ok(OFFICIAL_SOURCES[q.sourceId], `Unknown sourceId ${q.sourceId} on ${q.id}`);
    assert.ok(q.articleRef && q.verifiedAt === LAST_VERIFIED_DATE);
    if (q.diagramId) {
      const svg = renderDrivingDiagram(q.diagramId);
      assert.ok(svg.includes('<svg'), `Question ${q.id} diagram ${q.diagramId} failed to render`);
    }
  }
});

test('adaptive mastery requires real transfer, logs & resolves mistakes via different questions, and never marks mastered from lessons alone', () => {
  const { db, cleanup } = openTempDb();
  try {
    const initial = getDrivingDashboard(db);
    assert.equal(initial.progress.completedLessons, 0);
    assert.equal(initial.progress.masteredTopics, 0);
    assert.equal(initial.recommendation.action, 'open_lesson');
    assert.equal(initial.recommendation.lessonId, 'l1_1_examen_basis');

    // Completing both lessons in M01 moves it to aan_het_leren, NOT beheerst!
    saveLessonProgress(db, 'l1_1_examen_basis', { completed: true, notes: 'Mijn notitie' });
    const afterL2 = saveLessonProgress(db, 'l1_2_hierarchie', { completed: true });
    assert.equal(afterL2.topicProgress.masteryLevel, 'aan_het_leren');
    assert.equal(afterL2.topicProgress.lessonsCompleted, 2);

    const m01Qs = getQuestionsByTopic('m1_basis');
    const q0 = m01Qs[0];
    const wrongIdx = (q0.correctIndex + 1) % q0.options.length;

    // Wrong answer logs mistake, provides follow-up question on same topic, sets extra_oefening
    const wrongRes = submitPracticeAnswer(db, { questionId: q0.id, selectedIndex: wrongIdx, mode: 'practice' });
    assert.equal(wrongRes.isCorrect, false);
    assert.ok(wrongRes.probableCause.length > 5);
    assert.ok(wrongRes.followUpQuestion && wrongRes.followUpQuestion.id !== q0.id);
    assert.equal(wrongRes.followUpQuestion.topicId, q0.topicId);
    assert.equal(wrongRes.topicProgress.masteryLevel, 'extra_oefening');
    assert.equal(wrongRes.topicProgress.unresolvedMistakes, 1);

    // Repeating the SAME question right must NOT resolve the mistake
    const sameRight = submitPracticeAnswer(db, { questionId: q0.id, selectedIndex: q0.correctIndex, mode: 'practice' });
    assert.equal(sameRight.isCorrect, true);
    assert.equal(listDrivingMistakes(db, { topicId: q0.topicId, unresolvedOnly: true }).length, 1);

    // Getting a DIFFERENT question on the same topic right resolves the mistake!
    const q1 = m01Qs[1];
    const transferRes = submitPracticeAnswer(db, { questionId: q1.id, selectedIndex: q1.correctIndex, mode: 'review' });
    assert.equal(transferRes.isCorrect, true);
    assert.equal(listDrivingMistakes(db, { topicId: q0.topicId, unresolvedOnly: true }).length, 0);

    // Answer the remaining 10 questions in M01 correctly (including all 4 hard questions)
    for (let i = 2; i < m01Qs.length; i += 1) {
      submitPracticeAnswer(db, {
        questionId: m01Qs[i].id,
        selectedIndex: m01Qs[i].correctIndex,
        mode: i >= 10 ? 'review' : 'practice',
      });
    }

    // With all lessons done, >=85% accuracy, >=6 unique correct, 0 open mistakes, hard questions right & review streak >= 2 -> geverifieerd
    const afterAll = getDrivingDashboard(db).topics.find((t) => t.topicId === 'm1_basis');
    assert.equal(afterAll.masteryLevel, 'geverifieerd');

    // Marking self-reported confidence as 'onzeker' downgrades from geverifieerd
    const confRes = setTopicConfidence(db, 'm1_basis', 'onzeker');
    assert.notEqual(confRes.masteryLevel, 'geverifieerd');

    // Search works on rules, terms, and questions
    const searchMist = searchDrivingContent('mistlicht');
    assert.ok(searchMist.lessons.length >= 1);
    assert.ok(searchMist.questions.length >= 1);
  } finally {
    cleanup();
  }
});

test('50-question timed mock exam balances all 10 modules, hides answers until submit, and enforces strict 5x 50/50 streak', () => {
  const { db, cleanup } = openTempDb();
  try {
    // Start 50-question exam
    const exam = startMockExam(db, { questionCount: 50, durationSeconds: 1800 });
    assert.equal(exam.questionCount, 50);
    assert.equal(exam.durationSeconds, 1800);
    assert.equal(exam.questions.length, 50);

    // Answers & explanations must be stripped before submit!
    for (const q of exam.questions) {
      assert.equal(q.correctIndex, undefined);
      assert.equal(q.explanation, undefined);
    }

    // Balanced across all 10 modules (5 questions per module)
    const countsByTopic = {};
    for (const q of exam.questions) {
      countsByTopic[q.topicId] = (countsByTopic[q.topicId] || 0) + 1;
    }
    assert.equal(Object.keys(countsByTopic).length, 10);
    for (const mod of DRIVING_MODULES) {
      assert.equal(countsByTopic[mod.id], 5, `Expected 5 questions from ${mod.id}`);
    }

    // Submit 49/50 (passes CBR >= 44, fails strict 50/50)
    const answers49 = {};
    exam.questions.forEach((q, idx) => {
      const full = getDrivingQuestion(q.id);
      answers49[q.id] = idx === 0 ? (full.correctIndex + 1) % full.options.length : full.correctIndex;
    });
    const graded49 = submitMockExam(db, exam.id, { answers: answers49, elapsedSeconds: 920 });
    assert.equal(graded49.score, 49);
    assert.equal(graded49.passedCbr, true);
    assert.equal(graded49.passedStrict, false);
    assert.equal(graded49.reviewItems.length, 50);
    assert.equal(listDrivingMistakes(db, { unresolvedOnly: true }).length, 1);

    // Submitting 5 consecutive 50/50 exams achieves consecutiveStrictStreak = 5
    for (let run = 0; run < 5; run += 1) {
      const ex = startMockExam(db, { questionCount: 50, durationSeconds: 1800 });
      const perfect = {};
      for (const q of ex.questions) {
        perfect[q.id] = getDrivingQuestion(q.id).correctIndex;
      }
      const res = submitMockExam(db, ex.id, { answers: perfect, elapsedSeconds: 800 });
      assert.equal(res.score, 50);
      assert.equal(res.passedStrict, true);
    }

    const dashAfter5 = getDrivingDashboard(db);
    assert.equal(dashAfter5.examStats.consecutiveStrictStreak, 5);
    // Still NOT strictly ready because lessons aren't completed and 1 unresolved mistake remains!
    assert.equal(dashAfter5.readiness.ready, false);

    // Stored exam detail is retrievable
    const detail = getMockExamDetail(db, graded49.id);
    assert.equal(detail.score, 49);
    assert.equal(detail.reviewItems.length, 50);
  } finally {
    cleanup();
  }
});

test('web server /api/driving/* routes enforce authentication and support full study & exam lifecycle', async () => {
  const serverDir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-test-driving-'));
  const web = createPolarisWebServer({
    dataDir: serverDir,
    host: '127.0.0.1',
    port: 0,
  });

  try {
    const { port } = await web.start();
    const base = `http://127.0.0.1:${port}`;
    const headers = {
      Authorization: `Bearer ${web.tokenInfo.token}`,
      'Content-Type': 'application/json',
    };

    // Unauthenticated rejected
    const unauth = await fetch(`${base}/api/driving/dashboard`);
    assert.equal(unauth.status, 401);

    // Dashboard
    const dRes = await fetch(`${base}/api/driving/dashboard`, { headers });
    assert.equal(dRes.status, 200);
    const dash = await dRes.json();
    assert.equal(dash.progress.totalLessons, 20);
    assert.equal(dash.progress.totalQuestionsInBank, 120);

    // Lesson detail + save notes & complete
    const lRes = await fetch(`${base}/api/driving/lessons/l1_1_examen_basis`, { headers });
    assert.equal(lRes.status, 200);
    const lData = await lRes.json();
    assert.equal(lData.lesson.code, '1.1');

    const saveRes = await fetch(`${base}/api/driving/lessons/l1_1_examen_basis`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ completed: true, notes: 'Bestuurder vs voetganger!' }),
    });
    assert.equal(saveRes.status, 200);

    // Practice set & submit answer
    const pRes = await fetch(`${base}/api/driving/practice?topicId=m1_basis&limit=5`, { headers });
    assert.equal(pRes.status, 200);
    const pData = await pRes.json();
    assert.equal(pData.questions.length, 5);
    assert.equal(pData.questions[0].correctIndex, undefined);

    const aRes = await fetch(`${base}/api/driving/answer`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        questionId: pData.questions[0].id,
        selectedIndex: getDrivingQuestion(pData.questions[0].id).correctIndex,
        mode: 'practice',
      }),
    });
    assert.equal(aRes.status, 200);
    const aData = await aRes.json();
    assert.equal(aData.isCorrect, true);

    // Search
    const sRes = await fetch(`${base}/api/driving/search?query=haaientanden`, { headers });
    assert.equal(sRes.status, 200);
    const sData = await sRes.json();
    assert.ok(sData.lessons.length + sData.questions.length >= 1);

    // Start & submit mock exam
    const exStart = await fetch(`${base}/api/driving/exam/start`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ questionCount: 50, durationSeconds: 1800 }),
    });
    assert.equal(exStart.status, 200);
    const { exam } = await exStart.json();
    assert.equal(exam.questions.length, 50);

    const answers = {};
    for (const q of exam.questions) {
      answers[q.id] = getDrivingQuestion(q.id).correctIndex;
    }
    const exSub = await fetch(`${base}/api/driving/exam/${exam.id}/submit`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ answers, elapsedSeconds: 600 }),
    });
    assert.equal(exSub.status, 200);
    const exGraded = await exSub.json();
    assert.equal(exGraded.exam.score, 50);
    assert.equal(exGraded.exam.passedStrict, true);
  } finally {
    await web.close();
    fs.rmSync(serverDir, { recursive: true, force: true });
  }
});

test('renderDrivingWorkspace renders all 6 subtabs cleanly and escapes XSS in user notes', () => {
  const { db, cleanup } = openTempDb();
  try {
    saveLessonProgress(db, 'l1_1_examen_basis', {
      completed: true,
      notes: '<script>alert("xss")</script> veilige notitie',
    });
    const dashboard = getDrivingDashboard(db);
    const lesson = getLessonDetail(db, 'l1_1_examen_basis');
    const practice = getPracticeSet(db, { topicId: 'm1_basis', limit: 3 });
    const exam = startMockExam(db, { questionCount: 50, durationSeconds: 1800 });

    const baseState = {
      drivingDashboard: dashboard,
      drivingLesson: lesson,
      drivingSearchQuery: '',
      drivingSearchResults: null,
      drivingPracticeTopic: 'm1_basis',
      drivingPracticeDiff: '',
      drivingPracticeQuestions: practice.questions,
      drivingPracticeIndex: 0,
      drivingLastFeedback: null,
      drivingMistakes: [],
      drivingMistakeTopic: '',
      drivingMistakeOpenOnly: false,
      drivingActiveExam: null,
      drivingExamIndex: 0,
      drivingExamAnswers: {},
      drivingExamElapsedSec: 0,
      drivingExamReview: null,
    };

    for (const sub of ['overzicht', 'cursus', 'oefenen', 'fouten', 'voortgang', 'eind']) {
      const html = renderDrivingWorkspace({ state: { ...baseState, drivingSubTab: sub } });
      assert.ok(html.includes('RIJBEWIJSACADEMIE'), `Subtab ${sub} missing header`);
      assert.ok(!html.includes('<script>alert("xss")</script>'), `XSS not escaped on subtab ${sub}`);
    }

    // Active timed exam view renders timer & 50 question cells
    const activeExamHtml = renderDrivingWorkspace({
      state: { ...baseState, drivingSubTab: 'eind', drivingActiveExam: exam },
    });
    assert.ok(activeExamHtml.includes('driving-exam-timer'));
    assert.ok(activeExamHtml.includes('VRAAG 1 VAN 50'));
  } finally {
    cleanup();
  }
});
