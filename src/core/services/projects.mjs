import fs from 'node:fs';
import path from 'node:path';
import { getDefaultWorkspaceRoot } from '../config.mjs';
import { getSetting, setSetting } from '../db.mjs';
import { logActivity } from '../sync-log.mjs';

const EXCLUDED_WORKSPACE_DIRS = new Set([
  'Brightspace Mirror',
  'Personal',
  'Systemprompt',
  'School',
  'POLARIS-Drop',
  'Sync',
  '.git',
  'node_modules',
]);
const VALID_PROJECT_STATUSES = new Set(['active', 'paused', 'planned', 'completed', 'archived']);
const VALID_PROJECT_PRIORITIES = new Set(['P1', 'P2', 'P3']);
const IGNORED_PROJECTS_KEY = 'ignored_project_ids';

export function getIgnoredProjectIds(db) {
  const list = getSetting(db, IGNORED_PROJECTS_KEY, []);
  return Array.isArray(list) ? list : [];
}

const KNOWN_DOC_NAMES = [
  'README.md',
  'PROJECT_STATUS.md',
  'DEVELOPMENT_ROADMAP.md',
  'DECISIONS.md',
  'TODO.md',
  'OPEN_QUESTIONS.md',
  'STUDY_PROGRESS.md',
];

function slugifyId(name) {
  return String(name || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'project';
}

function findProjectDocs(projectDir) {
  if (!fs.existsSync(projectDir)) return [];
  const docs = [];
  for (const name of KNOWN_DOC_NAMES) {
    const p = path.join(projectDir, name);
    if (fs.existsSync(p)) docs.push(path.resolve(p));
  }
  const docsSub = path.join(projectDir, 'docs');
  if (fs.existsSync(docsSub)) {
    try {
      for (const entry of fs.readdirSync(docsSub, { withFileTypes: true })) {
        if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
          docs.push(path.resolve(path.join(docsSub, entry.name)));
        }
      }
    } catch {
      // ignore
    }
  }
  return [...new Set(docs)];
}

/**
 * Discovers top-level workspace project folders read-only and seeds missing rows in SQLite
 * without overwriting user-managed status, phase, blockers, or next_step fields.
 */
