import { resolveDataDir } from '../src/core/config.mjs';
import { PolarisRemoteClient } from '../src/core/remote-client.mjs';
import {
  ensureWebApiToken,
  getRemoteServerStatus,
  rotateWebApiToken,
  setRemoteServerConfig,
} from '../src/core/secrets.mjs';

const args = process.argv.slice(2);
const cmd = args[0] || 'status';
const dataDir = resolveDataDir(args);

function getFlag(name) {
  const prefix = `--${name}=`;
  for (let i = 0; i < args.length; i += 1) {
    if (args[i].startsWith(prefix)) return args[i].slice(prefix.length);
    if (args[i] === `--${name}` && args[i + 1]) return args[i + 1];
  }
  return null;
}

if (cmd === 'show-token') {
  const { token, created } = ensureWebApiToken(dataDir);
  console.log(`Server API token (${created ? 'newly generated' : 'existing'}):`);
  console.log(token);
  console.log('Keep this token private — use it to pair your iPhone PWA and PC/laptop Antigravity clients.');
} else if (cmd === 'rotate-token') {
  const { token } = rotateWebApiToken(dataDir);
  console.log('Rotated server API token (existing browser sessions and remote clients will need the new token):');
  console.log(token);
} else if (cmd === 'connect') {
  const url = getFlag('url');
  const token = getFlag('token');
  if (!url || !token) {
    console.error('Usage: node scripts/manage-remote.mjs connect --url https://<host>.ts.net --token <token>');
    process.exit(1);
  }
  // Verify live connectivity before saving
  const client = new PolarisRemoteClient({ url, token });
  const health = await client.request('GET', '/api/health');
  const saved = setRemoteServerConfig(dataDir, { url, token });
  console.log(`Connected POLARIS MCP to remote server: ${saved.url}`);
  console.log(`Remote health OK=${health.ok} | Events=${health.counts?.timetableEvents ?? '?'}, Open tasks=${health.counts?.openTasks ?? '?'}, Projects=${health.counts?.activeProjects ?? '?'}`);
} else if (cmd === 'disconnect') {
  setRemoteServerConfig(dataDir, { url: null, token: null });
  console.log('Disconnected from remote server. POLARIS MCP will use local polaris.db.');
} else {
  const st = getRemoteServerStatus(dataDir);
  console.log(`Mode: ${st.configured ? `REMOTE (${st.url})` : 'LOCAL (SQLite polaris.db)'}`);
}
