import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SECRETS_FILENAME = 'secrets.json';

export function getSecretsPath(dataDir) {
  return path.join(dataDir, SECRETS_FILENAME);
}

/**
 * Redacts sensitive query params, bearer tokens, and any known secret strings.
 */
export function redactSecrets(input, knownSecrets = []) {
  if (input === null || input === undefined) return '';
  let text = String(input);

  for (const secret of knownSecrets) {
    if (secret && typeof secret === 'string' && secret.length >= 6) {
      text = text.split(secret).join('[REDACTED]');
    }
  }

  // Strip sensitive query parameter values like ?key=... or &token=...
  text = text.replace(
    /([?&](?:key|token|secret|apikey|api_key|password|auth|access_token)=)[^&\s'"`)]+/gi,
    '$1[REDACTED]',
  );

  // Strip Authorization / Bearer headers
  text = text.replace(/(Bearer\s+)[A-Za-z0-9._~+/=-]+/gi, '$1[REDACTED]');
  text = text.replace(/(Authorization\s*:\s*)[^\r\n]+/gi, '$1[REDACTED]');

  return text;
}

/**
 * Restricts a secret file to owner-only read/write permissions.
 */
export function hardenFilePermissions(filePath) {
  if (process.platform === 'win32') {
    const user = process.env.USERNAME || os.userInfo().username;
    try {
      execFileSync(
        'icacls',
        [filePath, '/inheritance:r', '/grant:r', `${user}:(R,W)`],
        { stdio: 'pipe', windowsHide: true },
      );
      return { ok: true, method: 'icacls', principal: user };
    } catch (err) {
      return {
        ok: false,
        method: 'icacls',
        warning: redactSecrets(err?.message || 'Failed to apply Windows ACL'),
      };
    }
  }

  try {
    fs.chmodSync(filePath, 0o600);
    return { ok: true, method: 'chmod-0600' };
  } catch (err) {
    return { ok: false, method: 'chmod-0600', warning: String(err?.message || err) };
  }
}

function readSecretsObject(dataDir) {
  const filePath = getSecretsPath(dataDir);
  if (!fs.existsSync(filePath)) return {};
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeSecretsObject(dataDir, obj) {
  fs.mkdirSync(dataDir, { recursive: true });
  const filePath = getSecretsPath(dataDir);
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, `${JSON.stringify(obj, null, 2)}\n`, { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tmpPath, filePath);
  const acl = hardenFilePermissions(filePath);
  return { filePath, acl };
}

export function validateTimetableUrl(url) {
  if (typeof url !== 'string' || !url.trim()) {
    throw new Error('Timetable URL must be a non-empty HTTPS URL.');
  }
  let parsed;
  try {
    parsed = new URL(url.trim());
  } catch {
    throw new Error('Timetable URL is not a valid URL.');
  }
  if (parsed.protocol !== 'https:') {
    throw new Error('Timetable URL must use HTTPS.');
  }
  return parsed.toString();
}

export function setTimetableUrl(dataDir, rawUrl) {
  const normalized = validateTimetableUrl(rawUrl);
  const current = readSecretsObject(dataDir);
  current.windesheim_ical_url = normalized;
  current.updated_at = new Date().toISOString();
  const { acl } = writeSecretsObject(dataDir, current);
  return {
    configured: true,
    ...getTimetableUrlStatus(dataDir),
    acl,
  };
}

/**
 * Internal server-only accessor. Never serialize or return this value to UI/LLM outputs.
 */
export function getTimetableUrlInternal(dataDir) {
  const current = readSecretsObject(dataDir);
  return typeof current.windesheim_ical_url === 'string' && current.windesheim_ical_url.trim()
    ? current.windesheim_ical_url.trim()
    : null;
}

export function getKnownSecretValues(dataDir) {
  const url = getTimetableUrlInternal(dataDir);
  if (!url) return [];
  const list = [url];
  try {
    const parsed = new URL(url);
    for (const [k, v] of parsed.searchParams.entries()) {
      if (['key', 'token', 'secret'].includes(k.toLowerCase()) && v.length >= 6) {
        list.push(v);
      }
    }
  } catch {
    // ignore
  }
  return list;
}

/**
 * Safe status summary suitable for UI, logs, and MCP tool responses.
 */
export function getTimetableUrlStatus(dataDir) {
  const url = getTimetableUrlInternal(dataDir);
  if (!url) {
    return { configured: false, host: null, maskedUrl: null, updatedAt: null };
  }
  const current = readSecretsObject(dataDir);
  let host = null;
  try {
    host = new URL(url).host;
  } catch {
    host = 'invalid';
  }
  return {
    configured: true,
    host,
    maskedUrl: redactSecrets(url),
    updatedAt: current.updated_at || null,
  };
}

/**
 * Reads the Windesheim iCal URL from an existing local Markdown prompt file in memory
 * and migrates it directly into protected local secret storage without logging the key.
 */
export function migrateTimetableUrlFromMarkdown(dataDir, markdownPath) {
  if (!fs.existsSync(markdownPath)) {
    return { migrated: false, reason: 'Source markdown file not found.' };
  }
  const content = fs.readFileSync(markdownPath, 'utf8');
  const match = content.match(/https:\/\/ical\.windesheim\.nl\/[^\s`"'<>]+/i);
  if (!match) {
    return { migrated: false, reason: 'No Windesheim iCal URL found in source file.' };
  }
  const result = setTimetableUrl(dataDir, match[0]);
  return { migrated: true, ...result };
}
