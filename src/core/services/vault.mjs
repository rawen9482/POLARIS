import fs from 'node:fs';
import path from 'node:path';
import { logActivity } from '../sync-log.mjs';

const VALID_MASTERY_STATES = new Set(['Blind Spots', 'In Repair', 'Verified']);

function buildFtsQuery(raw) {
  const tokens = String(raw || '')
    .trim()
    .split(/\s+/)
    .map((t) => t.replace(/["'*():^]/g, ''))
    .filter(Boolean);
  if (tokens.length === 0) return '';
  return tokens.map((t) => `"${t}"*`).join(' AND ');
}

function formatNote(row) {
  if (!row) return null;
  let tags = [];
  try {
    tags = JSON.parse(row.tags_json || '[]');
  } catch {
    tags = [];
  }
  return {
    id: row.id,
    title: row.title,
    bodyMd: row.body_md,
    tags,
    projectId: row.project_id || null,
    courseBlock: row.course_block || '',
    sourceRef: row.source_ref || '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function listNotes(db, { query = '', tag = '', projectId = '', courseBlock = '', limit = 50 } = {}) {
  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 200);
  const fts = buildFtsQuery(query);

  let rows;
  if (fts) {
    const clauses = ['knowledge_notes_fts MATCH ?'];
    const params = [fts];
    if (projectId) {
      clauses.push('n.project_id = ?');
      params.push(projectId);
    }
    if (courseBlock) {
      clauses.push('n.course_block = ?');
      params.push(courseBlock);
    }
    if (tag) {
      clauses.push('n.tags_json LIKE ?');
      params.push(`%"${tag}"%`);
    }
    params.push(safeLimit);
    rows = db
      .prepare(`
        SELECT n.* FROM knowledge_notes n
        JOIN knowledge_notes_fts f ON f.rowid = n.id
        WHERE ${clauses.join(' AND ')}
        ORDER BY bm25(knowledge_notes_fts), n.updated_at DESC
        LIMIT ?
      `)
      .all(...params);
  } else {
    const clauses = [];
    const params = [];
    if (projectId) {
      clauses.push('project_id = ?');
      params.push(projectId);
    }
    if (courseBlock) {
      clauses.push('course_block = ?');
      params.push(courseBlock);
    }
    if (tag) {
      clauses.push('tags_json LIKE ?');
      params.push(`%"${tag}"%`);
    }
    const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
    params.push(safeLimit);
    rows = db
      .prepare(`SELECT * FROM knowledge_notes ${where} ORDER BY updated_at DESC, id DESC LIMIT ?`)
      .all(...params);
  }

  return rows.map(formatNote);
}

export function upsertNote(db, input) {
  const now = new Date().toISOString();
  const isUpdate = input.id !== undefined && input.id !== null;
  const prev = isUpdate ? db.prepare('SELECT * FROM knowledge_notes WHERE id = ?').get(Number(input.id)) : null;

  if (isUpdate && !prev) {
    throw new Error(`Note not found: ${input.id}`);
  }

  const title = (input.title ?? prev?.title ?? '').trim();
  if (!title) throw new Error('Note title is required.');

  const bodyMd = input.bodyMd ?? prev?.body_md ?? '';
  const tags = Array.isArray(input.tags)
    ? [...new Set(input.tags.map((t) => String(t).trim()).filter(Boolean))]
    : prev
      ? JSON.parse(prev.tags_json || '[]')
      : [];
  const projectId = input.projectId === undefined ? (prev?.project_id ?? null) : (input.projectId || null);
  const courseBlock = input.courseBlock ?? prev?.course_block ?? '';
  const sourceRef = input.sourceRef ?? prev?.source_ref ?? '';

  if (!prev) {
    const info = db
      .prepare(`
        INSERT INTO knowledge_notes (
          title, body_md, tags_json, project_id, course_block, source_ref, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(title, bodyMd, JSON.stringify(tags), projectId, courseBlock, sourceRef, now, now);
    const id = Number(info.lastInsertRowid);
    logActivity(db, {
      category: 'vault',
      action: 'create_note',
      summary: `Saved knowledge note: ${title}`,
      entityType: 'note',
      entityId: String(id),
    });
    return formatNote(db.prepare('SELECT * FROM knowledge_notes WHERE id = ?').get(id));
  }

  db.prepare(`
    UPDATE knowledge_notes SET
      title = ?, body_md = ?, tags_json = ?, project_id = ?, course_block = ?,
      source_ref = ?, updated_at = ?
    WHERE id = ?
  `).run(title, bodyMd, JSON.stringify(tags), projectId, courseBlock, sourceRef, now, prev.id);

  logActivity(db, {
    category: 'vault',
    action: 'update_note',
    summary: `Updated knowledge note: ${title}`,
    entityType: 'note',
    entityId: String(prev.id),
  });

  return formatNote(db.prepare('SELECT * FROM knowledge_notes WHERE id = ?').get(prev.id));
}

export function deleteNote(db, id) {
  const prev = db.prepare('SELECT id, title FROM knowledge_notes WHERE id = ?').get(Number(id));
  if (!prev) return { deleted: false };
  db.prepare('DELETE FROM knowledge_notes WHERE id = ?').run(prev.id);
  logActivity(db, {
    category: 'vault',
    action: 'delete_note',
    summary: `Deleted knowledge note: ${prev.title}`,
    entityType: 'note',
    entityId: String(prev.id),
  });
  return { deleted: true, id: prev.id };
}

export function listMastery(db, { course = '', state = '' } = {}) {
  const clauses = [];
  const params = [];
  if (course) {
    clauses.push('course = ?');
    params.push(course);
  }
  if (state) {
    clauses.push('state = ?');
    params.push(state);
  }
  const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const rows = db
    .prepare(`
      SELECT * FROM study_mastery
      ${where}
      ORDER BY CASE state WHEN 'Blind Spots' THEN 0 WHEN 'In Repair' THEN 1 ELSE 2 END, updated_at DESC
    `)
    .all(...params);

  return rows.map((r) => ({
    id: r.id,
    topic: r.topic,
    course: r.course,
    state: r.state,
    evidenceNotes: r.evidence_notes,
    lastVerifiedAt: r.last_verified_at || null,
    updatedAt: r.updated_at,
  }));
}

/**
 * Enforces ALIE Section 10.3 mastery tracking: Verified requires concrete independent evidence.
 */
export function upsertMastery(db, { topic, course = '', state = 'Blind Spots', evidenceNotes = '' }) {
  const cleanTopic = String(topic || '').trim();
  if (!cleanTopic) throw new Error('Study mastery topic is required.');
  if (!VALID_MASTERY_STATES.has(state)) {
    throw new Error(`Invalid mastery state "${state}". Must be Blind Spots, In Repair, or Verified.`);
  }
  const cleanEvidence = String(evidenceNotes || '').trim();
  if (state === 'Verified' && cleanEvidence.length < 8) {
    throw new Error(
      'ALIE Study Dojo rule: marking a topic as "Verified" requires concrete evidenceNotes showing independent mastery.',
    );
  }

  const now = new Date().toISOString();
  const prev = db.prepare('SELECT * FROM study_mastery WHERE topic = ?').get(cleanTopic);
  const lastVerifiedAt = state === 'Verified' ? now : prev?.last_verified_at || null;

  db.prepare(`
    INSERT INTO study_mastery (topic, course, state, evidence_notes, last_verified_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(topic) DO UPDATE SET
      course = CASE WHEN excluded.course != '' THEN excluded.course ELSE study_mastery.course END,
      state = excluded.state,
      evidence_notes = CASE WHEN excluded.evidence_notes != '' THEN excluded.evidence_notes ELSE study_mastery.evidence_notes END,
      last_verified_at = excluded.last_verified_at,
      updated_at = excluded.updated_at
  `).run(cleanTopic, String(course || '').trim(), state, cleanEvidence, lastVerifiedAt, now);

  logActivity(db, {
    category: 'study_dojo',
    action: 'update_mastery',
    summary: `Study mastery "${cleanTopic}" -> ${state}`,
    entityType: 'study_mastery',
    entityId: cleanTopic,
  });

  const row = db.prepare('SELECT * FROM study_mastery WHERE topic = ?').get(cleanTopic);
  return {
    id: row.id,
    topic: row.topic,
    course: row.course,
    state: row.state,
    evidenceNotes: row.evidence_notes,
    lastVerifiedAt: row.last_verified_at || null,
    updatedAt: row.updated_at,
  };
}

/**
 * Exports a human-readable JSON + Markdown continuity snapshot (strictly excluding secrets).
 */
export function exportSnapshot(db, dataDir) {
  const exportsDir = path.join(dataDir, 'exports');
  fs.mkdirSync(exportsDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');

  const projects = db.prepare('SELECT * FROM projects ORDER BY priority ASC, name ASC').all();
  const decisions = db.prepare('SELECT * FROM project_decisions ORDER BY decided_at DESC').all();
  const tasks = db.prepare('SELECT * FROM tasks ORDER BY status ASC, due_iso ASC').all();
  const notes = db.prepare('SELECT * FROM knowledge_notes ORDER BY updated_at DESC').all();
  const mastery = db.prepare('SELECT * FROM study_mastery ORDER BY state ASC, topic ASC').all();

  const snapshot = {
    exportedAt: new Date().toISOString(),
    schema: 'polaris-snapshot-v1',
    note: 'Secrets and timetable access keys are intentionally excluded from snapshots.',
    projects,
    decisions,
    tasks,
    notes,
    studyMastery: mastery,
  };

  const jsonPath = path.join(exportsDir, `polaris-snapshot-${stamp}.json`);
  const mdPath = path.join(exportsDir, `polaris-snapshot-${stamp}.md`);
  fs.writeFileSync(jsonPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');

  const mdLines = [
    `# POLARIS Continuity Snapshot (${snapshot.exportedAt})`,
    '',
    '## Projects',
    ...projects.map(
      (p) =>
        `- **${p.name}** [${p.status} / ${p.priority}]${p.current_phase ? ` — Phase: ${p.current_phase}` : ''}${p.next_step ? ` | Next: ${p.next_step}` : ''}${p.blocker ? ` | Blocker: ${p.blocker}` : ''}`,
    ),
    '',
    '## Open Tasks & Deadlines',
    ...tasks
      .filter((t) => t.status !== 'done')
      .map(
        (t) =>
          `- [${t.status}] **${t.priority}** ${t.title}${t.due_iso ? ` (Due: ${t.due_iso})` : t.deadline_label ? ` (${t.deadline_label})` : ''}`,
      ),
    '',
    '## Study Dojo Mastery',
    ...mastery.map(
      (m) => `- **${m.topic}** (${m.course || 'General'}): \`${m.state}\`${m.evidence_notes ? ` — ${m.evidence_notes}` : ''}`,
    ),
    '',
    '## Knowledge Notes',
    ...notes.map((n) => `### ${n.title}\n\n${n.body_md}\n`),
  ];
  fs.writeFileSync(mdPath, `${mdLines.join('\n')}\n`, 'utf8');

  logActivity(db, {
    category: 'system',
    action: 'export_snapshot',
    summary: `Exported POLARIS snapshot (${projects.length} projects, ${tasks.length} tasks, ${notes.length} notes).`,
    entityType: 'export',
  });

  return { jsonPath, mdPath, counts: { projects: projects.length, tasks: tasks.length, notes: notes.length, mastery: mastery.length } };
}
