import fs from 'node:fs';
import path from 'node:path';

const BLOCKED_BASENAMES = new Set([
  'secrets.json',
  'authorized_keys',
  'known_hosts',
  'id_rsa',
  'id_ed25519',
  'id_ecdsa',
  '.env',
]);

const BLOCKED_EXTENSIONS = new Set([
  '.db',
  '.db-wal',
  '.db-shm',
  '.sqlite',
  '.sqlite3',
  '.pem',
  '.key',
  '.pfx',
  '.p12',
]);

const MIME_BY_EXT = {
  '.pdf': { mime: 'application/pdf', disposition: 'inline' },
  '.png': { mime: 'image/png', disposition: 'inline' },
  '.jpg': { mime: 'image/jpeg', disposition: 'inline' },
  '.jpeg': { mime: 'image/jpeg', disposition: 'inline' },
  '.gif': { mime: 'image/gif', disposition: 'inline' },
  '.webp': { mime: 'image/webp', disposition: 'inline' },
  '.txt': { mime: 'text/plain; charset=utf-8', disposition: 'inline' },
  '.md': { mime: 'text/markdown; charset=utf-8', disposition: 'inline' },
  '.csv': { mime: 'text/csv; charset=utf-8', disposition: 'inline' },
  '.json': { mime: 'application/json; charset=utf-8', disposition: 'inline' },
  '.py': { mime: 'text/plain; charset=utf-8', disposition: 'inline' },
  '.sql': { mime: 'text/plain; charset=utf-8', disposition: 'inline' },
  '.js': { mime: 'text/plain; charset=utf-8', disposition: 'inline' },
  '.mjs': { mime: 'text/plain; charset=utf-8', disposition: 'inline' },
  '.mp4': { mime: 'video/mp4', disposition: 'inline' },
  '.mp3': { mime: 'audio/mpeg', disposition: 'inline' },
  '.wav': { mime: 'audio/wav', disposition: 'inline' },
  // Active web content is always forced as attachment + sandbox CSP to prevent XSS on POLARIS origin
  '.html': { mime: 'text/html; charset=utf-8', disposition: 'attachment', sandbox: true },
  '.htm': { mime: 'text/html; charset=utf-8', disposition: 'attachment', sandbox: true },
  '.svg': { mime: 'image/svg+xml', disposition: 'attachment', sandbox: true },
  '.xml': { mime: 'application/xml', disposition: 'attachment', sandbox: true },
  // Office & binary school files: download / iOS Quick Look
  '.docx': {
    mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    disposition: 'attachment',
  },
  '.doc': { mime: 'application/msword', disposition: 'attachment' },
  '.pptx': {
    mime: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    disposition: 'attachment',
  },
  '.ppt': { mime: 'application/vnd.ms-powerpoint', disposition: 'attachment' },
  '.xlsx': {
    mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    disposition: 'attachment',
  },
  '.xls': { mime: 'application/vnd.ms-excel', disposition: 'attachment' },
  '.zip': { mime: 'application/zip', disposition: 'attachment' },
  '.pkt': { mime: 'application/octet-stream', disposition: 'attachment' },
};

function isInsideRoot(targetRealPath, rootRealPath) {
  const normTarget = process.platform === 'win32' ? targetRealPath.toLowerCase() : targetRealPath;
  const normRoot = process.platform === 'win32' ? rootRealPath.toLowerCase() : rootRealPath;
  if (normTarget === normRoot) return false;
  const prefix = normRoot.endsWith(path.sep) ? normRoot : `${normRoot}${path.sep}`;
  return normTarget.startsWith(prefix);
}

function isBlockedFile(filePath) {
  const base = path.basename(filePath).toLowerCase();
  if (base.startsWith('.')) return true;
  if (BLOCKED_BASENAMES.has(base)) return true;
  if (base.includes('secrets.json')) return true;
  const ext = path.extname(base);
  if (BLOCKED_EXTENSIONS.has(ext)) return true;
  if (base.endsWith('.db-wal') || base.endsWith('.db-shm')) return true;
  return false;
}

