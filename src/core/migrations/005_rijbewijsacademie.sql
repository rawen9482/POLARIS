-- Additive migration 005: POLARIS // RIJBEWIJSACADEMIE (Dutch CBR Category B Theory)
-- Strictly non-destructive: adds dedicated driving academy tables without touching existing tables.

CREATE TABLE IF NOT EXISTS driving_topic_progress (
  topic_id TEXT PRIMARY KEY,
  mastery_level TEXT NOT NULL DEFAULT 'niet_begonnen'
    CHECK (mastery_level IN ('niet_begonnen', 'aan_het_leren', 'extra_oefening', 'bijna_beheerst', 'beheerst', 'geverifieerd')),
  lessons_completed_json TEXT NOT NULL DEFAULT '[]',
  attempts INTEGER NOT NULL DEFAULT 0,
  correct INTEGER NOT NULL DEFAULT 0,
  unique_correct_ids_json TEXT NOT NULL DEFAULT '[]',
  hard_attempts INTEGER NOT NULL DEFAULT 0,
  hard_correct INTEGER NOT NULL DEFAULT 0,
  review_streak INTEGER NOT NULL DEFAULT 0,
  confidence TEXT NOT NULL DEFAULT 'gemiddeld'
    CHECK (confidence IN ('onzeker', 'gemiddeld', 'zeker')),
  next_review_at TEXT,
  last_practiced_at TEXT,
  verified_at TEXT,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS driving_lesson_notes (
  lesson_id TEXT PRIMARY KEY,
  completed INTEGER NOT NULL DEFAULT 0,
  notes TEXT NOT NULL DEFAULT '',
  completed_at TEXT,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS driving_question_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question_id TEXT NOT NULL,
  topic_id TEXT NOT NULL,
  mode TEXT NOT NULL DEFAULT 'practice'
    CHECK (mode IN ('lesson', 'practice', 'mixed', 'review', 'exam')),
  exam_id INTEGER,
  selected_index INTEGER NOT NULL,
  is_correct INTEGER NOT NULL,
  mistake_cause TEXT NOT NULL DEFAULT '',
  answered_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_driving_attempts_topic ON driving_question_attempts(topic_id, answered_at DESC);
CREATE INDEX IF NOT EXISTS idx_driving_attempts_question ON driving_question_attempts(question_id, answered_at DESC);

CREATE TABLE IF NOT EXISTS driving_mistakes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question_id TEXT NOT NULL,
  topic_id TEXT NOT NULL,
  selected_index INTEGER NOT NULL,
  correct_index INTEGER NOT NULL,
  probable_cause TEXT NOT NULL,
  user_note TEXT NOT NULL DEFAULT '',
  resolved INTEGER NOT NULL DEFAULT 0,
  resolved_at TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_driving_mistakes_topic ON driving_mistakes(topic_id, resolved, created_at DESC);

CREATE TABLE IF NOT EXISTS driving_exams (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  exam_type TEXT NOT NULL DEFAULT 'cbr_mock',
  question_count INTEGER NOT NULL DEFAULT 50,
  duration_seconds INTEGER NOT NULL DEFAULT 1800,
  elapsed_seconds INTEGER NOT NULL DEFAULT 0,
  score INTEGER NOT NULL DEFAULT 0,
  passed_cbr INTEGER NOT NULL DEFAULT 0,
  passed_strict INTEGER NOT NULL DEFAULT 0,
  topic_breakdown_json TEXT NOT NULL DEFAULT '{}',
  questions_json TEXT NOT NULL DEFAULT '[]',
  answers_json TEXT NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'in_progress'
    CHECK (status IN ('in_progress', 'completed')),
  started_at TEXT NOT NULL,
  completed_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_driving_exams_completed ON driving_exams(status, completed_at DESC);
