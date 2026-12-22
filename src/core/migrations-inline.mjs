// Inline fallback copy of SQL migrations so bundled single-file MCP server builds
// never depend on external relative .sql files on disk.
export default [
  {
    name: '001_init.sql',
    sql: `
CREATE TABLE IF NOT EXISTS timetable_events (
  uid TEXT PRIMARY KEY,
  summary TEXT NOT NULL,
  start_iso TEXT NOT NULL,
  end_iso TEXT NOT NULL,
  is_all_day INTEGER NOT NULL DEFAULT 0,
  location TEXT NOT NULL DEFAULT '',
  teacher TEXT NOT NULL DEFAULT '',
  class_group TEXT NOT NULL DEFAULT '',
  raw_description TEXT NOT NULL DEFAULT '',
  sequence INTEGER NOT NULL DEFAULT 0,
  last_modified TEXT NOT NULL DEFAULT '',
  content_hash TEXT NOT NULL,
  is_removed INTEGER NOT NULL DEFAULT 0,
  user_prep_notes TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_timetable_start ON timetable_events(start_iso);
CREATE INDEX IF NOT EXISTS idx_timetable_removed ON timetable_events(is_removed, start_iso);

CREATE TABLE IF NOT EXISTS school_documents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  abs_path TEXT NOT NULL UNIQUE,
  root_name TEXT NOT NULL,
  rel_path TEXT NOT NULL,
  filename TEXT NOT NULL,
  ext TEXT NOT NULL DEFAULT '',
  size_bytes INTEGER NOT NULL DEFAULT 0,
  mtime_iso TEXT NOT NULL,
  file_hash TEXT NOT NULL DEFAULT '',
  inferred_tag TEXT NOT NULL DEFAULT '',
  course_block TEXT NOT NULL DEFAULT '',
  toc_order INTEGER,
  toc_title TEXT NOT NULL DEFAULT '',
  is_missing INTEGER NOT NULL DEFAULT 0,
  indexed_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_school_docs_root ON school_documents(root_name, is_missing);
CREATE INDEX IF NOT EXISTS idx_school_docs_hash ON school_documents(file_hash);
CREATE INDEX IF NOT EXISTS idx_school_docs_block ON school_documents(course_block, toc_order);

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  workspace_path TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'planned', 'completed', 'archived')),
  priority TEXT NOT NULL DEFAULT 'P2' CHECK (priority IN ('P1', 'P2', 'P3')),
  current_phase TEXT NOT NULL DEFAULT '',
  next_step TEXT NOT NULL DEFAULT '',
  blocker TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  docs_json TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS project_decisions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  decision TEXT NOT NULL,
  rationale TEXT NOT NULL DEFAULT '',
  rejected_alternatives TEXT NOT NULL DEFAULT '',
  decided_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_decisions_project ON project_decisions(project_id, decided_at DESC);

CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'blocked', 'done')),
  priority TEXT NOT NULL DEFAULT 'P2' CHECK (priority IN ('P1', 'P2', 'P3')),
  due_iso TEXT,
  deadline_label TEXT NOT NULL DEFAULT '',
  project_id TEXT REFERENCES projects(id) ON DELETE SET NULL,
  course_block TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT 'manual',
  external_key TEXT UNIQUE,
  recurrence_rule TEXT NOT NULL DEFAULT '' CHECK (recurrence_rule IN ('', 'daily', 'weekdays', 'weekly')),
  notes TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  completed_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_tasks_status_due ON tasks(status, due_iso);
CREATE INDEX IF NOT EXISTS idx_tasks_project ON tasks(project_id);

CREATE TABLE IF NOT EXISTS knowledge_notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body_md TEXT NOT NULL DEFAULT '',
  tags_json TEXT NOT NULL DEFAULT '[]',
  project_id TEXT REFERENCES projects(id) ON DELETE SET NULL,
  course_block TEXT NOT NULL DEFAULT '',
  source_ref TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_notes_updated ON knowledge_notes(updated_at DESC);

CREATE TABLE IF NOT EXISTS study_mastery (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic TEXT NOT NULL UNIQUE,
  course TEXT NOT NULL DEFAULT '',
  state TEXT NOT NULL DEFAULT 'Blind Spots' CHECK (state IN ('Blind Spots', 'In Repair', 'Verified')),
  evidence_notes TEXT NOT NULL DEFAULT '',
  last_verified_at TEXT,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sync_runs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  source TEXT NOT NULL,
  started_at TEXT NOT NULL,
  finished_at TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ok', 'partial', 'error')),
  http_status INTEGER,
  added_count INTEGER NOT NULL DEFAULT 0,
  updated_count INTEGER NOT NULL DEFAULT 0,
  removed_count INTEGER NOT NULL DEFAULT 0,
  error_message TEXT NOT NULL DEFAULT '',
  meta_json TEXT NOT NULL DEFAULT '{}'
);

CREATE INDEX IF NOT EXISTS idx_sync_runs_source ON sync_runs(source, finished_at DESC);

CREATE TABLE IF NOT EXISTS activity_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL,
  action TEXT NOT NULL,
  summary TEXT NOT NULL,
  entity_type TEXT NOT NULL DEFAULT '',
  entity_id TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_activity_created ON activity_log(created_at DESC);

CREATE TABLE IF NOT EXISTS app_settings (
  key TEXT PRIMARY KEY,
  value_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);`,
  },
  {
    name: '002_fts_vault.sql',
    sql: `
CREATE VIRTUAL TABLE IF NOT EXISTS knowledge_notes_fts USING fts5(
  title,
  body_md,
  tags_json,
  course_block,
  content='knowledge_notes',
  content_rowid='id'
);

CREATE TRIGGER IF NOT EXISTS trg_knowledge_notes_ai AFTER INSERT ON knowledge_notes BEGIN
  INSERT INTO knowledge_notes_fts(rowid, title, body_md, tags_json, course_block)
  VALUES (new.id, new.title, new.body_md, new.tags_json, new.course_block);
END;

CREATE TRIGGER IF NOT EXISTS trg_knowledge_notes_ad AFTER DELETE ON knowledge_notes BEGIN
  INSERT INTO knowledge_notes_fts(knowledge_notes_fts, rowid, title, body_md, tags_json, course_block)
  VALUES ('delete', old.id, old.title, old.body_md, old.tags_json, old.course_block);
END;

CREATE TRIGGER IF NOT EXISTS trg_knowledge_notes_au AFTER UPDATE ON knowledge_notes BEGIN
  INSERT INTO knowledge_notes_fts(knowledge_notes_fts, rowid, title, body_md, tags_json, course_block)
  VALUES ('delete', old.id, old.title, old.body_md, old.tags_json, old.course_block);
  INSERT INTO knowledge_notes_fts(rowid, title, body_md, tags_json, course_block)
  VALUES (new.id, new.title, new.body_md, new.tags_json, new.course_block);
END;

CREATE VIRTUAL TABLE IF NOT EXISTS school_documents_fts USING fts5(
  filename,
  toc_title,
  rel_path,
  inferred_tag,
  course_block,
  content='school_documents',
  content_rowid='id'
);

CREATE TRIGGER IF NOT EXISTS trg_school_documents_ai AFTER INSERT ON school_documents BEGIN
  INSERT INTO school_documents_fts(rowid, filename, toc_title, rel_path, inferred_tag, course_block)
  VALUES (new.id, new.filename, new.toc_title, new.rel_path, new.inferred_tag, new.course_block);
END;

CREATE TRIGGER IF NOT EXISTS trg_school_documents_ad AFTER DELETE ON school_documents BEGIN
  INSERT INTO school_documents_fts(school_documents_fts, rowid, filename, toc_title, rel_path, inferred_tag, course_block)
  VALUES ('delete', old.id, old.filename, old.toc_title, old.rel_path, old.inferred_tag, old.course_block);
END;

CREATE TRIGGER IF NOT EXISTS trg_school_documents_au AFTER UPDATE ON school_documents BEGIN
  INSERT INTO school_documents_fts(school_documents_fts, rowid, filename, toc_title, rel_path, inferred_tag, course_block)
  VALUES ('delete', old.id, old.filename, old.toc_title, old.rel_path, old.inferred_tag, old.course_block);
  INSERT INTO school_documents_fts(rowid, filename, toc_title, rel_path, inferred_tag, course_block)
  VALUES (new.id, new.filename, new.toc_title, new.rel_path, new.inferred_tag, new.course_block);
END;`,
  },
  {
    name: '003_school_results.sql',
    sql: `
CREATE TABLE IF NOT EXISTS school_results (
  code TEXT PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('kennismeting', 'datapunt')),
  course_block TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  overall_status TEXT NOT NULL DEFAULT '',
  scores_json TEXT NOT NULL DEFAULT '{}',
  notes TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_school_results_cat ON school_results(category, sort_order);`,
  },
  {
    name: '004_alie_chat.sql',
    sql: `
CREATE TABLE IF NOT EXISTS alie_sessions (
  id TEXT PRIMARY KEY,
  agy_conversation_id TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  mode TEXT NOT NULL DEFAULT 'general',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_alie_sessions_updated ON alie_sessions(updated_at DESC);

CREATE TABLE IF NOT EXISTS alie_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL REFERENCES alie_sessions(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'error')),
  content TEXT NOT NULL,
  tools_json TEXT NOT NULL DEFAULT '[]',
  duration_seconds REAL NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_alie_messages_session ON alie_messages(session_id, id ASC);`,
  },
  {
    name: '005_rijbewijsacademie.sql',
    sql: `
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

CREATE INDEX IF NOT EXISTS idx_driving_exams_completed ON driving_exams(status, completed_at DESC);`,
  },
];
