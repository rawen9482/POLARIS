import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getDefaultSchoolRoots } from './config.mjs';
import { buildFtsQuery } from './fts.mjs';
import { formatLocalWallClockIso } from './ical-sync.mjs';
import { logActivity, recordSyncRun } from './sync-log.mjs';

const DUTCH_MONTHS = {
  januari: 1,
  februari: 2,
  maart: 3,
  april: 4,
  mei: 5,
  juni: 6,
  juli: 7,
  augustus: 8,
  september: 9,
  oktober: 10,
  november: 11,
  december: 12,
};

function decodeHtmlEntities(str) {
  if (!str) return '';
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, ' ')
    .trim();
}

function stripHtmlTags(html) {
  return decodeHtmlEntities(
    String(html || '')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<\/(?:p|div|li|tr)>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  );
}

/**
 * Parses Brightspace's Table of Contents.html manifest (preserving canonical order & clean titles).
 */
export function parseBrightspaceToc(html) {
  const entries = new Map();
  if (!html) return { courseTitle: '', entries };

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const courseTitle = titleMatch ? stripHtmlTags(titleMatch[1]) : '';

  // Matches <a target="_blank" href="path" />12. Clean Title</a> OR <a href="path">12. Clean Title</a>
  const linkRegex = /<a\b[^>]*href="([^"]+)"[^>]*\/?>([\s\S]*?)<\/a>/gi;
  let match;
  let fallbackIndex = 0;

  while ((match = linkRegex.exec(html)) !== null) {
    fallbackIndex += 1;
    const rawHref = decodeHtmlEntities(match[1]).replace(/\\/g, '/').replace(/^\.\//, '');
    const rawLabel = stripHtmlTags(match[2]);
    const numMatch = rawLabel.match(/^(\d+)\.\s*(.*)$/);
    const tocOrder = numMatch ? Number.parseInt(numMatch[1], 10) : fallbackIndex;
    const tocTitle = numMatch ? numMatch[2].trim() : rawLabel;

    let decodedHref = rawHref;
    try {
      decodedHref = decodeURIComponent(rawHref);
    } catch {
      // keep raw
    }

    const normKey = decodedHref.toLowerCase();
    if (!entries.has(normKey)) {
      entries.set(normKey, { tocOrder, tocTitle, relHref: decodedHref });
    }
  }

  return { courseTitle, entries };
}

/**
 * Infers course block & Datapunt / KM / Week tags from path, title, and TOC order.
 */
