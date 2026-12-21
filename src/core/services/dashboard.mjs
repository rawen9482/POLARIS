import { listBackups } from '../db.mjs';
import { addDaysToDateStr, getSchedule, getTodayDateInZone } from '../ical-sync.mjs';
import { getTimetableUrlStatus } from '../secrets.mjs';
import { getSyncStatus } from '../sync-log.mjs';
import { listProjects } from './projects.mjs';
import { listSchoolResults } from './results.mjs';
import { listTasks } from './tasks.mjs';
import { listMastery } from './vault.mjs';

const STALE_TIMETABLE_HOURS = 6;

export function getHomeDashboard(db, dataDir, { now = new Date() } = {}) {
  const todayDate = getTodayDateInZone(now);
  const lookaheadEnd = addDaysToDateStr(todayDate, 60);

  // Exclude holidays/all-day college-free entries so upcoming classes after a break appear immediately
  const upcomingAll = getSchedule(db, {
    fromDate: todayDate,
    toDate: lookaheadEnd,
    includeRemoved: false,
    includeAllDay: false,
    includeHolidays: false,
  });

  const todayClasses = upcomingAll.filter((ev) => ev.startIso.slice(0, 10) === todayDate);
  const upcomingClasses = upcomingAll.filter((ev) => ev.startIso.slice(0, 10) > todayDate).slice(0, 10);

  const openTasks = listTasks(db, { includeDone: false, limit: 100 });
  const threeWeeksExclusive = addDaysToDateStr(todayDate, 31);
  const urgentTasks = openTasks
    .filter((t) => {
      if (t.status === 'in_progress') return true;
      if (t.priority === 'P1') return true;
      if (t.dueIso && t.dueIso < threeWeeksExclusive) return true;
      if (t.deadlineLabel) return true;
      return false;
    })
    .sort((a, b) => {
      if (a.status === 'in_progress' && b.status !== 'in_progress') return -1;
      if (b.status === 'in_progress' && a.status !== 'in_progress') return 1;
      return 0;
    })
    .slice(0, 12);

  const allProjects = listProjects(db);
  const activeProjects = allProjects.filter((p) => p.status === 'active' || p.status === 'planned');

  const mastery = listMastery(db);
  const inRepairMastery = mastery.filter((m) => m.state === 'In Repair').slice(0, 3);
  const studySnapshot = {
    blindSpots: mastery.filter((m) => m.state === 'Blind Spots').length,
    inRepair: mastery.filter((m) => m.state === 'In Repair').length,
    verified: mastery.filter((m) => m.state === 'Verified').length,
    total: mastery.length,
  };

  const kmResults = listSchoolResults(db, { category: 'kennismeting' });
  const latestKennismeting = kmResults.length > 0 ? kmResults[kmResults.length - 1] : null;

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
    inRepairMastery,
    latestKennismeting,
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
