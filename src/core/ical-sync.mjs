import crypto from 'node:crypto';
import dns from 'node:dns';
import path from 'node:path';

try {
  dns.setDefaultResultOrder('ipv4first');
} catch {
  // ignore if unsupported
}
import { DEFAULT_TIMEZONE } from './config.mjs';
import { getKnownSecretValues, getTimetableUrlInternal, redactSecrets } from './secrets.mjs';
import { logActivity, recordSyncRun } from './sync-log.mjs';

const inFlightTimetableSyncs = new Map();

/**
 * Computes the UTC offset string (e.g., "+01:00" or "+02:00") for an instant in a given IANA zone.
 */
function getZoneOffsetString(date, timeZone = DEFAULT_TIMEZONE) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    timeZoneName: 'longOffset',
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(date);
  const tzPart = parts.find((p) => p.type === 'timeZoneName')?.value || 'GMT+01:00';
  const match = tzPart.match(/GMT([+-]\d{2}:\d{2})/);
  if (match) return match[1];
  if (tzPart === 'GMT' || tzPart === 'UTC') return '+00:00';
  return '+01:00';
}

/**
 * Converts a local wall-clock timestamp in `Europe/Amsterdam` (YYYY, MM, DD, hh, mm, ss)
 * into an RFC 3339 string with accurate CET/CEST offset.
 */
export function formatLocalWallClockIso(year, month, day, hour, minute, second, timeZone = DEFAULT_TIMEZONE) {
  const y = String(year).padStart(4, '0');
  const mo = String(month).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  const h = String(hour).padStart(2, '0');
  const mi = String(minute).padStart(2, '0');
  const s = String(second).padStart(2, '0');

  // Probe UTC instant at the same wall-clock digits, then refine once for DST boundary accuracy.
  const approxUtc = new Date(Date.UTC(year, month - 1, day, hour, minute, second));
  let offset = getZoneOffsetString(approxUtc, timeZone);
  const refined = new Date(`${y}-${mo}-${d}T${h}:${mi}:${s}${offset}`);
  offset = getZoneOffsetString(refined, timeZone);
  return `${y}-${mo}-${d}T${h}:${mi}:${s}${offset}`;
}

/**
 * Returns today's date string (YYYY-MM-DD) in Europe/Amsterdam.
 */
export function getTodayDateInZone(now = new Date(), timeZone = DEFAULT_TIMEZONE) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const y = parts.find((p) => p.type === 'year').value;
  const m = parts.find((p) => p.type === 'month').value;
  const d = parts.find((p) => p.type === 'day').value;
  return `${y}-${m}-${d}`;
}

export function addDaysToDateStr(dateStr, days) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

function unescapeIcalText(val) {
  if (!val) return '';
  return val
    .replace(/\\n/gi, '\n')
    .replace(/\\,/g, ',')
    .replace(/\\;/g, ';')
    .replace(/\\\\/g, '\\')
    .trim();
}

function cleanWindesheimSummary(raw) {
  return unescapeIcalText(raw)
    .replace(/\s*,\s*$/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseIcalDateValue(rawValue, params = '') {
  const value = (rawValue || '').trim();
  const upperParams = (params || '').toUpperCase();

  // All-day date: YYYYMMDD
  const dateOnly = value.match(/^(\d{4})(\d{2})(\d{2})$/);
  if (dateOnly || upperParams.includes('VALUE=DATE')) {
    const m = dateOnly || value.match(/^(\d{4})(\d{2})(\d{2})/);
    if (!m) return null;
    return { iso: `${m[1]}-${m[2]}-${m[3]}`, isAllDay: true };
  }

  // UTC timestamp: YYYYMMDDTHHMMSSZ
  const utcMatch = value.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/i);
  if (utcMatch) {
    const dt = new Date(
      Date.UTC(
        Number(utcMatch[1]),
        Number(utcMatch[2]) - 1,
        Number(utcMatch[3]),
        Number(utcMatch[4]),
        Number(utcMatch[5]),
        Number(utcMatch[6]),
      ),
    );
    // Represent in Europe/Amsterdam local time for consistent day queries
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: DEFAULT_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(dt);
    const get = (t) => Number(parts.find((p) => p.type === t)?.value || 0);
    const h = get('hour') === 24 ? 0 : get('hour');
    return {
      iso: formatLocalWallClockIso(get('year'), get('month'), get('day'), h, get('minute'), get('second')),
      isAllDay: false,
    };
  }

  // Local / TZID timestamp: YYYYMMDDTHHMMSS
  const localMatch = value.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})$/);
  if (localMatch) {
    const tzMatch = params.match(/TZID=([^;:]+)/i);
    const tz = tzMatch ? tzMatch[1].replace(/^"|"$/g, '') : DEFAULT_TIMEZONE;
    let resolvedTz = DEFAULT_TIMEZONE;
    try {
      new Intl.DateTimeFormat('en-GB', { timeZone: tz });
      resolvedTz = tz;
    } catch {
      resolvedTz = DEFAULT_TIMEZONE;
    }
    return {
      iso: formatLocalWallClockIso(
        Number(localMatch[1]),
        Number(localMatch[2]),
        Number(localMatch[3]),
        Number(localMatch[4]),
        Number(localMatch[5]),
        Number(localMatch[6]),
        resolvedTz,
      ),
      isAllDay: false,
    };
  }

  return null;
}