export function inferCourseMetadata(relPath, filename, tocTitle = '', tocOrder = null) {
  const combined = `${relPath} ${filename} ${tocTitle}`;
  const lower = combined.toLowerCase();

  // Extract explicit tags (DP23, KM5, Week 2, etc.)
  const tags = [];
  const dpMatches = combined.match(/\b(?:DP|Datapunt)\s*0*(\d{1,2})\b/gi);
  if (dpMatches) {
    for (const m of dpMatches) {
      const n = m.match(/\d+/)?.[0];
      if (n && !tags.includes(`DP${n}`)) tags.push(`DP${n}`);
    }
  }
  const kmMatch = combined.match(/\bKM\s*(\d+)\b/i);
  if (kmMatch) tags.push(`KM${kmMatch[1]}`);
  const weekMatch = combined.match(/\bWeek\s*(\d+)\b/i);
  if (weekMatch) tags.push(`Week ${weekMatch[1]}`);
  if (/\breader\b/i.test(combined)) tags.push('Reader');
  if (/\b(template|invulformat|sjabloon)\b/i.test(combined)) tags.push('Template');
  if (/\bcasus\b/i.test(combined)) tags.push('Casus');

  // Determine course block
  let courseBlock = 'Algemeen';
  const dpNums = tags.filter((t) => t.startsWith('DP')).map((t) => Number(t.slice(2)));
  const maxDp = dpNums.length > 0 ? Math.max(...dpNums) : null;

  if (
    /\bhi[-_\s]|hardware interfacing|esp32|wachtrijmonitor|waterfontein|schakelingen|mqtt|mca\b|oefenroute|rainbow_led/i.test(
      lower,
    ) ||
    (maxDp !== null && maxDp >= 21 && maxDp <= 25) ||
    (tocOrder !== null && tocOrder >= 174)
  ) {
    courseBlock = 'Hardware Interfacing';
  } else if (
    /infrastructuur|packet\s*tracer|\.pkt$|layer\s*3|subnetting|osi[-_\s]|udp en tcp|ip[-_\s]?plan|datalinklaag|fysieke laag|km5/i.test(
      lower,
    ) ||
    (maxDp !== null && maxDp >= 16 && maxDp <= 20) ||
    (tocOrder !== null && tocOrder >= 129 && tocOrder <= 173)
  ) {
    courseBlock = 'Infrastructuur';
  } else if (
    /organisatieprocessen|procesmodelleren|procesmanagement|knoster|bedrijfskunde|it-besturing|implementatieplan|veranderkundige|walt disney/i.test(
      lower,
    ) ||
    (maxDp !== null && maxDp >= 11 && maxDp <= 15) ||
    (tocOrder !== null && tocOrder >= 98 && tocOrder <= 128)
  ) {
    courseBlock = 'Organisatieprocessen';
  } else if (
    /2\.\s*software|software|programmeren|booleanse|iteratoren|\bsql\b|sdlc|dagprogramma|python_intro|pythonlab|les\d+\.pptx|werkinstructie/i.test(
      lower,
    ) ||
    (maxDp !== null && maxDp >= 6 && maxDp <= 10) ||
    (tocOrder !== null && tocOrder >= 49 && tocOrder <= 97)
  ) {
    courseBlock = 'Software';
  } else if (
    /gebruikersinteractie|persona|customer journey|usability|user stories|pretparkplanner|skelet en surface|strategy scope/i.test(
      lower,
    ) ||
    (maxDp !== null && maxDp >= 1 && maxDp <= 5) ||
    (tocOrder !== null && tocOrder >= 30 && tocOrder <= 48)
  ) {
    courseBlock = 'Gebruikersinteractie';
  } else if (/sb[-_\s]?pl|reflectie|feedback|aias|authenticiteit/i.test(lower)) {
    courseBlock = 'Algemeen / SB-PL';
  }

  return {
    courseBlock,
    inferredTag: tags.join(', '),
  };
}

/**
 * Parses Dutch/numeric deadline text into an ISO timestamp (Europe/Amsterdam) when a real calendar
 * date is present, or returns null for in-class labels like "Tijdens les 3.4".
 */
