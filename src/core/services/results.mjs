import { logActivity } from '../sync-log.mjs';

function formatResultRow(row) {
  if (!row) return null;
  let scores = {};
  try {
    scores = JSON.parse(row.scores_json || '{}');
  } catch {
    scores = {};
  }
  return {
    code: row.code,
    category: row.category,
    courseBlock: row.course_block,
    title: row.title,
    overallStatus: row.overall_status,
    scores,
    notes: row.notes,
    sortOrder: row.sort_order,
    updatedAt: row.updated_at,
  };
}

export function listSchoolResults(db, { category = '', courseBlock = '' } = {}) {
  const clauses = [];
  const params = [];
  if (category) {
    clauses.push('category = ?');
    params.push(category);
  }
  if (courseBlock) {
    clauses.push('course_block = ?');
    params.push(courseBlock);
  }
  const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const rows = db
    .prepare(`SELECT * FROM school_results ${where} ORDER BY sort_order ASC, code ASC`)
    .all(...params);
  return rows.map(formatResultRow);
}

export function upsertSchoolResult(
  db,
  { code, category, courseBlock = '', title, overallStatus = '', scores = {}, notes = '', sortOrder = 0 },
) {
  const cleanCode = String(code || '').trim().toUpperCase();
  if (!cleanCode) throw new Error('Assessment code (e.g., KM5, DP21) is required.');
  if (!['kennismeting', 'datapunt'].includes(category)) {
    throw new Error('Category must be "kennismeting" or "datapunt".');
  }
  if (scores === null || typeof scores !== 'object' || Array.isArray(scores)) {
    throw new Error('Scores must be a JSON object.');
  }
  const cleanTitle = String(title || cleanCode).trim();
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO school_results (
      code, category, course_block, title, overall_status, scores_json, notes, sort_order, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(code) DO UPDATE SET
      category = excluded.category,
      course_block = excluded.course_block,
      title = excluded.title,
      overall_status = excluded.overall_status,
      scores_json = excluded.scores_json,
      notes = excluded.notes,
      sort_order = excluded.sort_order,
      updated_at = excluded.updated_at
  `).run(
    cleanCode,
    category,
    courseBlock,
    cleanTitle,
    overallStatus,
    JSON.stringify(scores),
    notes,
    Number(sortOrder) || 0,
    now,
  );

  logActivity(db, {
    category: 'school_results',
    action: 'upsert_result',
    summary: `Recorded ${cleanCode} (${overallStatus || 'updated'}).`,
    entityType: 'school_result',
    entityId: cleanCode,
  });

  return formatResultRow(db.prepare('SELECT * FROM school_results WHERE code = ?').get(cleanCode));
}
