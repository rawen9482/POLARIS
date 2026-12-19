import os from 'node:os';
import path from 'node:path';

export const DEFAULT_TIMEZONE = 'Europe/Amsterdam';

export function resolveDataDir(cliArgs = process.argv.slice(2), env = process.env) {
  for (let i = 0; i < cliArgs.length; i += 1) {
    const arg = cliArgs[i];
    if (arg.startsWith('--data-dir=')) {
      return path.resolve(arg.slice('--data-dir='.length));
    }
    if (arg === '--data-dir' && cliArgs[i + 1]) {
      return path.resolve(cliArgs[i + 1]);
    }
  }
  if (env.POLARIS_DATA_DIR) {
    return path.resolve(env.POLARIS_DATA_DIR);
  }
  return path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'polaris');
}

export function getDefaultWorkspaceRoot(env = process.env) {
  if (env.POLARIS_WORKSPACE_ROOT) {
    return path.resolve(env.POLARIS_WORKSPACE_ROOT);
  }
  return path.join(os.homedir(), 'Documents', 'Ai engineering');
}

export function getDefaultSchoolRoots(workspaceRoot = getDefaultWorkspaceRoot()) {
  const docsDir = path.dirname(workspaceRoot);
  return [
    { name: 'Brightspace Mirror', path: path.join(workspaceRoot, 'Brightspace Mirror') },
    { name: 'Personal', path: path.join(workspaceRoot, 'Personal') },
    { name: 'School Datapunten', path: path.join(docsDir, 'School Datapunten') },
  ];
}
