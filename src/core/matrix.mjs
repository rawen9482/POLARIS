import { execFile } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const ELEMENT_MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.ogg': 'audio/ogg',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

const HOP_BY_HOP_HEADERS = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'host',
]);

export function getDefaultMatrixConfig(dataDir, env = process.env) {
  const home = os.homedir();
  return {
    homeserverLocalUrl: env.POLARIS_MATRIX_URL || 'http://127.0.0.1:6167',
    elementWebDir: env.POLARIS_ELEMENT_DIR || path.join(home, '.local', 'share', 'polaris-matrix', 'element-web'),
    matrixConfigPath: env.POLARIS_MATRIX_CONFIG || path.join(home, '.config', 'polaris-matrix', 'tuwunel.toml'),
    matrixDataDir: env.POLARIS_MATRIX_DATA_DIR || path.join(home, '.local', 'share', 'polaris-matrix', 'db'),
    matrixBackupDir: dataDir ? path.join(dataDir, 'backups', 'matrix') : path.join(home, '.local', 'share', 'polaris-matrix', 'backups'),
    publicServerName: env.POLARIS_MATRIX_SERVER_NAME || 'polaris-server.tail4490fc.ts.net',
  };
}

/**
 * Generates Element Web's runtime config.json tailored to the POLARIS dual-color
 * Obsidian / Electric Blue / Crimson visual identity, with E2EE enabled by default
 * and zero third-party telemetry.
 */
export function buildElementConfig({ origin, serverName = 'polaris-server.tail4490fc.ts.net' }) {
  const cleanOrigin = String(origin || `https://${serverName}`).replace(/\/+$/, '');
  return {
    default_server_config: {
      'm.homeserver': {
        base_url: cleanOrigin,
        server_name: serverName,
      },
    },
    brand: 'POLARIS // Element',
    default_theme: 'POLARIS Obsidian',
    disable_custom_urls: false,
    disable_guests: true,
    disable_login_language_selector: false,
    disable_3pid_login: true,
    force_verification: false,
    default_country_code: 'NL',
    show_labs_settings: false,
    enable_presence_by_hs_url: {
      [cleanOrigin]: true,
    },
    e2ee: {
      default: true,
    },
    encryption_allow_unverified_devices: true,
    piwik: false,
    posthog: false,
    bug_report_endpoint_url: null,
    uisi_autorageshake_app: null,
    room_directory: {
      servers: [serverName],
    },
    setting_defaults: {
      theme: 'custom-POLARIS Obsidian',
      'UIFeature.registration': false,
      'UIFeature.passwordReset': false,
      'UIFeature.thirdPartyId': false,
      'UIFeature.shareSocial': false,
      'UIFeature.feedback': false,
      'MessageComposerInput.showStickersButton': false,
      custom_themes: [
        {
          name: 'POLARIS Obsidian',
          is_dark: true,
          colors: {
            'accent-color': '#42C8FF',
            'primary-color': '#EAF2FF',
            'warning-color': '#FF405C',
            'alert': '#FF405C',
            'sidebar-color': '#080B12',
            'roomlist-background-color': '#0C111B',
            'roomlist-text-color': '#EAF2FF',
            'roomlist-text-secondary-color': '#8996AA',
            'roomlist-highlights-color': '#162033',
            'roomlist-separator-color': '#1D293D',
            'timeline-background-color': '#080B12',
            'timeline-text-color': '#EAF2FF',
            'timeline-text-secondary-color': '#8996AA',
            'timeline-highlights-color': '#111722',
            'reaction-row-button-selected-bg-color': '#14324D',
            'menu-selected-color': '#142338',
            'focus-bg-color': '#111722',
            'room-highlight-color': '#42C8FF',
            'other-user-pill-bg-color': '#16253A',
            'togglesw-off-color': '#2B3648',
            'header-panel-text-primary-color': '#EAF2FF',
            'header-panel-text-secondary-color': '#8996AA',
            'primary-content': '#EAF2FF',
            'secondary-content': '#8996AA',
            'tertiary-content': '#66758C',
            'quaternary-content': '#445268',
            'quinary-content': '#222D3F',
            'system': '#111722',
            'background': '#080B12',
            'accent': '#42C8FF',
            'links': '#42C8FF',
            'username-colors': [
              '#42C8FF',
              '#FF405C',
              '#5EEAD4',
              '#60A5FA',
              '#F472B6',
              '#38BDF8',
              '#FB7185',
              '#A78BFA',
            ],
          },
        },
      ],
    },
    features: {
      feature_video_rooms: false,
      feature_element_call_video_rooms: false,
    },
  };
}