function extractWindesheimMeta(description, location) {
  const desc = unescapeIcalText(description);
  const roomMatch = desc.match(/(?:^|\n)Room\s*:\s*([^\n]+)/i);
  const classMatch = desc.match(/(?:^|\n)Class\s*:\s*([^\n]+)/i);
  const teacherMatch = desc.match(/(?:^|\n)Teacher(?:\(s\))?\s*:\s*([^\n]+)/i);

  return {
    location: unescapeIcalText(location) || (roomMatch ? roomMatch[1].trim() : ''),
    classGroup: classMatch ? classMatch[1].trim() : '',
    teacher: teacherMatch ? teacherMatch[1].trim() : '',
    rawDescription: desc,
  };
}

/**
 * Pure RFC 5545 VEVENT parser (strictly ignores VTIMEZONE / non-VEVENT blocks).
 */
export function parseIcalEvents(icsText) {
  if (typeof icsText !== 'string' || !icsText.includes('BEGIN:VCALENDAR')) {
    throw new Error('Invalid iCalendar payload: missing BEGIN:VCALENDAR.');
  }

  // Unfold RFC 5545 continuation lines (CRLF or LF followed by single space or tab)
  const unfolded = icsText.replace(/\r?\n[ \t]/g, '');
  const lines = unfolded.split(/\r?\n/);

  const events = [];
  const occurrenceCounts = new Map();
  let inEvent = false;
  let current = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === 'BEGIN:VEVENT') {
      inEvent = true;
      current = {};
      continue;
    }
    if (trimmed === 'END:VEVENT') {
      if (inEvent && current && current.UID && current.DTSTART) {
        const start = parseIcalDateValue(current.DTSTART.value, current.DTSTART.params);
        const end = current.DTEND
          ? parseIcalDateValue(current.DTEND.value, current.DTEND.params)
          : start;

        if (start) {
          const meta = extractWindesheimMeta(current.DESCRIPTION?.value || '', current.LOCATION?.value || '');
          const summary = cleanWindesheimSummary(current.SUMMARY?.value || '(Untitled event)');
          const sequence = Number.parseInt(current.SEQUENCE?.value || '0', 10) || 0;
          const lastModified = (current['LAST-MODIFIED']?.value || current.DTSTAMP?.value || '').trim();
          const endIso = end ? end.iso : start.iso;

          // Windesheim Rooster-v10 regenerates random UUIDs on every HTTP request,
          // so derive a deterministic natural identity key from start/end/summary.
          const naturalBase = `${start.iso}|${endIso}|${start.isAllDay ? '1' : '0'}|${summary.toLowerCase()}`;
          const occIdx = occurrenceCounts.get(naturalBase) || 0;
          occurrenceCounts.set(naturalBase, occIdx + 1);
          const uid = `evt_${crypto
            .createHash('sha256')
            .update(`${naturalBase}#${occIdx}`)
            .digest('hex')
            .slice(0, 24)}`;

          const hashSource = [
            uid,
            summary,
            start.iso,
            endIso,
            start.isAllDay ? '1' : '0',
            meta.location,
            meta.teacher,
            meta.classGroup,
            meta.rawDescription,
          ].join('|');

          const contentHash = crypto.createHash('sha256').update(hashSource).digest('hex');

          events.push({
            uid,
            summary,
            startIso: start.iso,
            endIso,
            isAllDay: start.isAllDay,
            location: meta.location,
            teacher: meta.teacher,
            classGroup: meta.classGroup,
            rawDescription: meta.rawDescription,
            sequence,
            lastModified,
            contentHash,
          });
        }
      }
      inEvent = false;
      current = null;
      continue;
    }

    if (!inEvent) continue;

    const colonIdx = line.indexOf(':');
    if (colonIdx <= 0) continue;
    const left = line.slice(0, colonIdx);
    const value = line.slice(colonIdx + 1);
    const semiIdx = left.indexOf(';');
    const propName = (semiIdx >= 0 ? left.slice(0, semiIdx) : left).trim().toUpperCase();
    const params = semiIdx >= 0 ? left.slice(semiIdx) : '';

    current[propName] = { value, params };
  }

  return events;
}

/**
 * Syncs parsed events idempotently into SQLite while preserving user_prep_notes
 * and soft-removing vanished future events.
 */
export function applyTimetableSync(db, events, { now = new Date() } = {}) {
  const nowIso = now.toISOString();
  const todayAmsterdam = getTodayDateInZone(now);

  const existingRows = db
    .prepare('SELECT uid, content_hash, sequence, is_removed, start_iso FROM timetable_events')
    .all();
  const existingMap = new Map(existingRows.map((r) => [r.uid, r]));

  const insertStmt = db.prepare(`
    INSERT INTO timetable_events (
      uid, summary, start_iso, end_iso, is_all_day, location, teacher, class_group,
      raw_description, sequence, last_modified, content_hash, is_removed, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)
  `);

  const updateStmt = db.prepare(`
    UPDATE timetable_events SET
      summary = ?, start_iso = ?, end_iso = ?, is_all_day = ?, location = ?,
      teacher = ?, class_group = ?, raw_description = ?, sequence = ?,
      last_modified = ?, content_hash = ?, is_removed = 0, updated_at = ?
    WHERE uid = ?
  `);

  const softRemoveStmt = db.prepare(`
    UPDATE timetable_events SET is_removed = 1, updated_at = ? WHERE uid = ?
  `);

  const seenUids = new Set();
  let addedCount = 0;
  let updatedCount = 0;
  let removedCount = 0;

  db.exec('BEGIN');
  try {
    for (const ev of events) {
      seenUids.add(ev.uid);
      const prev = existingMap.get(ev.uid);
      if (!prev) {
        insertStmt.run(
          ev.uid,
          ev.summary,
          ev.startIso,
          ev.endIso,
          ev.isAllDay ? 1 : 0,
          ev.location,
          ev.teacher,
          ev.classGroup,
          ev.rawDescription,
          ev.sequence,
          ev.lastModified,
          ev.contentHash,
          nowIso,
        );
        addedCount += 1;
      } else if (
        prev.content_hash !== ev.contentHash ||
        prev.sequence !== ev.sequence ||
        prev.is_removed === 1
      ) {
        updateStmt.run(
          ev.summary,
          ev.startIso,
          ev.endIso,
          ev.isAllDay ? 1 : 0,
          ev.location,
          ev.teacher,
          ev.classGroup,
          ev.rawDescription,
          ev.sequence,
          ev.lastModified,
          ev.contentHash,
          nowIso,
          ev.uid,
        );
        updatedCount += 1;
      }
    }

    // Soft-remove future events missing from a full feed fetch; retain past history
    for (const prev of existingRows) {
      if (prev.is_removed === 0 && !seenUids.has(prev.uid) && prev.start_iso >= todayAmsterdam) {
        softRemoveStmt.run(nowIso, prev.uid);
        removedCount += 1;
      }
    }

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  return {
    totalParsed: events.length,
    addedCount,
    updatedCount,
    removedCount,
  };
}

/**
 * Fetches live Windesheim iCal feed from secret store and updates SQLite with stale-while-error
 * protection and single-flight concurrency deduplication per dataDir.
 */
export async function syncWindesheimTimetable(db, dataDir, { fetchImpl = globalThis.fetch, timeoutMs = 15000 } = {}) {
  const lockKey = path.resolve(dataDir || '.');
  const existingPromise = inFlightTimetableSyncs.get(lockKey);
  if (existingPromise) {
    return existingPromise;
  }

  const runPromise = runTimetableSyncInternal(db, dataDir, { fetchImpl, timeoutMs });
  inFlightTimetableSyncs.set(lockKey, runPromise);
  try {
    return await runPromise;
  } finally {
    if (inFlightTimetableSyncs.get(lockKey) === runPromise) {
      inFlightTimetableSyncs.delete(lockKey);
    }
  }
}

async function runTimetableSyncInternal(db, dataDir, { fetchImpl = globalThis.fetch, timeoutMs = 15000 } = {}) {
  const startedAt = new Date().toISOString();
  const knownSecrets = getKnownSecretValues(dataDir);
  const url = getTimetableUrlInternal(dataDir);

  if (!url) {
    const errorMessage = 'Windesheim timetable URL is not configured in local secret storage.';
    recordSyncRun(
      db,
      { source: 'windesheim_ical', startedAt, status: 'error', errorMessage },
      knownSecrets,
    );
    return { ok: false, staleCacheRetained: true, error: errorMessage };
  }

  let httpStatus = null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let resp;
    try {
      resp = await fetchImpl(url, {
        method: 'GET',
        headers: { Accept: 'text/calendar, text/plain;q=0.9' },
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }

    httpStatus = resp.status;
    if (!resp.ok) {
      const hint =
        httpStatus === 401 || httpStatus === 403
          ? 'Timetable access key may have expired or been revoked. Update it in Sync & System.'
          : `Windesheim timetable server returned HTTP ${httpStatus}.`;
      recordSyncRun(
        db,
        {
          source: 'windesheim_ical',
          startedAt,
          status: 'error',
          httpStatus,
          errorMessage: hint,
        },
        knownSecrets,
      );
      return { ok: false, staleCacheRetained: true, httpStatus, error: hint };
    }

    const body = await resp.text();
    const events = parseIcalEvents(body);
    const counts = applyTimetableSync(db, events);

    const finishedAt = new Date().toISOString();
    recordSyncRun(
      db,
      {
        source: 'windesheim_ical',
        startedAt,
        finishedAt,
        status: 'ok',
        httpStatus,
        addedCount: counts.addedCount,
        updatedCount: counts.updatedCount,
        removedCount: counts.removedCount,
        meta: { totalParsed: counts.totalParsed, byteLength: Buffer.byteLength(body, 'utf8') },
      },
      knownSecrets,
    );

    logActivity(
      db,
      {
        category: 'sync',
        action: 'timetable_sync',
        summary: `Synced Windesheim timetable (${counts.totalParsed} events: +${counts.addedCount} / ~${counts.updatedCount} / -${counts.removedCount}).`,
        entityType: 'timetable',
      },
      knownSecrets,
    );

    return { ok: true, httpStatus, finishedAt, ...counts };
  } catch (err) {
    const causeDetail = err?.cause?.code || err?.cause?.message || '';
    const rawMsg = causeDetail ? `${err?.message || 'fetch failed'} (${causeDetail})` : err?.message || String(err);
    const safeMsg = redactSecrets(rawMsg, knownSecrets);
    recordSyncRun(
      db,
      {
        source: 'windesheim_ical',
        startedAt,
        status: 'error',
        httpStatus,
        errorMessage: safeMsg,
      },
      knownSecrets,
    );
    return { ok: false, staleCacheRetained: true, httpStatus, error: safeMsg };
  }
}

export function getSchedule(
  db,
  {
    fromDate = getTodayDateInZone(),
    days = 60,
    toDate = null,
    includeRemoved = false,
    includeAllDay = false,
    includeHolidays = false,
  } = {},
) {
  const validDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
  const safeFromDate = validDate(fromDate) ? fromDate : getTodayDateInZone();
  const parsedDays = Number(days);
  const safeDays = Number.isFinite(parsedDays) ? Math.min(Math.max(Math.trunc(parsedDays), 1), 365) : 60;
  const endBound = validDate(toDate) ? toDate : addDaysToDateStr(safeFromDate, safeDays);
  const exclusiveNextDay = addDaysToDateStr(endBound, 1);

  const clauses = ['start_iso >= ?', 'start_iso < ?'];
  const params = [safeFromDate, exclusiveNextDay];

  if (!includeRemoved) {
    clauses.push('is_removed = 0');
  }
  if (!includeAllDay && !includeHolidays) {
    clauses.push('is_all_day = 0');
  }
  if (!includeHolidays) {
    clauses.push(
      "LOWER(summary) NOT LIKE '%holiday%'",
      "LOWER(summary) NOT LIKE '%vakantie%'",
      "LOWER(summary) NOT LIKE '%college free%'",
      "LOWER(summary) NOT LIKE '%roostervrij%'",
      "LOWER(summary) NOT IN ('good friday', 'easter', 'liberation day', 'ascension day', 'whitsun', 'king''s day')",
    );
  }

  const rows = db
    .prepare(
      `SELECT * FROM timetable_events WHERE ${clauses.join(' AND ')} ORDER BY start_iso ASC, is_all_day DESC`,
    )
    .all(...params);

  return rows.map((r) => ({
    uid: r.uid,
    summary: r.summary,
    startIso: r.start_iso,
    endIso: r.end_iso,
    isAllDay: Boolean(r.is_all_day),
    location: r.location,
    teacher: r.teacher,
    classGroup: r.class_group,
    rawDescription: r.raw_description,
    isRemoved: Boolean(r.is_removed),
    userPrepNotes: r.user_prep_notes,
    updatedAt: r.updated_at,
  }));
}

export function updateEventPrepNotes(db, uid, notes) {
  const res = db
    .prepare('UPDATE timetable_events SET user_prep_notes = ?, updated_at = ? WHERE uid = ?')
    .run(String(notes || ''), new Date().toISOString(), uid);
  return { updated: res.changes > 0 };
}