export function parseDutchDeadline(deadlineText, { academicStartYear = 2026 } = {}) {
  const clean = stripHtmlTags(deadlineText);
  if (!clean) return { dueIso: null, label: '' };

  // Format 1: DD-MM-YYYY [HH:MM]
  const dmy = clean.match(/\b(\d{1,2})-(\d{1,2})-(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
  if (dmy) {
    const day = Number(dmy[1]);
    const month = Number(dmy[2]);
    const year = Number(dmy[3]);
    const hour = dmy[4] ? Number(dmy[4]) : 23;
    const min = dmy[5] ? Number(dmy[5]) : 59;
    return {
      dueIso: formatLocalWallClockIso(year, month, day, hour, min, 0),
      label: clean,
    };
  }

  // Format 2: [DayName] D <dutch-month> [YYYY] [HH:MM uur]
  const monthNames = Object.keys(DUTCH_MONTHS).join('|');
  const dutchRegex = new RegExp(
    `\\b(\\d{1,2})\\s+(${monthNames})(?:\\s+(\\d{4}))?(?:[^\\d]*?(\\d{1,2}):(\\d{2}))?`,
    'i',
  );
  const dm = clean.match(dutchRegex);
  if (dm) {
    const day = Number(dm[1]);
    const month = DUTCH_MONTHS[dm[2].toLowerCase()];
    // Academic year heuristic: Sep–Dec belong to startYear (2026); Jan–Aug belong to startYear + 1 (2027)
    const year = dm[3] ? Number(dm[3]) : month >= 9 ? academicStartYear : academicStartYear + 1;
    const hour = dm[4] ? Number(dm[4]) : 23;
    const min = dm[5] ? Number(dm[5]) : 59;
    return {
      dueIso: formatLocalWallClockIso(year, month, day, hour, min, 0),
      label: clean,
    };
  }

  // In-class / relative deadline (e.g., "Tijdens les 3.4") -> do not invent a date!
  return { dueIso: null, label: clean };
}

/**
 * Parses a Windesheim Brightspace Datapuntenoverzicht HTML table into structured deadline records.
 */
export function parseDatapuntenHtml(html, sourcePath = '') {
  if (!html || !/<table\b/i.test(html)) return [];

  const h2Match = html.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i) || html.match(/<title>([\s\S]*?)<\/title>/i);
  const heading = h2Match ? stripHtmlTags(h2Match[1]) : '';

  let courseBlock = 'Algemeen';
  if (/software/i.test(heading)) courseBlock = 'Software';
  else if (/organisatieprocessen/i.test(heading)) courseBlock = 'Organisatieprocessen';
  else if (/dp16|dp20|infrastructuur/i.test(heading)) courseBlock = 'Infrastructuur';
  else if (/dp21|dp25|hardware/i.test(heading)) courseBlock = 'Hardware Interfacing';
  else if (/gebruikersinteractie|dp1\b/i.test(heading)) courseBlock = 'Gebruikersinteractie';

  const tbodyMatch = html.match(/<tbody[^>]*>([\s\S]*?)<\/tbody>/i);
  const scope = tbodyMatch ? tbodyMatch[1] : html;
  const rows = [...scope.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];
  const deadlines = [];

  for (const row of rows) {
    const cells = [...row[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => stripHtmlTags(m[1]));
    if (cells.length < 2) continue;

    const col0 = cells[0];
    const col1 = cells[1];
    const col2 = cells[2] || '';

    const dpMatch = col0.match(/\b(DP\s*\d{1,2})\b/i);
    if (!dpMatch) continue;

    const dpCode = dpMatch[1].replace(/\s+/g, '').toUpperCase();
    const dpNum = Number(dpCode.slice(2));
    if (courseBlock === 'Algemeen') {
      if (dpNum >= 21 && dpNum <= 25) courseBlock = 'Hardware Interfacing';
      else if (dpNum >= 16 && dpNum <= 20) courseBlock = 'Infrastructuur';
      else if (dpNum >= 11 && dpNum <= 15) courseBlock = 'Organisatieprocessen';
      else if (dpNum >= 6 && dpNum <= 10) courseBlock = 'Software';
      else if (dpNum >= 1 && dpNum <= 5) courseBlock = 'Gebruikersinteractie';
    }

    const parsedDate = parseDutchDeadline(col1);
    const cleanTitle = col0.replace(/\s+/g, ' ').trim();

    deadlines.push({
      externalKey: `dp:${dpCode}`,
      dpCode,
      title: cleanTitle,
      courseBlock,
      dueIso: parsedDate.dueIso,
      deadlineLabel: parsedDate.label,
      notes: col2 ? `${col2} (Bron: ${path.basename(sourcePath)})` : '',
      sourcePath,
    });
  }

  return deadlines;
}

function walkFilesReadOnly(rootDir) {
  const results = [];
  if (!fs.existsSync(rootDir)) return results;

  function visit(dir) {
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === '.git' || entry.name === 'node_modules') continue;
        visit(full);
      } else if (entry.isFile()) {
        results.push(full);
      }
    }
  }

  visit(rootDir);
  return results;
}

function hashFileSync(filePath) {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(buf).digest('hex');
}

/**
 * Scans all configured school roots read-only, indexes files + Brightspace TOC + HTML deadlines.
 */
