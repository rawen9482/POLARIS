-- POLARIS Core Schema Migration 003: Windesheim Assessment Results (KM & DP)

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

CREATE INDEX IF NOT EXISTS idx_school_results_cat ON school_results(category, sort_order);
