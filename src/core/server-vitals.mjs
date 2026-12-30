import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';

let cachedOsName = null;

function checkUserServices(units) {
  const outMap = Object.fromEntries(units.map((u) => [u, 'n/a']));
  if (process.platform !== 'linux') return outMap;
  try {
    const out = execFileSync('systemctl', ['--user', 'is-active', ...units], {
      encoding: 'utf8',
      timeout: 1500,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const lines = out.trim().split(/\r?\n/);
    units.forEach((u, idx) => {
      outMap[u] = (lines[idx] || 'unknown').trim() || 'unknown';
    });
    return outMap;
  } catch (err) {
    // `systemctl is-active` exits non-zero if ANY unit is inactive, while still printing 1 status line per unit.
    const stdout = String(err?.stdout || '').trim();
    if (stdout) {
      const lines = stdout.split(/\r?\n/);
      units.forEach((u, idx) => {
        outMap[u] = (lines[idx] || 'inactive').trim() || 'inactive';
      });
      return outMap;
    }
    for (const u of units) outMap[u] = 'inactive';
    return outMap;
  }
}

function readOsRelease() {
  if (cachedOsName) return cachedOsName;
  if (process.platform === 'linux' && fs.existsSync('/etc/os-release')) {
    try {
      const content = fs.readFileSync('/etc/os-release', 'utf8');
      const m = content.match(/^PRETTY_NAME="([^"]+)"/m) || content.match(/^PRETTY_NAME=(.+)$/m);
      if (m) {
        cachedOsName = m[1].trim();
        return cachedOsName;
      }
    } catch {
      // fall through
    }
  }
  cachedOsName = `${os.type()} ${os.release()}`;
  return cachedOsName;
}

function readDiskStats(targetPath) {
  if (typeof fs.statfsSync !== 'function') return null;
  try {
    const st = fs.statfsSync(targetPath);
    const totalBytes = Number(st.bsize) * Number(st.blocks);
    const freeBytes = Number(st.bsize) * Number(st.bavail);
    return {
      totalBytes,
      freeBytes,
      usedBytes: Math.max(0, totalBytes - freeBytes),
    };
  } catch {
    return null;
  }
}

/**
 * Returns real, live host vitals (zero fabricated telemetry).
 * Uses a single batched systemctl call on Linux to minimize process spawns.
 */
export function getServerVitals({ dataDir = process.cwd() } = {}) {
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  const usedMem = Math.max(0, totalMem - freeMem);
  const load = os.loadavg().map((n) => Number(n.toFixed(2)));
  const disk = readDiskStats(fs.existsSync(dataDir) ? dataDir : os.homedir());

  let services = null;
  if (process.platform === 'linux') {
    const statuses = checkUserServices([
      'polaris-web.service',
      'polaris-matrix.service',
      'syncthing.service',
      'antigravity-cli-daemon.service',
    ]);
    services = {
      polarisWeb: statuses['polaris-web.service'],
      polarisMatrix: statuses['polaris-matrix.service'],
      syncthing: statuses['syncthing.service'],
      alieDaemon: statuses['antigravity-cli-daemon.service'],
    };
  }

  return {
    hostname: os.hostname(),
    platform: process.platform,
    arch: os.arch(),
    osName: readOsRelease(),
    nodeVersion: process.version,
    uptimeSeconds: Math.round(os.uptime()),
    cpuCount: os.cpus().length,
    loadAvg: load,
    memory: {
      totalBytes: totalMem,
      freeBytes: freeMem,
      usedBytes: usedMem,
    },
    disk,
    services,
    capturedAt: new Date().toISOString(),
  };
}
