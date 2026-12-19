-- POLARIS Core Schema Migration 002: SQLite FTS5 Search Indexes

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
END;