export function discoverWorkspaceProjects(db, { workspaceRoot = getDefaultWorkspaceRoot() } = {}) {
  if (!fs.existsSync(workspaceRoot)) {
    return { discovered: 0, added: 0, updatedDocs: 0 };
  }

  const now = new Date().toISOString();
  const entries = fs.readdirSync(workspaceRoot, { withFileTypes: true });
  const ignoredIds = new Set(getIgnoredProjectIds(db));
  const existing = new Map(
    db.prepare('SELECT id, docs_json FROM projects').all().map((r) => [r.id, r]),
  );

  const insertStmt = db.prepare(`
    INSERT INTO projects (
      id, name, workspace_path, status, priority, current_phase, next_step,
      blocker, description, docs_json, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, '', ?, ?, ?, ?)
  `);
  const updateDocsStmt = db.prepare(
    'UPDATE projects SET workspace_path = ?, docs_json = ?, updated_at = ? WHERE id = ?',
  );

  let discovered = 0;
  let added = 0;
  let updatedDocs = 0;

  db.exec('BEGIN');
  try {
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      if (EXCLUDED_WORKSPACE_DIRS.has(entry.name) || entry.name.startsWith('.')) continue;

      const absPath = path.resolve(path.join(workspaceRoot, entry.name));
      const id = slugifyId(entry.name);
      if (ignoredIds.has(id)) continue;
      const docs = findProjectDocs(absPath);
      const docsJson = JSON.stringify(docs);
      discovered += 1;

      if (!existing.has(id)) {
        const isPolaris = id === 'polaris';
        const description = isPolaris
          ? 'Personal AI Operating System & Command Center integrated with ALIE.'
          : `Workspace project at ${entry.name}/`;
        insertStmt.run(
          id,
          entry.name,
          absPath,
          'active',
          isPolaris ? 'P1' : 'P2',
          isPolaris ? 'MVP Build' : '',
          isPolaris ? 'Verify MVP dashboard, timetable sync, and project continuity.' : '',
          description,
          docsJson,
          now,
          now,
        );
        added += 1;
      } else if (existing.get(id).docs_json !== docsJson) {
        updateDocsStmt.run(absPath, docsJson, now, id);
        updatedDocs += 1;
      }
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  if (added > 0) {
    logActivity(db, {
      category: 'projects',
      action: 'discover_projects',
      summary: `Discovered ${discovered} workspace projects (+${added} new).`,
      entityType: 'project',
    });
  }

  return { discovered, added, updatedDocs };
}

function formatHydratedProject(row, taskCounts, decisions) {
  if (!row) return null;
  let docs = [];
  try {
    docs = JSON.parse(row.docs_json || '[]');
  } catch {
    docs = [];
  }

  return {
    id: row.id,
    name: row.name,
    workspacePath: row.workspace_path,
    status: row.status,
    priority: row.priority,
    currentPhase: row.current_phase,
    nextStep: row.next_step,
    blocker: row.blocker,
    description: row.description,
    docs,
    openTasks: taskCounts?.open_count || 0,
    doneTasks: taskCounts?.done_count || 0,
    decisions,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function hydrateProject(db, row) {
  if (!row) return null;
  const taskCounts = db
    .prepare(`
      SELECT
        SUM(CASE WHEN status != 'done' THEN 1 ELSE 0 END) as open_count,
        SUM(CASE WHEN status = 'done' THEN 1 ELSE 0 END) as done_count
      FROM tasks WHERE project_id = ?
    `)
    .get(row.id);

  const decisions = db
    .prepare('SELECT * FROM project_decisions WHERE project_id = ? ORDER BY decided_at DESC, id DESC LIMIT 10')
    .all(row.id)
    .map((d) => ({
      id: d.id,
      projectId: d.project_id,
      decision: d.decision,
      rationale: d.rationale,
      rejectedAlternatives: d.rejected_alternatives,
      decidedAt: d.decided_at,
    }));

  return formatHydratedProject(row, taskCounts, decisions);
}

export function listProjects(db, { status = '' } = {}) {
  if (status && !VALID_PROJECT_STATUSES.has(status)) {
    throw new Error(`Invalid project status: ${status}`);
  }
  const rows = status
    ? db
        .prepare('SELECT * FROM projects WHERE status = ? ORDER BY priority ASC, updated_at DESC')
        .all(status)
    : db
        .prepare(
          "SELECT * FROM projects ORDER BY CASE status WHEN 'active' THEN 0 WHEN 'planned' THEN 1 WHEN 'paused' THEN 2 WHEN 'completed' THEN 3 ELSE 4 END, priority ASC, name ASC",
        )
        .all();

  if (rows.length === 0) return [];

  const ids = rows.map((r) => r.id);
  const placeholders = ids.map(() => '?').join(', ');

  const taskCountRows = db
    .prepare(`
      SELECT
        project_id,
        SUM(CASE WHEN status != 'done' THEN 1 ELSE 0 END) as open_count,
        SUM(CASE WHEN status = 'done' THEN 1 ELSE 0 END) as done_count
      FROM tasks
      WHERE project_id IN (${placeholders})
      GROUP BY project_id
    `)
    .all(...ids);
  const taskCountMap = new Map(taskCountRows.map((r) => [r.project_id, r]));

  const decisionRows = db
    .prepare(`
      SELECT * FROM project_decisions
      WHERE project_id IN (${placeholders})
      ORDER BY decided_at DESC, id DESC
    `)
    .all(...ids);
  const decisionMap = new Map();
  for (const d of decisionRows) {
    let list = decisionMap.get(d.project_id);
    if (!list) {
      list = [];
      decisionMap.set(d.project_id, list);
    }
    if (list.length < 10) {
      list.push({
        id: d.id,
        projectId: d.project_id,
        decision: d.decision,
        rationale: d.rationale,
        rejectedAlternatives: d.rejected_alternatives,
        decidedAt: d.decided_at,
      });
    }
  }

  return rows.map((r) =>
    formatHydratedProject(r, taskCountMap.get(r.id) || null, decisionMap.get(r.id) || []),
  );
}

export function getProject(db, id) {
  const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
  return hydrateProject(db, row);
}

export function upsertProject(db, input) {
  const now = new Date().toISOString();
  const id = input.id ? slugifyId(input.id) : slugifyId(input.name);
  if (!input.name && !db.prepare('SELECT id FROM projects WHERE id = ?').get(id)) {
    throw new Error('Project name is required when creating a new project.');
  }

  const prev = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
  const name = input.name?.trim() || prev.name;
  const workspacePath = input.workspacePath ?? prev?.workspace_path ?? '';
  const status = input.status || prev?.status || 'active';
  if (!VALID_PROJECT_STATUSES.has(status)) {
    throw new Error(`Invalid project status: ${status}`);
  }
  const priority = input.priority || prev?.priority || 'P2';
  if (!VALID_PROJECT_PRIORITIES.has(priority)) {
    throw new Error(`Invalid project priority: ${priority}`);
  }
  const currentPhase = input.currentPhase ?? prev?.current_phase ?? '';
  const nextStep = input.nextStep ?? prev?.next_step ?? '';
  const blocker = input.blocker ?? prev?.blocker ?? '';
  const description = input.description ?? prev?.description ?? '';
  const docsJson = input.docs
    ? JSON.stringify(input.docs)
    : prev?.docs_json || JSON.stringify(workspacePath ? findProjectDocs(workspacePath) : []);

  if (!prev) {
    db.prepare(`
      INSERT INTO projects (
        id, name, workspace_path, status, priority, current_phase, next_step,
        blocker, description, docs_json, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      name,
      workspacePath,
      status,
      priority,
      currentPhase,
      nextStep,
      blocker,
      description,
      docsJson,
      now,
      now,
    );
    logActivity(db, {
      category: 'projects',
      action: 'create_project',
      summary: `Created project "${name}" (${priority}, ${status}).`,
      entityType: 'project',
      entityId: id,
    });
  } else {
    db.prepare(`
      UPDATE projects SET
        name = ?, workspace_path = ?, status = ?, priority = ?, current_phase = ?,
        next_step = ?, blocker = ?, description = ?, docs_json = ?, updated_at = ?
      WHERE id = ?
    `).run(
      name,
      workspacePath,
      status,
      priority,
      currentPhase,
      nextStep,
      blocker,
      description,
      docsJson,
      now,
      id,
    );
    logActivity(db, {
      category: 'projects',
      action: 'update_project',
      summary: `Updated project "${name}" (${status}${blocker ? ', blocked' : ''}).`,
      entityType: 'project',
      entityId: id,
    });
  }

  return getProject(db, id);
}

export function logProjectDecision(db, { projectId, decision, rationale = '', rejectedAlternatives = '' }) {
  const proj = db.prepare('SELECT id, name FROM projects WHERE id = ?').get(projectId);
  if (!proj) {
    throw new Error(`Project not found: ${projectId}`);
  }
  if (!decision || !decision.trim()) {
    throw new Error('Decision summary cannot be empty.');
  }

  const now = new Date().toISOString();
  const info = db
    .prepare(`
      INSERT INTO project_decisions (project_id, decision, rationale, rejected_alternatives, decided_at)
      VALUES (?, ?, ?, ?, ?)
    `)
    .run(projectId, decision.trim(), rationale.trim(), rejectedAlternatives.trim(), now);

  db.prepare('UPDATE projects SET updated_at = ? WHERE id = ?').run(now, projectId);

  logActivity(db, {
    category: 'projects',
    action: 'log_decision',
    summary: `Recorded decision for ${proj.name}: ${decision.trim().slice(0, 80)}`,
    entityType: 'project_decision',
    entityId: String(info.lastInsertRowid),
  });

  return {
    id: Number(info.lastInsertRowid),
    projectId,
    decision: decision.trim(),
    rationale: rationale.trim(),
    rejectedAlternatives: rejectedAlternatives.trim(),
    decidedAt: now,
  };
}

/**
 * Removes a project entry from POLARIS SQLite only (never deletes files on disk)
 * and optionally adds its ID to ignored_project_ids so workspace discovery won't re-add it.
 */
export function deleteProject(db, id, { ignoreFutureDiscovery = true } = {}) {
  const cleanId = slugifyId(id);
  const prev = db.prepare('SELECT id, name FROM projects WHERE id = ?').get(cleanId);

  if (ignoreFutureDiscovery) {
    const ignored = new Set(getIgnoredProjectIds(db));
    ignored.add(cleanId);
    setSetting(db, IGNORED_PROJECTS_KEY, [...ignored].sort());
  }

  if (!prev) {
    return { deleted: false, id: cleanId, ignored: ignoreFutureDiscovery };
  }

  db.prepare('DELETE FROM projects WHERE id = ?').run(cleanId);
  logActivity(db, {
    category: 'projects',
    action: 'delete_project',
    summary: `Removed project "${prev.name}" from POLARIS (disk files untouched${ignoreFutureDiscovery ? ', ignored on future discovery' : ''}).`,
    entityType: 'project',
    entityId: cleanId,
  });

  return { deleted: true, id: cleanId, name: prev.name, ignored: ignoreFutureDiscovery };
}
