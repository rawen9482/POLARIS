import { addDaysToDateStr, getTodayDateInZone } from '../ical-sync.mjs';
import { logActivity } from '../sync-log.mjs';

const VALID_STATUSES = new Set(['todo', 'in_progress', 'blocked', 'done']);
const VALID_PRIORITIES = new Set(['P1', 'P2', 'P3']);
const VALID_RECURRENCE = new Set(['', 'daily', 'weekdays', 'weekly']);

function formatTask(row) {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    status: row.status,
    priority: row.priority,
    dueIso: row.due_iso || null,
    deadlineLabel: row.deadline_label || '',
    projectId: row.project_id || null,
    courseBlock: row.course_block || '',
    source: row.source || 'manual',
    externalKey: row.external_key || null,
    recurrenceRule: row.recurrence_rule || '',
    notes: row.notes || '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    completedAt: row.completed_at || null,
  };
}

function stepRecurrenceDate(baseDate, recurrenceRule) {
  if (recurrenceRule === 'daily') {
    return addDaysToDateStr(baseDate, 1);
  }
  if (recurrenceRule === 'weekly') {
    return addDaysToDateStr(baseDate, 7);
  }
  if (recurrenceRule === 'weekdays') {
    let candidate = addDaysToDateStr(baseDate, 1);
    const [y, m, d] = candidate.split('-').map(Number);
    const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=Sun, 6=Sat
    if (dow === 6) candidate = addDaysToDateStr(candidate, 2);
    else if (dow === 0) candidate = addDaysToDateStr(candidate, 1);
    return candidate;
  }
  return null;
}

export function computeNextDueIso(currentDueIso, recurrenceRule, now = new Date()) {
  if (!recurrenceRule) return null;

  const today = getTodayDateInZone(now);
  const dueDate = currentDueIso && /^\d{4}-\d{2}-\d{2}/.test(currentDueIso)
    ? currentDueIso.slice(0, 10)
    : null;
  const timeSuffix = currentDueIso && currentDueIso.length > 10 ? currentDueIso.slice(10) : '';

  let nextDate = stepRecurrenceDate(dueDate || today, recurrenceRule);
  if (!nextDate) return null;

  // If advancing one interval still lands in the past (deeply overdue task),
  // anchor the next occurrence from today so it never schedules retroactively.
  if (nextDate < today) {
    nextDate = stepRecurrenceDate(today, recurrenceRule);
  }

  return `${nextDate}${timeSuffix}`;
}

