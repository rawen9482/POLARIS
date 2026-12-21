import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';

function checkUserService(unitName) {
  if (process.platform !== 'linux') return 'n/a';
  try {
    const out = execFileSync('systemctl', ['--user', 'is-active', unitName], {
      encoding: 'utf8',
      timeout: 1500,
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out || 'unknown';
  } catch (err) {
    const stdout = String(err?.stdout || '').trim();
    return stdout || 'inactive';
  }
}

function readOsRelease() {
  if (process.platform === 'linux' && fs.existsSync('/etc/os-release')) {
    try {
      const content = fs.readFileSync('/etc/os-release', 'utf8');
      const m = content.match(/^PRETTY_NAME="([^"]+)"/m) || content.match(/^PRETTY_NAME=(.+)$/m);
      if (m) return m[1].trim();
    } catch {
      // fall through
    }
  }
  return `${os.type()} ${os.release()}`;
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
 */
export function getServerVitals({ dataDir = process.cwd() } = {}) {
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  const usedMem = Math.max(0, totalMem - freeMem);
  const load = os.loadavg().map((n) => Number(n.toFixed(2)));
  const disk = readDiskStats(fs.existsSync(dataDir) ? dataDir : os.homedir());

  const services =
    process.platform === 'linux'
      ? {
          polarisWeb: checkUserService('polaris-web.service'),
          syncthing: checkUserService('syncthing.service'),
          alieDaemon: checkUserService('antigravity-cli-daemon.service'),
        }
      : null;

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
