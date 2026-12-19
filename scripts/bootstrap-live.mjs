import path from 'node:path';
import { getDefaultSchoolRoots, getDefaultWorkspaceRoot, resolveDataDir } from '../src/core/config.mjs';
import { checkIntegrity, createBackup, openDatabase } from '../src/core/db.mjs';
import { syncWindesheimTimetable } from '../src/core/ical-sync.mjs';
import { scanSchoolDocuments } from '../src/core/school-indexer.mjs';
import { getTimetableUrlStatus, migrateTimetableUrlFromMarkdown } from '../src/core/secrets.mjs';
import { getHomeDashboard } from '../src/core/services/dashboard.mjs';
import { discoverWorkspaceProjects } from '../src/core/services/projects.mjs';

const dataDir = resolveDataDir();
const workspaceRoot = getDefaultWorkspaceRoot();
const agentsPath = path.join(workspaceRoot, 'Systemprompt', 'AGENTS.md');

console.log('POLARIS Live Bootstrap');
console.log(`Data dir: ${dataDir}`);

// 1. Migrate Windesheim iCal URL silently if not yet configured
let secretStatus = getTimetableUrlStatus(dataDir);
if (!secretStatus.configured) {
  const mig = migrateTimetableUrlFromMarkdown(dataDir, agentsPath);
  console.log(`Secret migration: migrated=${mig.migrated}, host=${mig.host || 'none'}, aclOk=${mig.acl?.ok ?? false}`);
  secretStatus = getTimetableUrlStatus(dataDir);
} else {
  console.log(`Secret status: already configured (host=${secretStatus.host})`);
}

// 2. Open DB and verify integrity
const db = openDatabase(dataDir);
try {
  const integrity = checkIntegrity(db);
  console.log(`SQLite integrity: ${integrity.ok ? 'OK' : integrity.messages.join('; ')}`);

  // 3. Live Windesheim iCal sync
  const icalRes = await syncWindesheimTimetable(db, dataDir);
  console.log(
    `Windesheim iCal sync: ok=${icalRes.ok}, http=${icalRes.httpStatus}, parsed=${icalRes.totalParsed ?? 0}, +${icalRes.addedCount ?? 0}/~${icalRes.updatedCount ?? 0}/-${icalRes.removedCount ?? 0}${icalRes.error ? `, err=${icalRes.error}` : ''}`,
  );

  // 4. Read-only school document scan & deadline import
  const schoolRes = scanSchoolDocuments(db, { roots: getDefaultSchoolRoots(workspaceRoot) });
  console.log(
    `School docs scan: status=${schoolRes.status}, indexed=${schoolRes.totalIndexed}, deadlines=${schoolRes.deadlinesImported}, dupGroups=${schoolRes.duplicateContentGroups}`,
  );

  // 5. Workspace project discovery
  const projRes = discoverWorkspaceProjects(db, { workspaceRoot });
  console.log(`Workspace projects: discovered=${projRes.discovered}, added=${projRes.added}`);

  // 6. Initial verified SQLite backup
  const bak = await createBackup(db, dataDir, { label: 'initial' });
  console.log(`Initial backup: ${bak.filename} (${bak.sizeBytes} bytes, verified OK)`);

  // 7. Home dashboard summary (redacted)
  const dash = getHomeDashboard(db, dataDir);
  console.log(
    `Dashboard summary (${dash.todayDate}): todayClasses=${dash.todayClasses.length}, upcoming14d=${dash.upcomingClasses.length}, openTasks=${dash.counts.openTasks}, urgent=${dash.urgentTasks.length}, activeProjects=${dash.counts.activeProjects}, schoolDocs=${dash.counts.schoolDocuments}`,
  );
} finally {
  db.close();
}
