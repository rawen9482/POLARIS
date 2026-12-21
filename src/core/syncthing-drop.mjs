import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BLOCKED_NAME_PATTERNS = [
  /^secrets\.json$/i,
  /^polaris\.db(-wal|-shm)?$/i,
  /^id_(rsa|ed25519|ecdsa)/i,
  /\.pem$/i,
  /\.key$/i,
  /^\.env(\..+)?$/i,
];

export function resolveDropDir({ customDir = process.env.POLARIS_DROP_DIR || '' } = {}) {
  if (customDir) return path.resolve(customDir);
  if (process.platform === 'win32') {
    return path.join(os.homedir(), 'Documents', 'POLARIS-Drop');
  }
  const homeDrop = path.join(os.homedir(), 'POLARIS-Drop');
  if (fs.existsSync(homeDrop)) return homeDrop;
  return path.join(os.homedir(), 'Sync', 'POLARIS-Drop');
}

function isBlockedSecretFile(filename) {
  return BLOCKED_NAME_PATTERNS.some((re) => re.test(filename));
}

function sanitizeSubdir(subdir) {
  if (!subdir) return '';
  const cleaned = String(subdir)
    .replace(/\\/g, '/')
    .split('/')
    .map((p) => p.trim())
    .filter((p) => p && p !== '.' && p !== '..' && !p.includes(':'));
  return cleaned.join(path.sep);
}

/**
 * Safely copies (never moves or deletes) a regular file into the Syncthing POLARIS-Drop folder.
 * Refuses known secret/key/database files.
 */
export function transferFileToDrop(srcPath, { dropDir = resolveDropDir(), subdir = '', overwrite = true } = {}) {
  if (!srcPath || typeof srcPath !== 'string') {
    throw new Error('Source file path is required.');
  }
  const absSrc = path.resolve(srcPath);
  if (!fs.existsSync(absSrc)) {
    throw new Error(`Source file not found: ${absSrc}`);
  }
  const st = fs.statSync(absSrc);
  if (!st.isFile()) {
    throw new Error(`Source path must be a regular file (not a directory): ${absSrc}`);
  }

  const filename = path.basename(absSrc);
  if (isBlockedSecretFile(filename)) {
    throw new Error(`Refusing to transfer sensitive/database file "${filename}" over Syncthing.`);
  }

  const safeSub = sanitizeSubdir(subdir);
  const destDir = safeSub ? path.join(dropDir, safeSub) : dropDir;
  fs.mkdirSync(destDir, { recursive: true });

  const destPath = path.join(destDir, filename);
  if (fs.existsSync(destPath) && !overwrite) {
    throw new Error(`Destination file already exists: ${destPath}`);
  }

  fs.copyFileSync(absSrc, destPath);
  const buf = fs.readFileSync(destPath);
  const sha256 = crypto.createHash('sha256').update(buf).digest('hex');

  return {
    ok: true,
    filename,
    sourcePath: absSrc,
    destPath,
    dropDir,
    sizeBytes: st.size,
    sha256,
    transferredAt: new Date().toISOString(),
  };
}

/**
 * Lists files currently staged inside the Syncthing POLARIS-Drop folder (newest first).
 */
export function listDropFiles({ dropDir = resolveDropDir(), limit = 40 } = {}) {
  if (!fs.existsSync(dropDir)) {
    return { dropDir, exists: false, files: [] };
  }
  const files = [];

  function walk(dir, relPrefix = '') {
    let entries = [];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry.name.startsWith('.st')) continue; // skip Syncthing internal markers
      const full = path.join(dir, entry.name);
      const rel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        walk(full, rel);
      } else if (entry.isFile()) {
        try {
          const st = fs.statSync(full);
          files.push({
            relPath: rel,
            filename: entry.name,
            sizeBytes: st.size,
            modifiedAt: st.mtime.toISOString(),
          });
        } catch {
          // ignore unreadable entry
        }
      }
    }
  }

  walk(dropDir);
  files.sort((a, b) => Date.parse(b.modifiedAt) - Date.parse(a.modifiedAt));
  return { dropDir, exists: true, files: files.slice(0, limit) };
}

/**
 * Queries Syncthing's local REST API (optional — returns clean status if unconfigured).
 */
export async function getSyncthingStatus({
  apiUrl = process.env.POLARIS_SYNCTHING_URL || 'http://127.0.0.1:8384',
  apiKey = process.env.POLARIS_SYNCTHING_API_KEY || '',
  timeoutMs = 2000,
} = {}) {
  if (!apiKey) {
    return { configured: false, reachable: false, peers: [] };
  }
  const base = apiUrl.replace(/\/+$/, '');
  const headers = { 'X-API-Key': apiKey };
  try {
    const [statusResp, connResp, cfgResp] = await Promise.all([
      fetch(`${base}/rest/system/status`, { headers, signal: AbortSignal.timeout(timeoutMs) }),
      fetch(`${base}/rest/system/connections`, { headers, signal: AbortSignal.timeout(timeoutMs) }),
      fetch(`${base}/rest/config/devices`, { headers, signal: AbortSignal.timeout(timeoutMs) }),
    ]);
    if (!statusResp.ok || !connResp.ok) {
      return { configured: true, reachable: false, peers: [], error: `HTTP ${statusResp.status}/${connResp.status}` };
    }
    const sys = await statusResp.json();
    const conns = await connResp.json();
    const devices = cfgResp.ok ? await cfgResp.json() : [];
    const nameMap = new Map(devices.map((d) => [d.deviceID, d.name || d.deviceID.slice(0, 7)]));

    const peers = Object.entries(conns.connections || {})
      .filter(([id]) => id !== sys.myID)
      .map(([id, info]) => ({
        deviceIdShort: id.slice(0, 7),
        name: nameMap.get(id) || id.slice(0, 7),
        connected: Boolean(info.connected),
        address: info.address || '',
      }));

    return {
      configured: true,
      reachable: true,
      myIdShort: sys.myID ? sys.myID.slice(0, 7) : '',
      peers,
    };
  } catch (err) {
    return {
      configured: true,
      reachable: false,
      peers: [],
      error: err?.message || 'Syncthing API unreachable',
    };
  }
}
