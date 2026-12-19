-- POLARIS Core Schema Migration 001: Base Tables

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
);
