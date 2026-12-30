import crypto from 'node:crypto';
import dns from 'node:dns';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

try {
  dns.setDefaultResultOrder('ipv4first');
} catch {
  // ignore
}

import {
  appendAlieMessage,
  createAlieRunner,
  createAlieSession,
  deleteAlieSession,
  getAlieSession,
  listAlieSessions,
  updateAlieSessionConversationId,
} from '../core/alie-bridge.mjs';
import { getDefaultSchoolRoots, getDefaultTineNotesRoot, getDefaultWorkspaceRoot, resolveDataDir } from '../core/config.mjs';
import {
  createMatrixBackup,
  getDefaultMatrixConfig,
  getMatrixStatus,
  proxyMatrixRequest,
  serveElementStaticAsset,
} from '../core/matrix.mjs';
import { createMatrixBotBridge } from '../core/matrix-bot.mjs';
import { scanTineNotes } from '../core/tine-indexer.mjs';
import { checkIntegrity, createBackup, listBackups, openDatabase } from '../core/db.mjs';
import {
  getSchedule,
  getTodayDateInZone,
  syncWindesheimTimetable,
  updateEventPrepNotes,
} from '../core/ical-sync.mjs';
import { scanSchoolDocuments, searchSchoolDocuments } from '../core/school-indexer.mjs';
import { getSafeFileResponseHeaders, resolveSchoolDocFile } from '../core/school-file-serve.mjs';
import { getServerVitals } from '../core/server-vitals.mjs';
import { getSyncthingStatus, listDropFiles, resolveDropDir } from '../core/syncthing-drop.mjs';
import {
  ensureWebApiToken,
  getKnownSecretValues,
  getTimetableUrlStatus,
  redactSecrets,
  setTimetableUrl,
} from '../core/secrets.mjs';
import { getHomeDashboard } from '../core/services/dashboard.mjs';
import {
  getDrivingDashboard,
  getLessonDetail,
  getMockExamDetail,
  getPracticeSet,
  listDrivingMistakes,
  saveLessonProgress,
  searchDrivingContent,
  setTopicConfidence,
  startMockExam,
  submitMockExam,
  submitPracticeAnswer,
} from '../core/services/driving.mjs';
import {
  deleteProject,
  discoverWorkspaceProjects,
  getProject,
  listProjects,
  logProjectDecision,
  upsertProject,
} from '../core/services/projects.mjs';
import { listSchoolResults, upsertSchoolResult } from '../core/services/results.mjs';
import { completeTask, deleteTask, listTasks, upsertTask } from '../core/services/tasks.mjs';
import {
  deleteNote,
  exportSnapshot,
  listMastery,
  listNotes,
  upsertMastery,
  upsertNote,
} from '../core/services/vault.mjs';
import { getSyncStatus, logActivity, pruneAuditHistory } from '../core/sync-log.mjs';

const COOKIE_NAME = 'polaris_session';
const MAX_BODY_BYTES = 1024 * 1024; // 1 MiB

const PWA_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  <rect width="128" height="128" rx="28" fill="#080B12"/>
  <rect x="6" y="6" width="116" height="116" rx="23" fill="none" stroke="rgba(66,200,255,0.45)" stroke-width="3"/>
  <circle cx="64" cy="64" r="42" fill="none" stroke="rgba(66,200,255,0.42)" stroke-width="2.5" stroke-dasharray="9 7"/>
  <path d="M64 16 L73 55 L112 64 L73 73 L64 112 L55 73 L16 64 L55 55 Z" fill="rgba(66,200,255,0.22)" stroke="#42C8FF" stroke-width="3"/>
  <circle cx="64" cy="64" r="9" fill="#080B12" stroke="#42C8FF" stroke-width="3"/>
  <circle cx="64" cy="64" r="4" fill="#FF405C"/>
