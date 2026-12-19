import { listBackups } from '../db.mjs';
import { addDaysToDateStr, getSchedule, getTodayDateInZone } from '../ical-sync.mjs';
import { getTimetableUrlStatus } from '../secrets.mjs';
import { getSyncStatus } from '../sync-log.mjs';
import { listProjects } from './projects.mjs';
import { listTasks } from './tasks.mjs';
import { listMastery } from './vault.mjs';

const STALE_TIMETABLE_HOURS = 6;

export function getHomeDashboard(db, dataDir, { now = new Date() } = {}) {
  const todayDate = getTodayDateInZone(now);
  const nextWeekEnd = addDaysToDateStr(todayDate, 14);

  const upcomingAll = getSchedule(db, {
    fromDate: todayDate,
    toDate: nextWeekEnd,
    includeRemoved: false,
    includeAllDay: true,
  });

  const todayClasses = upcomingAll.filter((ev) => ev.startIso.slice(0, 10) === todayDate);
  const upcomingClasses = upcomingAll.filter((ev) => ev.startIso.slice(0, 10) > todayDate).slice(0, 12);

  const openTasks = listTasks(db, { includeDone: false, limit: 100 });
  const twoWeeksAhead = `${addDaysToDateStr(todayDate, 21)}T23:59:59+99:99`;
  const urgentTasks = openTasks
    .filter((t) => {
      if (t.priority === 'P1') return true;
      if (t.dueIso && t.dueIso <= twoWeeksAhead) return true;
      if (t.deadlineLabel) return true;
      return false;
    })
    .slice(0, 12);

  const allProjects = listProjects(db);
  const activeProjects = allProjects.filter((p) => p.status === 'active' || p.status === 'planned');

  const mastery = listMastery(db);
  const studySnapshot = {
    blindSpots: mastery.filter((m) => m.state === 'Blind Spots').length,
    inRepair: mastery.filter((m) => m.state === 'In Repair').length,
    verified: mastery.filter((m) => m.state === 'Verified').length,
    total: mastery.length,
  };

  const syncStatus = getSyncStatus(db, { historyLimit: 10 });
  const timetableSync = syncStatus.bySource.windesheim_ical || { latest: null, lastSuccess: null };
  const schoolSync = syncStatus.bySource.school_documents || { latest: null, lastSuccess: null };
  const secretStatus = getTimetableUrlStatus(dataDir);

  let timetableStale = true;
  if (timetableSync.lastSuccess?.finishedAt) {
    const ageHours = (now.getTime() - new Date(timetableSync.lastSuccess.finishedAt).getTime()) / 3600000;
    timetableStale = ageHours > STALE_TIMETABLE_HOURS;
  }

  const counts = {
    timetableEvents: db.prepare('SELECT COUNT(*) as c FROM timetable_events WHERE is_removed = 0').get().c,
    schoolDocuments: db.prepare('SELECT COUNT(*) as c FROM school_documents WHERE is_missing = 0').get().c,
    openTasks: openTasks.length,
    activeProjects: activeProjects.length,
    notes: db.prepare('SELECT COUNT(*) as c FROM knowledge_notes').get().c,
    backups: listBackups(dataDir).length,
  };

  return {
    todayDate,
    timeZone: 'Europe/Amsterdam',
    todayClasses,
    upcomingClasses,
    urgentTasks,
    activeProjects,
    studySnapshot,
    syncHealth: {
      timetableConfigured: secretStatus.configured,
      timetableHost: secretStatus.host,
      timetableStale,
      timetableLatest: timetableSync.latest,
      timetableLastSuccess: timetableSync.lastSuccess,
      schoolDocsLatest: schoolSync.latest,
      schoolDocsLastSuccess: schoolSync.lastSuccess,
    },
    counts,
  };
}