export function scanSchoolDocuments(db, { roots = getDefaultSchoolRoots() } = {}) {
  const startedAt = new Date().toISOString();
  const nowIso = startedAt;

  // Load Brightspace TOC if present in any root
  const tocByRoot = new Map();
  const rootFreshness = {};

  for (const root of roots) {
    const exists = fs.existsSync(root.path);
    rootFreshness[root.name] = { path: root.path, exists, fileCount: 0, latestMtime: null };
    if (!exists) continue;
    const tocPath = path.join(root.path, 'Table of Contents.html');
    if (fs.existsSync(tocPath)) {
      try {
        const html = fs.readFileSync(tocPath, 'utf8');
        tocByRoot.set(root.name, parseBrightspaceToc(html));
      } catch {
        // non-fatal
      }
    }
  }

  const existingRows = db
    .prepare('SELECT abs_path, root_name, mtime_iso, size_bytes, file_hash, is_missing FROM school_documents')
    .all();
  const existingMap = new Map(existingRows.map((r) => [r.abs_path, r]));

  const upsertDoc = db.prepare(`
    INSERT INTO school_documents (
      abs_path, root_name, rel_path, filename, ext, size_bytes, mtime_iso,
      file_hash, inferred_tag, course_block, toc_order, toc_title, is_missing, indexed_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)
    ON CONFLICT(abs_path) DO UPDATE SET
      root_name = excluded.root_name,
      rel_path = excluded.rel_path,
      filename = excluded.filename,
      ext = excluded.ext,
      size_bytes = excluded.size_bytes,
      mtime_iso = excluded.mtime_iso,
      file_hash = excluded.file_hash,
      inferred_tag = excluded.inferred_tag,
      course_block = excluded.course_block,
      toc_order = excluded.toc_order,
      toc_title = excluded.toc_title,
      is_missing = 0,
      indexed_at = excluded.indexed_at
  `);

  const markMissing = db.prepare('UPDATE school_documents SET is_missing = 1, indexed_at = ? WHERE abs_path = ?');

  const upsertDeadlineTask = db.prepare(`
    INSERT INTO tasks (
      title, status, priority, due_iso, deadline_label, course_block, source, external_key, notes, created_at, updated_at
    ) VALUES (?, 'todo', 'P1', ?, ?, ?, 'brightspace_html', ?, ?, ?, ?)
    ON CONFLICT(external_key) DO UPDATE SET
      title = excluded.title,
      due_iso = COALESCE(excluded.due_iso, tasks.due_iso),
      deadline_label = excluded.deadline_label,
      course_block = excluded.course_block,
      notes = CASE
        WHEN tasks.notes = '' OR (tasks.notes LIKE '%(Bron: %' AND tasks.notes NOT LIKE '%[Resultaat:%') THEN excluded.notes
        ELSE tasks.notes
      END,
      updated_at = excluded.updated_at
  `);

  const seenPaths = new Set();
  const parsedDeadlines = new Map();
  let addedCount = 0;
  let updatedCount = 0;
  let removedCount = 0;
  const warnings = [];

  db.exec('BEGIN');
  try {
    for (const root of roots) {
      if (!fs.existsSync(root.path)) {
        warnings.push(`Root not found: ${root.name}`);
        continue;
      }

      const tocInfo = tocByRoot.get(root.name);
      const files = walkFilesReadOnly(root.path);
      rootFreshness[root.name].fileCount = files.length;

      for (const fullPath of files) {
        const absPath = path.resolve(fullPath);
        seenPaths.add(absPath);

        let st;
        try {
          st = fs.statSync(absPath);
        } catch {
          continue;
        }

        const mtimeIso = st.mtime.toISOString();
        if (!rootFreshness[root.name].latestMtime || mtimeIso > rootFreshness[root.name].latestMtime) {
          rootFreshness[root.name].latestMtime = mtimeIso;
        }

        const relPath = path.relative(root.path, absPath).replace(/\\/g, '/');
        const filename = path.basename(absPath);
        const ext = path.extname(absPath).toLowerCase();

        const tocMatch = tocInfo?.entries.get(relPath.toLowerCase()) || null;
        const tocOrder = tocMatch ? tocMatch.tocOrder : null;
        const tocTitle = tocMatch ? tocMatch.tocTitle : '';
        const { courseBlock, inferredTag } = inferCourseMetadata(relPath, filename, tocTitle, tocOrder);

        const prev = existingMap.get(absPath);
        let fileHash = prev?.file_hash || '';
        const unchanged =
          prev && prev.mtime_iso === mtimeIso && prev.size_bytes === st.size && prev.is_missing === 0 && fileHash;

        if (!unchanged) {
          try {
            fileHash = hashFileSync(absPath);
          } catch {
            fileHash = '';
          }
        }

        upsertDoc.run(
          absPath,
          root.name,
          relPath,
          filename,
          ext,
          st.size,
          mtimeIso,
          fileHash,
          inferredTag,
          courseBlock,
          tocOrder,
          tocTitle,
          nowIso,
        );

        if (!prev) addedCount += 1;
        else if (!unchanged) updatedCount += 1;

        // Parse any Datapuntenoverzicht*.html / Datapunten overzicht*.html deadline tables
        if (ext === '.html' && /datapunten\s*overzicht/i.test(filename)) {
          try {
            const html = fs.readFileSync(absPath, 'utf8');
            const items = parseDatapuntenHtml(html, absPath);
            for (const item of items) {
              // Prefer newer export (Brightspace Mirror over older School Datapunten)
              const existingDl = parsedDeadlines.get(item.externalKey);
              if (!existingDl || root.name === 'Brightspace Mirror') {
                parsedDeadlines.set(item.externalKey, item);
              }
            }
          } catch (e) {
            warnings.push(`Failed parsing HTML deadlines in ${filename}: ${e.message}`);
          }
        }
      }
    }

    for (const prev of existingRows) {
      // Only mark missing if the document's root folder is actually mounted on this host
      const rootAvailable = Boolean(rootFreshness[prev.root_name]?.exists);
      if (rootAvailable && prev.is_missing === 0 && !seenPaths.has(prev.abs_path)) {
        markMissing.run(nowIso, prev.abs_path);
        removedCount += 1;
      }
    }

    // Merge parsed Brightspace deadlines into tasks without clobbering user completion status
    for (const dl of parsedDeadlines.values()) {
      upsertDeadlineTask.run(
        dl.title,
        dl.dueIso,
        dl.deadlineLabel,
        dl.courseBlock,
        dl.externalKey,
        dl.notes,
        nowIso,
        nowIso,
      );
    }

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    recordSyncRun(db, {
      source: 'school_documents',
      startedAt,
      status: 'error',
      errorMessage: err.message,
    });
    throw err;
  }

  const dupRows = db
    .prepare(`
      SELECT file_hash, COUNT(*) as cnt FROM school_documents
      WHERE is_missing = 0 AND file_hash != ''
      GROUP BY file_hash HAVING cnt > 1
    `)
    .all();

  const totalPresent = db
    .prepare('SELECT COUNT(*) as c FROM school_documents WHERE is_missing = 0')
    .get().c;

  const finishedAt = new Date().toISOString();
  const status = warnings.length > 0 ? 'partial' : 'ok';
  recordSyncRun(db, {
    source: 'school_documents',
    startedAt,
    finishedAt,
    status,
    addedCount,
    updatedCount,
    removedCount,
    errorMessage: warnings.join('; '),
    meta: {
      totalIndexed: totalPresent,
      scannedCount: seenPaths.size,
      deadlinesImported: parsedDeadlines.size,
      duplicateContentGroups: dupRows.length,
      roots: rootFreshness,
    },
  });

  logActivity(db, {
    category: 'sync',
    action: 'school_docs_scan',
    summary: `Indexed ${totalPresent} school files (${seenPaths.size} scanned locally) and synced ${parsedDeadlines.size} Datapunt deadlines.`,
    entityType: 'school_documents',
  });

  return {
    ok: true,
    status,
    totalIndexed: totalPresent,
    scannedCount: seenPaths.size,
    addedCount,
    updatedCount,
    removedCount,
    deadlinesImported: parsedDeadlines.size,
    duplicateContentGroups: dupRows.length,
    roots: rootFreshness,
    warnings,
    finishedAt,
  };
}