/**
 * Resolves an indexed school_documents row strictly inside one of the allowed schoolRoots.
 * Supports cross-OS mapping (e.g., rows indexed on Windows served from Debian Linux via Syncthing).
 */
export function resolveSchoolDocFile(doc, { schoolRoots = [] } = {}) {
  if (!doc) {
    return { ok: false, status: 404, error: 'School document not found.' };
  }

  const rawRel = String(doc.rel_path || '').replace(/\0/g, '').replace(/\\/g, '/').trim();
  if (!rawRel || rawRel.startsWith('/') || /^[a-zA-Z]:/.test(rawRel)) {
    return { ok: false, status: 400, error: 'Invalid relative document path.' };
  }
  const relSegments = rawRel.split('/').filter(Boolean);
  if (relSegments.some((s) => s === '..')) {
    return { ok: false, status: 403, error: 'Path traversal is not allowed.' };
  }

  const matchedRoots = schoolRoots.filter((r) => r && r.path && r.name === doc.root_name);
  const candidateRoots = matchedRoots.length > 0 ? matchedRoots : schoolRoots.filter((r) => r && r.path);

  const realRoots = [];
  for (const r of candidateRoots) {
    try {
      realRoots.push(fs.realpathSync(r.path));
    } catch {
      // Root folder not present on this host
    }
  }

  if (realRoots.length === 0) {
    return {
      ok: false,
      status: 404,
      error: `School folder "${doc.root_name || 'School'}" is not synced on this host yet.`,
    };
  }

  const candidatePaths = [];
  for (const rReal of realRoots) {
    candidatePaths.push(path.join(rReal, ...relSegments));
  }
  if (doc.abs_path && typeof doc.abs_path === 'string' && !doc.abs_path.includes('\0')) {
    candidatePaths.push(doc.abs_path);
  }

  for (const candidate of candidatePaths) {
    if (!fs.existsSync(candidate)) continue;
    let realTarget;
    try {
      realTarget = fs.realpathSync(candidate);
    } catch {
      continue;
    }

    const insideAllowed = realRoots.some((rootReal) => isInsideRoot(realTarget, rootReal));
    if (!insideAllowed) {
      return { ok: false, status: 403, error: 'Access denied: file is outside allowed school roots.' };
    }

    if (isBlockedFile(realTarget)) {
      return { ok: false, status: 403, error: 'Access denied: file type is blocked for security.' };
    }

    let stat;
    try {
      stat = fs.statSync(realTarget);
    } catch {
      continue;
    }
    if (!stat.isFile()) {
      return { ok: false, status: 400, error: 'Target path is not a regular file.' };
    }

    return {
      ok: true,
      filePath: realTarget,
      filename: path.basename(realTarget),
      sizeBytes: stat.size,
      mtimeMs: stat.mtimeMs,
    };
  }

  return {
    ok: false,
    status: 404,
    error: `File not found on server disk (${doc.root_name}/${rawRel}). Wait for Syncthing to finish syncing.`,
  };
}

export function getSafeFileResponseHeaders(filename, sizeBytes, { forceDownload = false } = {}) {
  const ext = path.extname(filename).toLowerCase();
  const meta = MIME_BY_EXT[ext] || { mime: 'application/octet-stream', disposition: 'attachment' };
  const dispType = forceDownload ? 'attachment' : meta.disposition;
  const asciiFallback = filename.replace(/[^\x20-\x7E]/g, '_').replace(/["\\]/g, '_');
  const encoded = encodeURIComponent(filename);

  const headers = {
    'Content-Type': meta.mime,
    'Content-Length': String(sizeBytes),
    'Content-Disposition': `${dispType}; filename="${asciiFallback}"; filename*=UTF-8''${encoded}`,
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'private, no-store',
    'Referrer-Policy': 'no-referrer',
  };

  if (meta.sandbox) {
    headers['Content-Security-Policy'] = "sandbox; default-src 'none'";
  }

  return headers;
}
