import { redactSecrets } from './secrets.mjs';

export function recordSyncRun(db, run, knownSecrets = []) {
  const now = new Date().toISOString();
  const safeError = redactSecrets(run.errorMessage || '', knownSecrets);
  const safeMeta = redactSecrets(JSON.stringify(run.meta || {}), knownSecrets);

  const info = db
    .prepare(`
      INSERT INTO sync_runs (
        source, started_at, finished_at, status, http_status,
        added_count, updated_count, removed_count, error_message, meta_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      run.source,
      run.startedAt || now,
      run.finishedAt || now,
      run.status,
      run.httpStatus ?? null,
      run.addedCount || 0,
      run.updatedCount || 0,
      run.removedCount || 0,
      safeError,
      safeMeta,
    );

  return Number(info.lastInsertRowid);
}

export function logActivity(db, { category, action, summary, entityType = '', entityId = '' }, knownSecrets = []) {
  const safeSummary = redactSecrets(summary, knownSecrets);
  const info = db
    .prepare(`
      INSERT INTO activity_log (category, action, summary, entity_type, entity_id, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `)
    .run(category, action, safeSummary, entityType, String(entityId || ''), new Date().toISOString());
  return Number(info.lastInsertRowid);
}

export function getSyncStatus(db, { historyLimit = 20 } = {}) {
  const sources = db
    .prepare(`
      SELECT DISTINCT source FROM sync_runs ORDER BY source ASC
    `)
    .all()
    .map((r) => r.source);

  const bySource = {};
  for (const src of sources) {
    const latest = db
      .prepare('SELECT * FROM sync_runs WHERE source = ? ORDER BY id DESC LIMIT 1')
      .get(src);
    const lastSuccess = db
      .prepare(`SELECT * FROM sync_runs WHERE source = ? AND status IN ('ok', 'partial') ORDER BY id DESC LIMIT 1`)
      .get(src);
    bySource[src] = {
      latest: formatSyncRow(latest),
      lastSuccess: formatSyncRow(lastSuccess),
    };
  }

  const recentRuns = db
    .prepare('SELECT * FROM sync_runs ORDER BY id DESC LIMIT ?')
    .all(historyLimit)
    .map(formatSyncRow);

  const recentActivity = db
    .prepare('SELECT * FROM activity_log ORDER BY id DESC LIMIT ?')
    .all(historyLimit)
    .map((r) => ({ ...r }));

  return { bySource, recentRuns, recentActivity };
}

function formatSyncRow(row) {
  if (!row) return null;
  let meta = {};
  try {
    meta = JSON.parse(row.meta_json || '{}');
  } catch {
    meta = {};
  }
  return {
    id: row.id,
    source: row.source,
    startedAt: row.started_at,
    finishedAt: row.finished_at,
    status: row.status,
    httpStatus: row.http_status,
    addedCount: row.added_count,
    updatedCount: row.updated_count,
    removedCount: row.removed_count,
    errorMessage: row.error_message,
    meta,
  };
}
