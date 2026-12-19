import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { openDatabase } from '../src/core/db.mjs';
import {
  parseBrightspaceToc,
  parseDatapuntenHtml,
  parseDutchDeadline,
  scanSchoolDocuments,
  searchSchoolDocuments,
} from '../src/core/school-indexer.mjs';
import { completeTask, listTasks } from '../src/core/services/tasks.mjs';

test('parseDutchDeadline handles DD-MM-YYYY, Dutch months across academic year, and in-class labels', () => {
  const d1 = parseDutchDeadline('25-09-2026');
  assert.equal(d1.dueIso, '2026-09-25T23:59:00+02:00');

  const d2 = parseDutchDeadline('02-11-2026 09:00');
  assert.equal(d2.dueIso, '2026-11-02T09:00:00+01:00');

  const d3 = parseDutchDeadline('Maandag 4 januari<br>09:00 uur');
  assert.equal(d3.dueIso, '2027-01-04T09:00:00+01:00');

  const d4 = parseDutchDeadline('Maandag 14 december 09:00 uur');
  assert.equal(d4.dueIso, '2026-12-14T09:00:00+01:00');

  const d5 = parseDutchDeadline('Tijdens les 3.4');
  assert.equal(d5.dueIso, null);
  assert.equal(d5.label, 'Tijdens les 3.4');
});

test('parseBrightspaceToc extracts order and clean titles', () => {
  const html = `<html><head><title>Basisconcepten ICT 1</title></head><body>
    <p><a target="_blank" href="HI-College-3.3 - MQTT.pdf" />210. HI-College-3.3 - MQTT</a></p>
    <p><a href="oefenroute/index.html">182. ESP32 oefenroute</a></p>
  </body></html>`;
  const toc = parseBrightspaceToc(html);
  assert.equal(toc.courseTitle, 'Basisconcepten ICT 1');
  assert.equal(toc.entries.get('hi-college-3.3 - mqtt.pdf').tocOrder, 210);
  assert.equal(toc.entries.get('oefenroute/index.html').tocTitle, 'ESP32 oefenroute');
});

test('scanSchoolDocuments indexes multi-block Datapuntenoverzicht*.html and preserves completed task status', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-test-school-'));
  const db = openDatabase(dir);
  try {
    const bsDir = path.join(dir, 'Brightspace Mirror');
    fs.mkdirSync(bsDir, { recursive: true });

    fs.writeFileSync(
      path.join(bsDir, 'Table of Contents.html'),
      `<html><title>BC1</title><body><a href="HI-College-3.3 - MQTT.pdf" />210. HI-College-3.3 - MQTT</a></body></html>`,
      'utf8',
    );
    fs.writeFileSync(path.join(bsDir, 'HI-College-3.3 - MQTT.pdf'), 'fake-pdf-mqtt', 'utf8');
    fs.writeFileSync(path.join(bsDir, 'dup-copy.pdf'), 'fake-pdf-mqtt', 'utf8');

    const dpHtml1 = `<html><body><h2>Deadlines DP16 t/m DP20</h2><table><tbody>
      <tr><td><strong>DP18</strong> — IP-plan</td><td>02-11-2026 09:00</td><td>Inleveren in ANS</td></tr>
    </tbody></table></body></html>`;
    const dpHtml2 = `<html><body><h2>Deadlines DP21 t/m DP25</h2><table><tbody>
      <tr><td><strong>DP23</strong> — TO &amp; Testplan</td><td>Maandag 4 januari<br>09:00 uur</td><td>Inleveropdracht</td></tr>
      <tr><td><strong>DP25</strong> — Eindoplevering</td><td>Tijdens les 3.4</td><td>Presenteren tijdens les 3.4</td></tr>
    </tbody></table></body></html>`;

    fs.writeFileSync(path.join(bsDir, 'Datapuntenoverzicht.html'), dpHtml1, 'utf8');
    fs.writeFileSync(path.join(bsDir, 'Datapuntenoverzicht - Copy.html'), dpHtml2, 'utf8');

    const res = scanSchoolDocuments(db, { roots: [{ name: 'Brightspace Mirror', path: bsDir }] });
    assert.equal(res.totalIndexed, 5);
    assert.equal(res.deadlinesImported, 3);
    assert.equal(res.duplicateContentGroups, 1);

    const tasks = listTasks(db, { includeDone: true });
    const dp23 = tasks.find((t) => t.externalKey === 'dp:DP23');
    assert.ok(dp23);
    assert.equal(dp23.dueIso, '2027-01-04T09:00:00+01:00');
    assert.equal(dp23.courseBlock, 'Hardware Interfacing');

    // Mark DP18 done, then re-scan -> must preserve 'done' status!
    const dp18 = tasks.find((t) => t.externalKey === 'dp:DP18');
    completeTask(db, dp18.id);
    scanSchoolDocuments(db, { roots: [{ name: 'Brightspace Mirror', path: bsDir }] });
    const dp18After = listTasks(db, { includeDone: true }).find((t) => t.externalKey === 'dp:DP18');
    assert.equal(dp18After.status, 'done');

    // Verify FTS5 search finds MQTT doc
    const found = searchSchoolDocuments(db, { query: 'MQTT' });
    assert.equal(found.documents.length, 1);
    assert.equal(found.documents[0].tocOrder, 210);
    assert.equal(found.documents[0].isDuplicateContent, true);

    // Re-scanning on a remote host where roots are NOT mounted must preserve cached docs!
    const remoteScan = scanSchoolDocuments(db, {
      roots: [{ name: 'Brightspace Mirror', path: path.join(dir, 'does-not-exist-on-linux') }],
    });
    assert.equal(remoteScan.removedCount, 0);
    assert.equal(remoteScan.totalIndexed, 5);
  } finally {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('parseDatapuntenHtml parses multiple rows cleanly', () => {
  const items = parseDatapuntenHtml(
    `<h2>Deadlines Software</h2><table><tbody><tr><td><strong>DP6</strong> — Requirements</td><td>25-09-2026</td><td>ANS</td></tr></tbody></table>`,
    'Datapunten overzicht.html',
  );
  assert.equal(items.length, 1);
  assert.equal(items[0].dpCode, 'DP6');
  assert.equal(items[0].courseBlock, 'Software');
});