export function searchSchoolDocuments(
  db,
  { query = '', courseBlock = '', rootName = '', ext = '', limit = 60, offset = 0, includeBlocks = true } = {},
) {
  const safeLimit = Math.min(Math.max(Number(limit) || 60, 1), 200);
  const safeOffset = Math.max(Number(offset) || 0, 0);
  const fts = buildFtsQuery(query);

  let rows;
  if (fts) {
    const clauses = ['d.is_missing = 0', 'school_documents_fts MATCH ?'];
    const params = [fts];
    if (courseBlock) {
      clauses.push('d.course_block = ?');
      params.push(courseBlock);
    }
    if (rootName) {
      clauses.push('d.root_name = ?');
      params.push(rootName);
    }
    if (ext) {
      clauses.push('d.ext = ?');
      params.push(ext.startsWith('.') ? ext.toLowerCase() : `.${ext.toLowerCase()}`);
    }
    params.push(safeLimit, safeOffset);
    rows = db
      .prepare(`
        SELECT d.* FROM school_documents d
        JOIN school_documents_fts f ON f.rowid = d.id
        WHERE ${clauses.join(' AND ')}
        ORDER BY bm25(school_documents_fts), COALESCE(d.toc_order, 999999), d.filename ASC
        LIMIT ? OFFSET ?
      `)
      .all(...params);
  } else {
    const clauses = ['is_missing = 0'];
    const params = [];
    if (courseBlock) {
      clauses.push('course_block = ?');
      params.push(courseBlock);
    }
    if (rootName) {
      clauses.push('root_name = ?');
      params.push(rootName);
    }
    if (ext) {
      clauses.push('ext = ?');
      params.push(ext.startsWith('.') ? ext.toLowerCase() : `.${ext.toLowerCase()}`);
    }
    params.push(safeLimit, safeOffset);
    rows = db
      .prepare(`
        SELECT * FROM school_documents
        WHERE ${clauses.join(' AND ')}
        ORDER BY CASE WHEN toc_order IS NULL THEN 1 ELSE 0 END, toc_order ASC, mtime_iso DESC
        LIMIT ? OFFSET ?
      `)
      .all(...params);
  }

  // Only check duplicate content hashes for the distinct hashes returned in this page
  const pageHashes = [...new Set(rows.map((r) => r.file_hash).filter(Boolean))];
  const dupHashes = new Set();
  if (pageHashes.length > 0) {
    const placeholders = pageHashes.map(() => '?').join(', ');
    const dupRows = db
      .prepare(`
        SELECT file_hash FROM school_documents
        WHERE is_missing = 0 AND file_hash IN (${placeholders})
        GROUP BY file_hash HAVING COUNT(*) > 1
      `)
      .all(...pageHashes);
    for (const d of dupRows) dupHashes.add(d.file_hash);
  }

  const blocks = includeBlocks
    ? db
        .prepare(`
          SELECT course_block, COUNT(*) as count
          FROM school_documents WHERE is_missing = 0
          GROUP BY course_block ORDER BY count DESC
        `)
        .all()
        .map((r) => ({ courseBlock: r.course_block, count: r.count }))
    : [];

  const totalCount = db
    .prepare('SELECT COUNT(*) as count FROM school_documents WHERE is_missing = 0')
    .get().count;

  return {
    totalCount,
    blocks,
    documents: rows.map((r) => ({
      id: r.id,
      absPath: r.abs_path,
      rootName: r.root_name,
      relPath: r.rel_path,
      filename: r.filename,
      ext: r.ext,
      sizeBytes: r.size_bytes,
      mtimeIso: r.mtime_iso,
      inferredTag: r.inferred_tag,
      courseBlock: r.course_block,
      tocOrder: r.toc_order,
      tocTitle: r.toc_title,
      isDuplicateContent: Boolean(r.file_hash && dupHashes.has(r.file_hash)),
    })),
  };
}