export function listTasks(
  db,
  { status = '', priority = '', projectId = '', courseBlock = '', source = '', includeDone = false, limit = 100 } = {},
) {
  const safeLimit = Math.min(Math.max(Number(limit) || 100, 1), 300);
  const clauses = [];
  const params = [];

  if (status) {
    clauses.push('status = ?');
    params.push(status);
  } else if (!includeDone) {
    clauses.push("status != 'done'");
  }
  if (priority) {
    clauses.push('priority = ?');
    params.push(priority);
  }
  if (projectId) {
    clauses.push('project_id = ?');
    params.push(projectId);
  }
  if (courseBlock) {
    clauses.push('course_block = ?');
    params.push(courseBlock);
  }
  if (source) {
    clauses.push('source = ?');
    params.push(source);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  params.push(safeLimit);

  const rows = db
    .prepare(`
      SELECT * FROM tasks
      ${where}
      ORDER BY
        CASE status WHEN 'done' THEN 1 ELSE 0 END ASC,
        CASE WHEN due_iso IS NULL THEN 1 ELSE 0 END ASC,
        due_iso ASC,
        priority ASC,
        id ASC
      LIMIT ?
    `)
    .all(...params);

  return rows.map(formatTask);
}

export function getTask(db, id) {
  const row = db.prepare('SELECT * FROM tasks WHERE id = ?').get(Number(id));
  return formatTask(row);
}

export function upsertTask(db, input) {
  const now = new Date().toISOString();
  const isUpdate = input.id !== undefined && input.id !== null;
  const prev = isUpdate ? db.prepare('SELECT * FROM tasks WHERE id = ?').get(Number(input.id)) : null;

  if (isUpdate && !prev) {
    throw new Error(`Task not found: ${input.id}`);
  }

  const title = (input.title ?? prev?.title ?? '').trim();
  if (!title) {
    throw new Error('Task title is required.');
  }

  const status = input.status ?? prev?.status ?? 'todo';
  if (!VALID_STATUSES.has(status)) {
    throw new Error(`Invalid task status: ${status}`);
  }

  const priority = input.priority ?? prev?.priority ?? 'P2';
  if (!VALID_PRIORITIES.has(priority)) {
    throw new Error(`Invalid task priority: ${priority}`);
  }

  const recurrenceRule = input.recurrenceRule ?? prev?.recurrence_rule ?? '';
  if (!VALID_RECURRENCE.has(recurrenceRule)) {
    throw new Error(`Invalid recurrence rule: ${recurrenceRule}`);
  }

  const dueIso = input.dueIso === undefined ? (prev?.due_iso ?? null) : (input.dueIso || null);
  const deadlineLabel = input.deadlineLabel ?? prev?.deadline_label ?? '';
  const projectId = input.projectId === undefined ? (prev?.project_id ?? null) : (input.projectId || null);
  const courseBlock = input.courseBlock ?? prev?.course_block ?? '';
  const notes = input.notes ?? prev?.notes ?? '';
  const source = input.source ?? prev?.source ?? 'manual';
  const completedAt =
    status === 'done'
      ? prev?.completed_at || now
      : null;

  if (!prev) {
    const info = db
      .prepare(`
        INSERT INTO tasks (
          title, status, priority, due_iso, deadline_label, project_id,
          course_block, source, recurrence_rule, notes, created_at, updated_at, completed_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        title,
        status,
        priority,
        dueIso,
        deadlineLabel,
        projectId,
        courseBlock,
        source,
        recurrenceRule,
        notes,
        now,
        now,
        completedAt,
      );
    const id = Number(info.lastInsertRowid);
    logActivity(db, {
      category: 'tasks',
      action: 'create_task',
      summary: `Added ${priority} task: ${title}`,
      entityType: 'task',
      entityId: String(id),
    });
    return getTask(db, id);
  }

  db.prepare(`
    UPDATE tasks SET
      title = ?, status = ?, priority = ?, due_iso = ?, deadline_label = ?,
      project_id = ?, course_block = ?, recurrence_rule = ?, notes = ?,
      updated_at = ?, completed_at = ?
    WHERE id = ?
  `).run(
    title,
    status,
    priority,
    dueIso,
    deadlineLabel,
    projectId,
    courseBlock,
    recurrenceRule,
    notes,
    now,
    completedAt,
    prev.id,
  );

  logActivity(db, {
    category: 'tasks',
    action: 'update_task',
    summary: `Updated task "${title}" (${status}, ${priority}).`,
    entityType: 'task',
    entityId: String(prev.id),
  });

  return getTask(db, prev.id);
}

export function completeTask(db, id, { now = new Date() } = {}) {
  const prev = db.prepare('SELECT * FROM tasks WHERE id = ?').get(Number(id));
  if (!prev) {
    throw new Error(`Task not found: ${id}`);
  }

  const nowIso = now.toISOString();
  let nextRecurringTask = null;

  db.exec('BEGIN');
  try {
    db.prepare("UPDATE tasks SET status = 'done', completed_at = ?, updated_at = ? WHERE id = ?").run(
      nowIso,
      nowIso,
      prev.id,
    );

    if (prev.recurrence_rule && prev.status !== 'done') {
      const nextDue = computeNextDueIso(prev.due_iso, prev.recurrence_rule, now);
      const info = db
        .prepare(`
          INSERT INTO tasks (
            title, status, priority, due_iso, deadline_label, project_id,
            course_block, source, recurrence_rule, notes, created_at, updated_at
          ) VALUES (?, 'todo', ?, ?, ?, ?, ?, 'recurring', ?, ?, ?, ?)
        `)
        .run(
          prev.title,
          prev.priority,
          nextDue,
          '',
          prev.project_id,
          prev.course_block,
          prev.recurrence_rule,
          prev.notes,
          nowIso,
          nowIso,
        );
      nextRecurringTask = getTask(db, Number(info.lastInsertRowid));
    }

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  logActivity(db, {
    category: 'tasks',
    action: 'complete_task',
    summary: `Completed task: ${prev.title}${nextRecurringTask ? ` (scheduled next for ${nextRecurringTask.dueIso})` : ''}`,
    entityType: 'task',
    entityId: String(prev.id),
  });

  return {
    completed: getTask(db, prev.id),
    nextRecurringTask,
  };
}

export function deleteTask(db, id) {
  const prev = db.prepare('SELECT id, title FROM tasks WHERE id = ?').get(Number(id));
  if (!prev) return { deleted: false };
  db.prepare('DELETE FROM tasks WHERE id = ?').run(prev.id);
  logActivity(db, {
    category: 'tasks',
    action: 'delete_task',
    summary: `Deleted task: ${prev.title}`,
    entityType: 'task',
    entityId: String(prev.id),
  });
  return { deleted: true, id: prev.id };
}