</svg>`;

const WEB_MANIFEST = JSON.stringify(
  {
    name: 'POLARIS Command Center',
    short_name: 'POLARIS',
    description: 'Personal AI Command Center powered by ALIE — Windesheim HBO-ICT, Python self-study, tasks, and knowledge vault.',
    start_url: '/',
    display: 'standalone',
    background_color: '#080B12',
    theme_color: '#080B12',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any maskable',
      },
    ],
  },
  null,
  2,
);

function parseCliOption(args, name, fallback = null) {
  const prefix = `--${name}=`;
  for (let i = 0; i < args.length; i += 1) {
    if (args[i].startsWith(prefix)) return args[i].slice(prefix.length);
    if (args[i] === `--${name}` && args[i + 1]) return args[i + 1];
  }
  return fallback;
}

function timingSafeEqualStr(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const ba = Buffer.from(a, 'utf8');
  const bb = Buffer.from(b, 'utf8');
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

function safeDecodeUriComponent(raw) {
  try {
    return decodeURIComponent(raw);
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    const decoded = safeDecodeUriComponent(v);
    if (decoded !== null) out[k] = decoded;
  }
  return out;
}

function createLoginRateLimiter({
  maxFailures = 10,
  windowMs = 15 * 60 * 1000,
  maxKeys = 500,
} = {}) {
  const records = new Map(); // key -> { count, resetAt }

  function pruneExpired(now) {
    for (const [k, rec] of records.entries()) {
      if (rec.resetAt <= now) records.delete(k);
    }
    while (records.size > maxKeys) {
      const oldestKey = records.keys().next().value;
      records.delete(oldestKey);
    }
  }

  return {
    check(key, now = Date.now()) {
      const rec = records.get(key);
      if (!rec) return { blocked: false, retryAfterSec: 0 };
      if (rec.resetAt <= now) {
        records.delete(key);
        return { blocked: false, retryAfterSec: 0 };
      }
      if (rec.count >= maxFailures) {
        return { blocked: true, retryAfterSec: Math.max(1, Math.ceil((rec.resetAt - now) / 1000)) };
      }
      return { blocked: false, retryAfterSec: 0 };
    },
    recordFailure(key, now = Date.now()) {
      pruneExpired(now);
      const rec = records.get(key);
      if (!rec || rec.resetAt <= now) {
        records.set(key, { count: 1, resetAt: now + windowMs });
      } else {
        rec.count += 1;
      }
    },
    clear(key) {
      records.delete(key);
    },
  };
}

function signSession(apiToken) {
  return crypto.createHmac('sha256', apiToken).update('polaris-pwa-session-v1').digest('hex');
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error('Request body exceeds 1 MiB limit.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON request body.'));
      }
    });
    req.on('error', reject);
  });
}

function setSecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-src 'self';",
  );
}

function sendJson(res, status, data) {
  setSecurityHeaders(res);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

function loadStaticWebAssets(webDir) {
  const files = {
    html: path.join(webDir, 'public', 'index.html'),
    css: path.join(webDir, 'public', 'styles.css'),
    js: path.join(webDir, 'public', 'app.js'),
  };
  const cache = new Map();

  function getCached(key) {
    const filePath = files[key];
    const st = fs.statSync(filePath);
    const hit = cache.get(key);
    if (hit && hit.mtimeMs === st.mtimeMs && hit.size === st.size) {
      return hit;
    }
    const content = fs.readFileSync(filePath);
    const etag = `W/"${crypto.createHash('sha256').update(content).digest('hex').slice(0, 16)}"`;
    const entry = { mtimeMs: st.mtimeMs, size: st.size, content, etag };
    cache.set(key, entry);
    return entry;
  }

  return {
    html: () => getCached('html'),
    css: () => getCached('css'),
    js: () => getCached('js'),
  };
}

function sendStaticAsset(req, res, contentType, asset) {
  setSecurityHeaders(res);
  const ifNoneMatch = String(req.headers['if-none-match'] || '').trim();
  if (ifNoneMatch && ifNoneMatch === asset.etag) {
    res.writeHead(304, { ETag: asset.etag, 'Cache-Control': 'no-cache' });
    res.end();
    return;
  }
  res.writeHead(200, {
    'Content-Type': contentType,
    ETag: asset.etag,
    'Cache-Control': 'no-cache',
  });
  res.end(asset.content);
}

export function createPolarisWebServer({
  dataDir = resolveDataDir(),
  workspaceRoot = getDefaultWorkspaceRoot(),
  schoolRoots = getDefaultSchoolRoots(workspaceRoot),
  host = '127.0.0.1',
  port = 4310,
  apiToken = null,
  autoSyncHours = 0,
  dailyBackup = false,
  memoryDb = false,
  alieRunner = null,
  loginRateLimit = {},
  matrixConfig = null,
  matrixBotBridge = null,
} = {}) {
  const db = openDatabase(dataDir, { memory: memoryDb });
  const resolvedMatrix = { ...getDefaultMatrixConfig(dataDir), ...(matrixConfig || {}) };
  const tokenInfo = apiToken
    ? { token: apiToken, created: false }
    : ensureWebApiToken(dataDir);
  const expectedToken = tokenInfo.token;
  const expectedCookie = signSession(expectedToken);
  const rateLimiter = createLoginRateLimiter(loginRateLimit);

  const runner =
    alieRunner ||
    createAlieRunner({
      knownSecretsProvider: () => [...getKnownSecretValues(dataDir), expectedToken],
    });

  const botsBridge =
    matrixBotBridge ||
    createMatrixBotBridge({
      homeserverLocalUrl: resolvedMatrix.homeserverLocalUrl,
      botsConfigPath: resolvedMatrix.botsConfigPath || '',
      dataDir: memoryDb ? '' : dataDir,
      knownSecretsProvider: () => [...getKnownSecretValues(dataDir), expectedToken],
    });

  const webDir = path.dirname(fileURLToPath(import.meta.url));
  const assets = loadStaticWebAssets(webDir);

  function isAuthenticated(req) {
    const auth = req.headers.authorization || '';
    if (auth.startsWith('Bearer ')) {
      const provided = auth.slice('Bearer '.length).trim();
      if (timingSafeEqualStr(provided, expectedToken)) return true;
    }
    const cookies = parseCookies(req.headers.cookie);
    if (cookies[COOKIE_NAME] && timingSafeEqualStr(cookies[COOKIE_NAME], expectedCookie)) {
      return true;
    }
    return false;
  }

  function isHttpsRequest(req) {
    return (
      req.headers['x-forwarded-proto'] === 'https' ||
      Boolean(req.socket?.encrypted)
    );
  }

  const server = http.createServer(async (req, res) => {
    try {
      const urlObj = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
      const pathname = urlObj.pathname;
      const method = (req.method || 'GET').toUpperCase();

      // Static PWA assets (no private data exposed; mtime-cached with ETag / 304)
      if (method === 'GET' && pathname === '/') {
        sendStaticAsset(req, res, 'text/html; charset=utf-8', assets.html());
        return;
      }
      if (method === 'GET' && pathname === '/styles.css') {
        sendStaticAsset(req, res, 'text/css; charset=utf-8', assets.css());
        return;
      }
      if (method === 'GET' && pathname === '/app.js') {
        sendStaticAsset(req, res, 'application/javascript; charset=utf-8', assets.js());
        return;
      }
      if (method === 'GET' && pathname === '/manifest.webmanifest') {
        setSecurityHeaders(res);
        res.writeHead(200, { 'Content-Type': 'application/manifest+json; charset=utf-8' });
        res.end(WEB_MANIFEST);
        return;
      }
      if (method === 'GET' && pathname === '/icon.svg') {
        setSecurityHeaders(res);
        res.writeHead(200, { 'Content-Type': 'image/svg+xml' });
        res.end(PWA_ICON_SVG);
        return;
      }

      // Matrix Discovery & Client-Server API reverse proxy (Tailnet HTTPS -> local Tuwunel)
      const requestProto = isHttpsRequest(req) ? 'https' : 'http';
      const requestOrigin = `${requestProto}://${req.headers.host || resolvedMatrix.publicServerName}`;

      if (pathname === '/.well-known/matrix/client') {
        if (method === 'OPTIONS') {
          res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
          });
          res.end();
          return;
        }
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'no-cache',
        });
        res.end(
          JSON.stringify({
            'm.homeserver': {
              base_url: requestOrigin,
            },
          }),
        );
        return;
      }

      if (pathname.startsWith('/_matrix/')) {
        proxyMatrixRequest(req, res, { targetBaseUrl: resolvedMatrix.homeserverLocalUrl });
        return;
      }

      // Official Element Web static client served under /element/
      if ((method === 'GET' || method === 'HEAD') && (pathname === '/element' || pathname.startsWith('/element/'))) {
        serveElementStaticAsset(req, res, {
          elementWebDir: resolvedMatrix.elementWebDir,
          pathname,
          origin: requestOrigin,
          serverName: resolvedMatrix.publicServerName,
        });
        return;
      }

      // Public liveness check & auth endpoints
      if (method === 'GET' && pathname === '/api/ping') {
        const authed = isAuthenticated(req);
        return sendJson(res, 200, {
          ok: true,
          service: 'polaris-web',
          authenticated: authed,
          ...(authed
            ? {
                alieAvailable: runner.getStatus().available,
                matrixBotsAvailable: botsBridge.configured,
              }
            : {}),
        });
      }

      if (method === 'POST' && pathname === '/api/auth/login') {
        const clientKey =
          String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
          req.socket?.remoteAddress ||
          'unknown';
        const limitCheck = rateLimiter.check(clientKey);
        if (limitCheck.blocked) {
          res.setHeader('Retry-After', String(limitCheck.retryAfterSec));
          return sendJson(res, 429, {
            ok: false,
            error: `Too many failed login attempts. Try again in ${limitCheck.retryAfterSec}s.`,
          });
        }

        const body = await readJsonBody(req);
        const supplied = String(body.token || '').trim();
        if (!timingSafeEqualStr(supplied, expectedToken)) {
          rateLimiter.recordFailure(clientKey);
          return sendJson(res, 401, { ok: false, error: 'Invalid access token.' });
        }
        rateLimiter.clear(clientKey);
        const secureFlag = isHttpsRequest(req) ? '; Secure' : '';
        res.setHeader(
          'Set-Cookie',
          `${COOKIE_NAME}=${encodeURIComponent(expectedCookie)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=2592000${secureFlag}`,
        );
        return sendJson(res, 200, {
          ok: true,
          alieAvailable: runner.getStatus().available,
          matrixBotsAvailable: botsBridge.configured,
        });
      }

      if (method === 'POST' && pathname === '/api/auth/logout') {
        res.setHeader('Set-Cookie', `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`);
        return sendJson(res, 200, { ok: true });
      }

      // Everything under /api/* below requires valid Bearer token or session cookie
      if (pathname.startsWith('/api/')) {
        if (!isAuthenticated(req)) {
          return sendJson(res, 401, { ok: false, error: 'Authentication required.' });
        }

        // Health
        if (method === 'GET' && pathname === '/api/health') {
          const integrity = checkIntegrity(db);
          const migrations = db.prepare('SELECT name, applied_at FROM schema_migrations ORDER BY name').all();
          const secretStatus = getTimetableUrlStatus(dataDir);
          const backups = listBackups(dataDir);
          const dashboard = getHomeDashboard(db, dataDir);
          return sendJson(res, 200, {
            ok: integrity.ok,
            integrity,
            migrations,
            timetableSecret: secretStatus,
            counts: dashboard.counts,
            recentBackups: backups.slice(0, 5),
          });
        }

        // Dashboard
        if (method === 'GET' && pathname === '/api/dashboard') {
          const tab = urlObj.searchParams.get('tab') || 'home';
          return sendJson(res, 200, { tab, dashboard: getHomeDashboard(db, dataDir) });
        }

        // Schedule & Timetable
        if (method === 'GET' && pathname === '/api/schedule') {
          const fromDate = urlObj.searchParams.get('fromDate') || getTodayDateInZone();
          const days = Number(urlObj.searchParams.get('days') || 60);
          const includeHolidays = urlObj.searchParams.get('includeHolidays') === 'true';
          const includeAllDay = urlObj.searchParams.get('includeAllDay') === 'true' || includeHolidays;
          const events = getSchedule(db, { fromDate, days, includeAllDay, includeHolidays });
          return sendJson(res, 200, { fromDate, days, events });
        }

        if (method === 'POST' && pathname === '/api/sync/timetable') {
          const result = await syncWindesheimTimetable(db, dataDir);
          return sendJson(res, 200, result);
        }

        const prepMatch = pathname.match(/^\/api\/schedule\/([^/]+)\/notes$/);
        if (method === 'PATCH' && prepMatch) {
          const uid = safeDecodeUriComponent(prepMatch[1]);
          if (uid === null) return sendJson(res, 400, { ok: false, error: 'Invalid URL encoding.' });
          const body = await readJsonBody(req);
          return sendJson(res, 200, updateEventPrepNotes(db, uid, body.notes || ''));
        }

        // School Docs & Results
        if (method === 'POST' && pathname === '/api/sync/school-docs') {
          return sendJson(res, 200, scanSchoolDocuments(db, { roots: schoolRoots }));
        }

        if (method === 'GET' && pathname === '/api/school/docs') {
          return sendJson(
            res,
            200,
            searchSchoolDocuments(db, {
              query: urlObj.searchParams.get('query') || '',
              courseBlock: urlObj.searchParams.get('courseBlock') || '',
              rootName: urlObj.searchParams.get('rootName') || '',
              ext: urlObj.searchParams.get('ext') || '',
              limit: Number(urlObj.searchParams.get('limit') || 60),
              includeBlocks: urlObj.searchParams.get('includeBlocks') !== 'false',
            }),
          );
        }

        const docFileMatch = pathname.match(/^\/api\/school\/docs\/(\d+)\/file$/);
        if (method === 'GET' && docFileMatch) {
          const docId = Number(docFileMatch[1]);
          const row = db
            .prepare('SELECT id, root_name, rel_path, abs_path, filename FROM school_documents WHERE id = ? AND is_missing = 0')
            .get(docId);
          const resolved = resolveSchoolDocFile(row, { schoolRoots });
          if (!resolved.ok) {
            return sendJson(res, resolved.status, { ok: false, error: resolved.error });
          }

          const forceDownload = urlObj.searchParams.get('download') === '1';
          const headers = getSafeFileResponseHeaders(resolved.filename, resolved.sizeBytes, { forceDownload });
          res.writeHead(200, headers);

          const stream = fs.createReadStream(resolved.filePath);
          const cleanup = () => {
            if (!stream.destroyed) stream.destroy();
          };
          res.on('close', cleanup);
          stream.on('error', () => {
            cleanup();
            if (!res.headersSent) {
              sendJson(res, 500, { ok: false, error: 'Failed to read file stream.' });
            } else if (!res.writableEnded) {
              res.end();
            }
          });
          stream.pipe(res);
          return;
        }

        if (method === 'GET' && pathname === '/api/school/results') {
          const results = listSchoolResults(db, {
            category: urlObj.searchParams.get('category') || '',
            courseBlock: urlObj.searchParams.get('courseBlock') || '',
          });
          return sendJson(res, 200, { results });
        }

        if (method === 'POST' && pathname === '/api/school/results') {
          const body = await readJsonBody(req);
          return sendJson(res, 200, { result: upsertSchoolResult(db, body) });
        }

        // Projects
        if (method === 'GET' && pathname === '/api/projects') {
          const status = urlObj.searchParams.get('status') || '';
          return sendJson(res, 200, { projects: listProjects(db, { status }) });
        }

        if (method === 'POST' && pathname === '/api/projects') {
          const body = await readJsonBody(req);
          return sendJson(res, 200, { project: upsertProject(db, body) });
        }

        if (method === 'POST' && pathname === '/api/projects/discover') {
          const resDisc = discoverWorkspaceProjects(db, { workspaceRoot });
          return sendJson(res, 200, { ...resDisc, projects: listProjects(db) });
        }

        const projDetailMatch = pathname.match(/^\/api\/projects\/([^/]+)$/);
        if (method === 'GET' && projDetailMatch) {
          const id = safeDecodeUriComponent(projDetailMatch[1]);
          if (id === null) return sendJson(res, 400, { ok: false, error: 'Invalid URL encoding.' });
          return sendJson(res, 200, { project: getProject(db, id) });
        }

        if (method === 'DELETE' && projDetailMatch) {
          const id = safeDecodeUriComponent(projDetailMatch[1]);
          if (id === null) return sendJson(res, 400, { ok: false, error: 'Invalid URL encoding.' });
          const ignore = urlObj.searchParams.get('ignoreFutureDiscovery') !== 'false';
          return sendJson(res, 200, deleteProject(db, id, { ignoreFutureDiscovery: ignore }));
        }

        const projDecMatch = pathname.match(/^\/api\/projects\/([^/]+)\/decisions$/);
        if (method === 'POST' && projDecMatch) {
          const projectId = safeDecodeUriComponent(projDecMatch[1]);
          if (projectId === null) return sendJson(res, 400, { ok: false, error: 'Invalid URL encoding.' });
          const body = await readJsonBody(req);
          return sendJson(res, 200, { decision: logProjectDecision(db, { ...body, projectId }) });
        }

        // Tasks
        if (method === 'GET' && pathname === '/api/tasks') {
          const tasks = listTasks(db, {
            status: urlObj.searchParams.get('status') || '',
            priority: urlObj.searchParams.get('priority') || '',
            projectId: urlObj.searchParams.get('projectId') || '',
            courseBlock: urlObj.searchParams.get('courseBlock') || '',
            includeDone: urlObj.searchParams.get('includeDone') === 'true',
            limit: Number(urlObj.searchParams.get('limit') || 120),
          });
          return sendJson(res, 200, { tasks });
        }

        if (method === 'POST' && pathname === '/api/tasks') {
          const body = await readJsonBody(req);
          return sendJson(res, 200, { task: upsertTask(db, body) });
        }

        const taskCompMatch = pathname.match(/^\/api\/tasks\/(\d+)\/complete$/);
        if (method === 'POST' && taskCompMatch) {
          return sendJson(res, 200, completeTask(db, Number(taskCompMatch[1])));
        }

        const taskIdMatch = pathname.match(/^\/api\/tasks\/(\d+)$/);
        if (method === 'DELETE' && taskIdMatch) {
          return sendJson(res, 200, deleteTask(db, Number(taskIdMatch[1])));
        }

        // Knowledge Vault & Study Mastery
        if (method === 'GET' && pathname === '/api/vault/notes') {
          const notes = listNotes(db, {
            query: urlObj.searchParams.get('query') || '',
            tag: urlObj.searchParams.get('tag') || '',
            projectId: urlObj.searchParams.get('projectId') || '',
            courseBlock: urlObj.searchParams.get('courseBlock') || '',
            limit: Number(urlObj.searchParams.get('limit') || 60),
          });
          return sendJson(res, 200, { notes });
        }

        if (method === 'POST' && pathname === '/api/vault/notes') {
          const body = await readJsonBody(req);
          return sendJson(res, 200, { note: upsertNote(db, body) });
        }

        const noteIdMatch = pathname.match(/^\/api\/vault\/notes\/(\d+)$/);
        if (method === 'DELETE' && noteIdMatch) {
          return sendJson(res, 200, deleteNote(db, Number(noteIdMatch[1])));
        }

        if (method === 'GET' && pathname === '/api/vault/mastery') {
          const items = listMastery(db, {
            course: urlObj.searchParams.get('course') || '',
            state: urlObj.searchParams.get('state') || '',
          });
          return sendJson(res, 200, { items });
        }

        if (method === 'POST' && pathname === '/api/vault/mastery') {
          const body = await readJsonBody(req);
          return sendJson(res, 200, { item: upsertMastery(db, body) });
        }

        if (method === 'POST' && pathname === '/api/vault/sync-tine') {
          const body = await readJsonBody(req).catch(() => ({}));
          return sendJson(
            res,
            200,
            scanTineNotes(db, {
              notesRoot: getDefaultTineNotesRoot(workspaceRoot),
              includeGuideDocs: Boolean(body?.includeGuideDocs),
            }),
          );
        }

        // POLARIS // RIJBEWIJSACADEMIE (Dutch CBR Category B Theory)
        if (method === 'GET' && pathname === '/api/driving/dashboard') {
          return sendJson(res, 200, getDrivingDashboard(db));
        }

        if (method === 'GET' && pathname === '/api/driving/search') {
          const q = urlObj.searchParams.get('query') || '';
          return sendJson(res, 200, searchDrivingContent(q));
        }

        const drivingLessonMatch = pathname.match(/^\/api\/driving\/lessons\/([^/]+)$/);
        if (drivingLessonMatch) {
          const lessonId = safeDecodeUriComponent(drivingLessonMatch[1]);
          if (lessonId === null) return sendJson(res, 400, { ok: false, error: 'Invalid URL encoding.' });
          if (method === 'GET') {
            return sendJson(res, 200, { lesson: getLessonDetail(db, lessonId) });
          }
          if (method === 'POST') {
            const body = await readJsonBody(req);
            return sendJson(res, 200, saveLessonProgress(db, lessonId, body));
          }
        }

        if (method === 'GET' && pathname === '/api/driving/practice') {
          const excludeRaw = urlObj.searchParams.get('excludeIds') || '';
          const excludeIds = excludeRaw ? excludeRaw.split(',').filter(Boolean) : [];
          return sendJson(
            res,
            200,
            getPracticeSet(db, {
              topicId: urlObj.searchParams.get('topicId') || '',
              lessonId: urlObj.searchParams.get('lessonId') || '',
              difficulty: urlObj.searchParams.get('difficulty') || '',
              mode: urlObj.searchParams.get('mode') || 'practice',
              excludeIds,
              limit: Number(urlObj.searchParams.get('limit') || 10),
            }),
          );
        }

        if (method === 'POST' && pathname === '/api/driving/answer') {
          const body = await readJsonBody(req);
          return sendJson(res, 200, submitPracticeAnswer(db, body));
        }

        if (method === 'POST' && pathname === '/api/driving/confidence') {
          const body = await readJsonBody(req);
          return sendJson(res, 200, { topic: setTopicConfidence(db, body.topicId, body.confidence) });
        }

        if (method === 'GET' && pathname === '/api/driving/mistakes') {
          return sendJson(
            res,
            200,
            {
              mistakes: listDrivingMistakes(db, {
                topicId: urlObj.searchParams.get('topicId') || '',
                unresolvedOnly: urlObj.searchParams.get('unresolvedOnly') === 'true',
                limit: Number(urlObj.searchParams.get('limit') || 60),
              }),
            },
          );
        }

        if (method === 'POST' && pathname === '/api/driving/exam/start') {
          const body = await readJsonBody(req);
          return sendJson(res, 200, { exam: startMockExam(db, body) });
        }

        const drivingExamSubmitMatch = pathname.match(/^\/api\/driving\/exam\/(\d+)\/submit$/);
        if (method === 'POST' && drivingExamSubmitMatch) {
          const body = await readJsonBody(req);
          return sendJson(res, 200, { exam: submitMockExam(db, Number(drivingExamSubmitMatch[1]), body) });
        }

        const drivingExamGetMatch = pathname.match(/^\/api\/driving\/exam\/(\d+)$/);
        if (method === 'GET' && drivingExamGetMatch) {
          return sendJson(res, 200, { exam: getMockExamDetail(db, Number(drivingExamGetMatch[1])) });
        }

        // Sync, Backups, Exports & Timetable URL Secret
        if (method === 'GET' && pathname === '/api/sync/status') {
          const historyLimit = Number(urlObj.searchParams.get('historyLimit') || 20);
          const status = getSyncStatus(db, { historyLimit });
          const backups = listBackups(dataDir);
          const timetableSecret = getTimetableUrlStatus(dataDir);
          return sendJson(res, 200, { ...status, backups, timetableSecret });
        }

        if (method === 'GET' && pathname === '/api/system/vitals') {
          return sendJson(res, 200, { ok: true, vitals: getServerVitals({ dataDir }) });
        }

        if (method === 'GET' && pathname === '/api/matrix/status') {
          const status = await getMatrixStatus(resolvedMatrix);
          return sendJson(res, 200, { ok: true, matrix: { ...status, bots: botsBridge.getStatus() } });
        }

        if (method === 'POST' && pathname === '/api/matrix/dispatch') {
          const body = await readJsonBody(req);
          const result = await botsBridge.dispatch({
            agent: body.agent === 'jaha' ? 'jaha' : 'alie',
            prompt: body.prompt,
            mode: body.mode || 'general',
            label: body.label || '',
            newSession: body.newSession !== false,
          });
          return sendJson(res, result.ok ? 200 : result.configured === false ? 503 : 400, result);
        }

        if (method === 'POST' && pathname === '/api/matrix/backup') {
          const result = await createMatrixBackup(resolvedMatrix);
          logActivity(db, {
            category: 'system',
            action: 'matrix_backup',
            summary: `Created Matrix homeserver backup ${result.filename} (${result.sizeBytes} bytes).`,
            entityType: 'backup',
          });
          return sendJson(res, 200, result);
        }

        if (method === 'GET' && pathname === '/api/system/syncthing') {
          const [syncthing, drop] = await Promise.all([
            getSyncthingStatus(),
            Promise.resolve(listDropFiles({ dropDir: resolveDropDir(), limit: 20 })),
          ]);
          return sendJson(res, 200, { ok: true, syncthing, drop });
        }

        if (method === 'POST' && pathname === '/api/system/backup') {
          const body = await readJsonBody(req);
          const result = await createBackup(db, dataDir, { label: body.label || '' });
          logActivity(db, {
            category: 'system',
            action: 'backup',
            summary: `Created verified SQLite backup ${result.filename} (${result.sizeBytes} bytes).`,
            entityType: 'backup',
          });
          return sendJson(res, 200, result);
        }

        if (method === 'POST' && pathname === '/api/system/export') {
          return sendJson(res, 200, exportSnapshot(db, dataDir));
        }

        if (method === 'POST' && pathname === '/api/system/timetable-url') {
          const body = await readJsonBody(req);
          const saved = setTimetableUrl(dataDir, body.url);
          logActivity(db, {
            category: 'security',
            action: 'update_timetable_secret',
            summary: `Updated Windesheim timetable URL in protected local storage (${saved.host}).`,
            entityType: 'secret',
          });
          return sendJson(res, 200, saved);
        }

        // Embedded ALIE Neural Console (powered by local headless `agy -p`)
        if (method === 'GET' && pathname === '/api/alie/status') {
          return sendJson(res, 200, runner.getStatus());
        }

        if (method === 'GET' && pathname === '/api/alie/sessions') {
          const limit = Number(urlObj.searchParams.get('limit') || 30);
          return sendJson(res, 200, {
            ...runner.getStatus(),
            sessions: listAlieSessions(db, { limit }),
          });
        }

        const alieSessionMatch = pathname.match(/^\/api\/alie\/sessions\/([^/]+)$/);
        if (alieSessionMatch) {
          const sid = safeDecodeUriComponent(alieSessionMatch[1]);
          if (sid === null) return sendJson(res, 400, { ok: false, error: 'Invalid URL encoding.' });
          if (method === 'GET') {
            const session = getAlieSession(db, sid);
            if (!session) return sendJson(res, 404, { ok: false, error: 'ALIE session not found.' });
            return sendJson(res, 200, { ...runner.getStatus(), session });
          }
          if (method === 'DELETE') {
            return sendJson(res, 200, deleteAlieSession(db, sid));
          }
        }

        if (method === 'POST' && pathname === '/api/alie/cancel') {
          return sendJson(res, 200, runner.cancel());
        }

        if (method === 'POST' && pathname === '/api/alie/chat') {
          const body = await readJsonBody(req);
          const prompt = String(body.prompt || '').trim();
          const mode = String(body.mode || 'general');
          if (!prompt) return sendJson(res, 400, { ok: false, error: 'Prompt cannot be empty.' });

          const st = runner.getStatus();
          if (!st.available) {
            return sendJson(res, 503, {
              ok: false,
              error: 'Antigravity CLI (agy) is not available on this server host.',
            });
          }
          if (st.busy) {
            return sendJson(res, 409, {
              ok: false,
              error: 'ALIE is already responding to another prompt. Wait a moment or tap Stop.',
            });
          }

          let session = body.sessionId ? getAlieSession(db, String(body.sessionId)) : null;
          if (!session) {
            session = createAlieSession(db, { title: prompt, mode });
          }
          const userMsg = appendAlieMessage(db, {
            sessionId: session.id,
            role: 'user',
            content: prompt,
          });

          // Stream live Server-Sent Events; keep running even if mobile Safari locks mid-turn
          setSecurityHeaders(res);
          res.writeHead(200, {
            'Content-Type': 'text/event-stream; charset=utf-8',
            'Cache-Control': 'no-cache, no-transform',
            Connection: 'keep-alive',
            'X-Accel-Buffering': 'no',
          });

          const sendSse = (eventName, payload) => {
            if (res.writableEnded || res.destroyed) return;
            res.write(`event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`);
          };

          sendSse('session', {
            sessionId: session.id,
            title: session.title,
            mode: session.mode,
            userMessage: userMsg,
          });

          const heartbeat = setInterval(() => {
            if (!res.writableEnded && !res.destroyed) res.write(': ping\n\n');
          }, 12000);

          try {
            const result = await runner.runTurn({
              sessionId: session.id,
              prompt,
              mode: session.mode,
              conversationId: session.agyConversationId || '',
              onEvent: (ev) => {
                if (ev.type === 'init' && ev.conversationId) {
                  updateAlieSessionConversationId(db, session.id, ev.conversationId);
                  sendSse('init', { conversationId: ev.conversationId });
                } else if (ev.type === 'tool') {
                  sendSse('tool', { toolName: ev.toolName, state: ev.state });
                } else if (ev.type === 'delta') {
                  sendSse('delta', { text: ev.text });
                }
              },
            });

            if (result.conversationId) {
              updateAlieSessionConversationId(db, session.id, result.conversationId);
            }

            const savedMsg = appendAlieMessage(db, {
              sessionId: session.id,
              role: result.ok ? 'assistant' : 'error',
              content: result.ok
                ? result.response || '(Empty response)'
                : result.response
                  ? `${result.response}\n\n[${result.error || 'Stopped'}]`
                  : result.error || 'ALIE could not complete the request.',
              tools: result.tools,
              durationSeconds: result.durationSeconds,
            });

            sendSse('done', {
              ok: result.ok,
              status: result.status,
              sessionId: session.id,
              conversationId: result.conversationId,
              message: savedMsg,
              error: result.error || '',
            });
          } catch (err) {
            const safeErr = redactSecrets(err?.message || String(err), [expectedToken]);
            const savedErr = appendAlieMessage(db, {
              sessionId: session.id,
              role: 'error',
              content: safeErr,
            });
            sendSse('done', {
              ok: false,
              status: 'ERROR',
              sessionId: session.id,
              message: savedErr,
              error: safeErr,
            });
          } finally {
            clearInterval(heartbeat);
            if (!res.writableEnded && !res.destroyed) res.end();
          }
          return;
        }

        return sendJson(res, 404, { ok: false, error: `Unknown API route: ${method} ${pathname}` });
      }

      return sendJson(res, 404, { ok: false, error: 'Not found' });
    } catch (err) {
      const safe = redactSecrets(err?.message || String(err), [expectedToken]);
      return sendJson(res, 400, { ok: false, error: safe });
    }
  });

  // Optional 24/7 background tasks for the always-on Debian laptop server
  const timers = [];
  if (autoSyncHours > 0) {
    const ms = Math.max(autoSyncHours, 1) * 3600 * 1000;
    const t = setInterval(() => {
      syncWindesheimTimetable(db, dataDir)
        .then((res) => {
          if (res && !res.ok) {
            console.error(`[polaris] Scheduled timetable sync failed: ${res.error || 'unknown error'}`);
          }
        })
        .catch((err) => {
          const safe = redactSecrets(err?.message || String(err), [...getKnownSecretValues(dataDir), expectedToken]);
          console.error(`[polaris] Scheduled timetable sync threw: ${safe}`);
        });
    }, ms);
    t.unref();
    timers.push(t);
  }
  if (dailyBackup) {
    const t = setInterval(async () => {
      try {
        pruneAuditHistory(db, { maxSyncRuns: 500, maxActivityLogs: 1000 });
        const result = await createBackup(db, dataDir, { label: 'daily' });
        logActivity(db, {
          category: 'system',
          action: 'daily_backup',
          summary: `Daily verified SQLite backup ${result.filename} (${result.sizeBytes} bytes).`,
          entityType: 'backup',
        });
      } catch (err) {
        const safe = redactSecrets(err?.message || String(err), [...getKnownSecretValues(dataDir), expectedToken]);
        console.error(`[polaris] Scheduled daily backup failed: ${safe}`);
        try {
          logActivity(db, {
            category: 'system',
            action: 'daily_backup_error',
            summary: `Daily backup failed: ${safe}`,
            entityType: 'backup',
          });
        } catch {
          // DB may be closing
        }
      }
    }, 24 * 3600 * 1000);
    t.unref();
    timers.push(t);
  }

  return {
    server,
    db,
    tokenInfo,
    start: () =>
      new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(port, host, () => {
          if (botsBridge.configured) botsBridge.start();
          const addr = server.address();
          resolve({ host: addr.address, port: addr.port, tokenCreated: tokenInfo.created });
        });
      }),
    close: async () => {
      runner.cancel();
      botsBridge.stop();
      for (const t of timers) clearInterval(t);
      await new Promise((resolve) => server.close(() => resolve()));
      db.close();
    },
  };
}