function parseSimpleTomlPolicy(configPath) {
  if (!configPath || !fs.existsSync(configPath)) {
    return { configFound: false, federationEnabled: null, registrationEnabled: null, e2eeDefault: null };
  }
  try {
    const raw = fs.readFileSync(configPath, 'utf8');
    let section = 'global';
    let federationEnabled = null;
    let registrationEnabled = null;
    let e2eeDefault = null;

    for (const rawLine of raw.split(/\r?\n/)) {
      const line = rawLine.replace(/#.*$/, '').trim();
      if (!line) continue;
      const secMatch = line.match(/^\[([^\]]+)\]$/);
      if (secMatch) {
        section = secMatch[1].trim();
        continue;
      }
      const kv = line.match(/^([a-zA-Z0-9_]+)\s*=\s*(.+)$/);
      if (!kv) continue;
      const key = kv[1];
      const val = kv[2].trim().replace(/^["']|["']$/g, '');

      if (section === 'global.federation' && key === 'enable') federationEnabled = val === 'true';
      if (section === 'global' && key === 'allow_federation') federationEnabled = val === 'true';
      if (section === 'global.registration' && key === 'enable') registrationEnabled = val === 'true';
      if (section === 'global' && key === 'allow_registration') registrationEnabled = val === 'true';
      if (section === 'global.encryption' && key === 'enabled_by_default_for_room_type') e2eeDefault = val;
    }

    return { configFound: true, federationEnabled, registrationEnabled, e2eeDefault };
  } catch {
    return { configFound: false, federationEnabled: null, registrationEnabled: null, e2eeDefault: null };
  }
}

export function listMatrixBackups(matrixBackupDir) {
  if (!matrixBackupDir || !fs.existsSync(matrixBackupDir)) return [];
  try {
    return fs
      .readdirSync(matrixBackupDir, { withFileTypes: true })
      .filter((d) => d.name.startsWith('matrix-backup-') || /^\d+$/.test(d.name))
      .map((d) => {
        const full = path.join(matrixBackupDir, d.name);
        const st = fs.statSync(full);
        return {
          name: d.name,
          isDir: d.isDirectory(),
          sizeBytes: st.size,
          createdAt: st.mtime.toISOString(),
        };
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}

export async function getMatrixStatus(config) {
  const {
    homeserverLocalUrl,
    elementWebDir,
    matrixConfigPath,
    matrixBackupDir,
    publicServerName,
  } = config;

  const policy = parseSimpleTomlPolicy(matrixConfigPath);
  const elementIndex = elementWebDir ? path.join(elementWebDir, 'index.html') : '';
  const elementInstalled = Boolean(elementIndex && fs.existsSync(elementIndex));
  let elementVersion = null;
  if (elementInstalled) {
    try {
      elementVersion = fs.readFileSync(path.join(elementWebDir, 'version'), 'utf8').trim() || null;
    } catch {
      elementVersion = null;
    }
  }

  let online = false;
  let serverSoftware = null;
  let latestMatrixVersion = null;
  let supportsCrossSigning = false;
  let supportsSlidingSync = false;
  let error = null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2000);
  try {
    const resp = await fetch(`${homeserverLocalUrl.replace(/\/+$/, '')}/_matrix/client/versions`, {
      signal: controller.signal,
    });
    if (resp.ok) {
      const data = await resp.json();
      online = true;
      const versions = Array.isArray(data.versions) ? data.versions : [];
      latestMatrixVersion = versions.length > 0 ? versions[versions.length - 1] : null;
      const unstable = data.unstable_features || {};
      supportsCrossSigning = Boolean(unstable['org.matrix.e2e_cross_signing']);
      supportsSlidingSync = Boolean(
        unstable['org.matrix.simplified_msc3575'] || unstable['org.matrix.msc3575'],
      );
      const sw = data['net.zemos.msc4383.server'];
      if (sw?.name) {
        serverSoftware = `${sw.name}${sw.version ? ` ${sw.version}` : ''}`;
      } else {
        serverSoftware = 'Matrix Homeserver';
      }
    } else {
      error = `HTTP ${resp.status}`;
    }
  } catch (err) {
    error = err?.name === 'AbortError' ? 'Connection timed out' : err?.message || 'Unreachable';
  } finally {
    clearTimeout(timer);
  }

  const backups = listMatrixBackups(matrixBackupDir);

  return {
    online,
    serverSoftware,
    latestMatrixVersion,
    supportsCrossSigning,
    supportsSlidingSync,
    elementInstalled,
    elementVersion,
    serverName: publicServerName,
    publicUrl: `https://${publicServerName}`,
    elementUrl: `https://${publicServerName}/element/`,
    homeserverLocalUrl,
    ...policy,
    backups: backups.slice(0, 10),
    backupCount: backups.length,
    error,
    checkedAt: new Date().toISOString(),
  };
}

/**
 * Creates a timestamped archive backup of the Matrix homeserver data directory
 * and config file (never including plaintext initial-credentials.txt).
 */
export async function createMatrixBackup(
  { matrixDataDir, matrixBackupDir, matrixConfigPath },
  { maxBackups = 7 } = {},
) {
  if (!matrixDataDir || !fs.existsSync(matrixDataDir)) {
    throw new Error(`Matrix data directory not found: ${matrixDataDir}`);
  }
  fs.mkdirSync(matrixBackupDir, { recursive: true, mode: 0o700 });

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `matrix-backup-${stamp}.tar.gz`;
  const targetPath = path.join(matrixBackupDir, filename);

  const tarArgs = ['-czf', targetPath, '-C', path.dirname(matrixDataDir), path.basename(matrixDataDir)];
  if (matrixConfigPath && fs.existsSync(matrixConfigPath)) {
    tarArgs.push('-C', path.dirname(matrixConfigPath), path.basename(matrixConfigPath));
  }

  await execFileAsync('tar', tarArgs, { timeout: 60000 });
  try {
    fs.chmodSync(targetPath, 0o600);
  } catch {
    // Windows chmod fallback
  }

  const st = fs.statSync(targetPath);

  // Prune older tar.gz backups beyond maxBackups
  const archives = fs
    .readdirSync(matrixBackupDir)
    .filter((n) => n.startsWith('matrix-backup-') && n.endsWith('.tar.gz'))
    .sort()
    .reverse();
  for (const old of archives.slice(maxBackups)) {
    try {
      fs.unlinkSync(path.join(matrixBackupDir, old));
    } catch {
      // ignore
    }
  }

  return {
    ok: true,
    filename,
    path: targetPath,
    sizeBytes: st.size,
    createdAt: st.mtime.toISOString(),
  };
}

function getClientIp(req) {
  const xff = String(req.headers['x-forwarded-for'] || '').trim();
  if (xff) {
    const parts = xff.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  const addr = String(req.socket?.remoteAddress || '127.0.0.1');
  return addr.startsWith('::ffff:') ? addr.slice(7) : addr;
}

/**
 * Streams Matrix Client-Server API and media requests transparently to the local
 * homeserver (e.g., Tuwunel on 127.0.0.1:6167) with clean X-Forwarded-For and
 * zero body buffering so large media uploads & long-poll /sync work reliably.
 */
export function proxyMatrixRequest(req, res, { targetBaseUrl }) {
  const target = new URL(targetBaseUrl);
  const transport = target.protocol === 'https:' ? https : http;
  const clientIp = getClientIp(req);

  const outHeaders = {};
  for (const [key, value] of Object.entries(req.headers)) {
    const lower = key.toLowerCase();
    if (HOP_BY_HOP_HEADERS.has(lower)) continue;
    if (value !== undefined) outHeaders[key] = value;
  }
  outHeaders.host = target.host;
  outHeaders['x-forwarded-for'] = clientIp;
  outHeaders['x-forwarded-proto'] =
    req.headers['x-forwarded-proto'] || (req.socket?.encrypted ? 'https' : 'http');

  const proxyReq = transport.request(
    {
      hostname: target.hostname,
      port: target.port || (target.protocol === 'https:' ? 443 : 80),
      method: req.method,
      path: req.url,
      headers: outHeaders,
      timeout: 120000,
    },
    (proxyRes) => {
      const respHeaders = {};
      for (const [k, v] of Object.entries(proxyRes.headers)) {
        if (HOP_BY_HOP_HEADERS.has(k.toLowerCase())) continue;
        if (v !== undefined) respHeaders[k] = v;
      }
      if (!respHeaders['access-control-allow-origin']) {
        respHeaders['access-control-allow-origin'] = '*';
      }
      res.writeHead(proxyRes.statusCode || 502, respHeaders);
      proxyRes.pipe(res);
    },
  );

  proxyReq.on('timeout', () => {
    proxyReq.destroy(new Error('Upstream Matrix homeserver timed out.'));
  });

  proxyReq.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(502, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(
        JSON.stringify({
          errcode: 'M_UNKNOWN',
          error: 'POLARIS Matrix homeserver is currently unavailable.',
        }),
      );
    } else if (!res.writableEnded) {
      res.end();
    }
  });

  req.on('aborted', () => {
    if (!proxyReq.destroyed) proxyReq.destroy();
  });

  req.pipe(proxyReq);
}

/**
 * Serves official Element Web static bundle under /element/* with strict path
 * confinement, dynamic runtime /element/config.json, and WASM-ready same-origin CSP.
 */
export function serveElementStaticAsset(req, res, { elementWebDir, pathname, origin, serverName }) {
  if (pathname === '/element') {
    res.writeHead(302, { Location: '/element/' });
    res.end();
    return true;
  }

  const subPath = pathname.slice('/element/'.length);

  // Dynamic runtime config.json tailored to current origin + POLARIS theme
  if (subPath === 'config.json' || /^config\.[^/]+\.json$/.test(subPath)) {
    const cfg = buildElementConfig({ origin, serverName });
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(JSON.stringify(cfg, null, 2));
    return true;
  }

  if (!elementWebDir || !fs.existsSync(elementWebDir)) {
    res.writeHead(503, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(
      '<!doctype html><html><body style="background:#080B12;color:#EAF2FF;font-family:system-ui;padding:32px;"><h2>Element Web is not installed on this host</h2><p>Deploy the official Element Web release into the configured element-web directory.</p></body></html>',
    );
    return true;
  }

  let decoded;
  try {
    decoded = decodeURIComponent(subPath);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Invalid path encoding.');
    return true;
  }

  if (decoded.includes('\0')) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Invalid path.');
    return true;
  }

  const rootResolved = path.resolve(elementWebDir);
  const relTarget = decoded === '' || decoded.endsWith('/') ? `${decoded}index.html` : decoded;
  const candidate = path.resolve(rootResolved, relTarget);
  const rootPrefix = rootResolved.endsWith(path.sep) ? rootResolved : `${rootResolved}${path.sep}`;

  if (candidate !== rootResolved && !candidate.startsWith(rootPrefix)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden.');
    return true;
  }

  let filePath = candidate;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found.');
    return true;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = ELEMENT_MIME_TYPES[ext] || 'application/octet-stream';
  const isHtml = ext === '.html';
  const isHashed = /bundles\/[^/]+\/|-[0-9a-f]{12,}\./i.test(relTarget) || ext === '.wasm';

  const headers = {
    'Content-Type': contentType,
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'no-referrer',
    'Cache-Control': isHtml ? 'no-cache' : isHashed ? 'public, max-age=31536000, immutable' : 'public, max-age=3600',
  };

  if (isHtml) {
    headers['Content-Security-Policy'] = [
      "default-src 'self'",
      "script-src 'self' 'wasm-unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "media-src 'self' blob:",
      "connect-src 'self'",
      "worker-src 'self' blob:",
      "font-src 'self' data:",
      "frame-ancestors 'self'",
    ].join('; ');
  }

  res.writeHead(200, headers);
  if ((req.method || 'GET').toUpperCase() === 'HEAD') {
    res.end();
    return true;
  }

  const stream = fs.createReadStream(filePath);
  res.on('close', () => {
    if (!stream.destroyed) stream.destroy();
  });
  stream.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Failed to read Element asset.');
    } else if (!res.writableEnded) {
      res.end();
    }
  });
  stream.pipe(res);
  return true;
}
