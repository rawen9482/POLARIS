import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { openDatabase } from '../src/core/db.mjs';
import {
  applyTimetableSync,
  getSchedule,
  parseIcalEvents,
  syncWindesheimTimetable,
  updateEventPrepNotes,
} from '../src/core/ical-sync.mjs';
import { setTimetableUrl } from '../src/core/secrets.mjs';
import { getSyncStatus } from '../src/core/sync-log.mjs';

const SAMPLE_ICS = [
  'BEGIN:VCALENDAR',
  'PRODID:-//Microsoft Corporation//Outlook 16.0 MIMEDIR//EN',
  'VERSION:2.0',
  'BEGIN:VTIMEZONE',
  'TZID:Europe/Amsterdam',
  'BEGIN:STANDARD',
  'DTSTART:18350101T000000',
  'TZOFFSETFROM:+0200',
  'TZOFFSETTO:+0100',
  'END:STANDARD',
  'END:VTIMEZONE',
  'BEGIN:VEVENT',
  'UID:ev-winter-1',
  'DTSTART;TZID=Europe/Amsterdam:20270105T090000',
  'DTEND;TZID=Europe/Amsterdam:20270105T110000',
  'SUMMARY:BC1- HI - 2.1 Technisch',
  '  ontwerp ,',
  'LOCATION:AC1.26',
  'DESCRIPTION:Time: 09:00 - 11:00\\n\\nRoom: AC1.26\\n\\nClass: WFHBOICT26.VC\\n\\nTeacher(s): SP Hoeksema',
  'SEQUENCE:1',
  'END:VEVENT',
  'BEGIN:VEVENT',
  'UID:ev-summer-2',
  'DTSTART;TZID=Europe/Amsterdam:20270510T130000',
  'DTEND;TZID=Europe/Amsterdam:20270510T150000',
  'SUMMARY:BC1- Summer Lesson ,',
  'LOCATION:B2.04',
  'SEQUENCE:0',
  'END:VEVENT',
  'BEGIN:VEVENT',
  'UID:ev-holiday-3',
  'DTSTART;VALUE=DATE:20270101',
  'DTEND;VALUE=DATE:20270102',
  'SUMMARY:New Year Holiday',
  'SEQUENCE:0',
  'END:VEVENT',
  'END:VCALENDAR',
].join('\r\n');

test('parseIcalEvents unfolds lines, ignores VTIMEZONE 1835, handles CET/CEST and all-day events', () => {
  const events = parseIcalEvents(SAMPLE_ICS);
  assert.equal(events.length, 3);

  const winter = events.find((e) => e.summary === 'BC1- HI - 2.1 Technisch ontwerp');
  assert.ok(winter.uid.startsWith('evt_'));
  assert.equal(winter.startIso, '2027-01-05T09:00:00+01:00');
  assert.equal(winter.endIso, '2027-01-05T11:00:00+01:00');
  assert.equal(winter.location, 'AC1.26');
  assert.equal(winter.teacher, 'SP Hoeksema');
  assert.equal(winter.classGroup, 'WFHBOICT26.VC');
  assert.equal(winter.isAllDay, false);

  const summer = events.find((e) => e.summary === 'BC1- Summer Lesson');
  assert.equal(summer.startIso, '2027-05-10T13:00:00+02:00');

  const holiday = events.find((e) => e.summary === 'New Year Holiday');
  assert.equal(holiday.isAllDay, true);
  assert.equal(holiday.startIso, '2027-01-01');
});

test('applyTimetableSync is idempotent even when server regenerates random UIDs, preserves prep notes, and soft-removes vanished future events', () => {
  const db = openDatabase('', { memory: true });
  try {
    const events = parseIcalEvents(SAMPLE_ICS);
    const now = new Date('2026-12-19T12:00:00Z');

    const r1 = applyTimetableSync(db, events, { now });
    assert.equal(r1.addedCount, 3);
    assert.equal(r1.updatedCount, 0);

    const winterUid = events.find((e) => e.summary === 'BC1- HI - 2.1 Technisch ontwerp').uid;
    updateEventPrepNotes(db, winterUid, 'Review DP23 test plan');

    // Simulate Windesheim Rooster-v10 regenerating completely different random UIDs on next request
    const rerolledIcs = SAMPLE_ICS
      .replace('UID:ev-winter-1', 'UID:random-uuid-aaa')
      .replace('UID:ev-summer-2', 'UID:random-uuid-bbb')
      .replace('UID:ev-holiday-3', 'UID:random-uuid-ccc');
    const r2 = applyTimetableSync(db, parseIcalEvents(rerolledIcs), { now });
    assert.equal(r2.addedCount, 0);
    assert.equal(r2.updatedCount, 0);
    assert.equal(r2.removedCount, 0);

    // Third sync drops summer lesson and changes winter room -> preserves prep notes
    const modified = events
      .filter((e) => e.summary !== 'BC1- Summer Lesson')
      .map((e) =>
        e.uid === winterUid
          ? { ...e, location: 'AC2.10', contentHash: 'changed-hash', sequence: 2 }
          : e,
      );
    const r3 = applyTimetableSync(db, modified, { now });
    assert.equal(r3.updatedCount, 1);
    assert.equal(r3.removedCount, 1);

    // Holidays hidden by default -> only the 1 remaining timed class appears
    const active = getSchedule(db, { fromDate: '2027-01-01', days: 180 });
    assert.equal(active.length, 1);
    const winter = active.find((e) => e.uid === winterUid);
    assert.equal(winter.location, 'AC2.10');
    assert.equal(winter.userPrepNotes, 'Review DP23 test plan');

    // Opting into holidays brings back the all-day holiday too
    const withHolidays = getSchedule(db, { fromDate: '2027-01-01', days: 180, includeAllDay: true, includeHolidays: true });
    assert.equal(withHolidays.length, 2);
  } finally {
    db.close();
  }
});

test('syncWindesheimTimetable retains cached data on HTTP 401 and never leaks key', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-test-ical-'));
  const db = openDatabase(dir);
  try {
    const secretKey = 'deadbeef-1234-5678-9999-abcdefabcdef';
    setTimetableUrl(dir, `https://ical.windesheim.nl/api/Rooster-v10?culture=en&key=${secretKey}`);

    // Seed initial successful sync
    const okRes = await syncWindesheimTimetable(db, dir, {
      fetchImpl: async () => new Response(SAMPLE_ICS, { status: 200 }),
    });
    assert.equal(okRes.ok, true);
    assert.equal(okRes.addedCount, 3);

    // Simulate HTTP 401 failure
    const errRes = await syncWindesheimTimetable(db, dir, {
      fetchImpl: async () => new Response('Unauthorized', { status: 401 }),
    });
    assert.equal(errRes.ok, false);
    assert.equal(errRes.staleCacheRetained, true);
    assert.equal(errRes.httpStatus, 401);

    // Cached rows remain intact (2 timed classes + 1 holiday)
    assert.equal(getSchedule(db, { fromDate: '2027-01-01', days: 180 }).length, 2);
    assert.equal(getSchedule(db, { fromDate: '2027-01-01', days: 180, includeAllDay: true, includeHolidays: true }).length, 3);

    // Logs do not leak secret key
    const sync = getSyncStatus(db);
    for (const run of sync.recentRuns) {
      assert.ok(!run.errorMessage.includes(secretKey));
    }
  } finally {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