// Run standalone server when executed directly
const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const cliArgs = process.argv.slice(2);
  const dataDir = resolveDataDir(cliArgs);
  const host = parseCliOption(cliArgs, 'host', process.env.POLARIS_HOST || '127.0.0.1');
  const port = Number(parseCliOption(cliArgs, 'port', process.env.POLARIS_PORT || '4310'));
  const autoSyncHours = Number(
    parseCliOption(cliArgs, 'auto-sync-hours', process.env.POLARIS_AUTO_SYNC_HOURS || '0'),
  );
  const dailyBackup = cliArgs.includes('--daily-backup') || process.env.POLARIS_DAILY_BACKUP === 'true';
  const matrixUrl = parseCliOption(cliArgs, 'matrix-url', process.env.POLARIS_MATRIX_URL || null);
  const elementDir = parseCliOption(cliArgs, 'element-dir', process.env.POLARIS_ELEMENT_DIR || null);
  const matrixConfig = {};
  if (matrixUrl) matrixConfig.homeserverLocalUrl = matrixUrl;
  if (elementDir) matrixConfig.elementWebDir = elementDir;

  const instance = createPolarisWebServer({
    dataDir,
    host,
    port,
    autoSyncHours,
    dailyBackup,
    matrixConfig: Object.keys(matrixConfig).length > 0 ? matrixConfig : null,
  });

  const info = await instance.start();
  console.log(`POLARIS Web Server listening on http://${info.host}:${info.port}`);
  console.log(`Data dir: ${dataDir}`);
  if (autoSyncHours > 0) console.log(`Scheduled timetable auto-sync: every ${autoSyncHours}h`);
  if (dailyBackup) console.log('Scheduled daily SQLite backups: enabled');
  if (info.tokenCreated) {
    console.log('Generated new API access token in secrets.json (run `node scripts/manage-remote.mjs show-token` locally to retrieve it).');
  }

  const shutdown = async () => {
    await instance.close();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
