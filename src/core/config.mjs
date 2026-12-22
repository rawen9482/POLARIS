import fs from 'node:fs';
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
  return pickExistingPath([
    path.join(os.homedir(), 'Documents', 'Ai engineering'),
    path.join(os.homedir(), 'Ai engineering'),
  ]);
}

function pickExistingPath(candidates) {
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return candidates[0];
}

export function getDefaultSchoolRoots(workspaceRoot = getDefaultWorkspaceRoot()) {
  const docsDir = path.dirname(workspaceRoot);
  const schoolDir = path.join(workspaceRoot, 'School');
  const roots = [
    {
      name: 'Brightspace Mirror',
      path: pickExistingPath([
        path.join(schoolDir, 'Brightspace Mirror'),
        path.join(workspaceRoot, 'Brightspace Mirror'),
      ]),
    },
    {
      name: 'Personal',
      path: pickExistingPath([
        path.join(schoolDir, 'Personal'),
        path.join(workspaceRoot, 'Personal'),
      ]),
    },
    {
      name: 'School Datapunten',
      path: pickExistingPath([
        path.join(schoolDir, 'Datapunten'),
        path.join(docsDir, 'School Datapunten'),
      ]),
    },
  ];

  const schooljaar1 = path.join(schoolDir, 'Schooljaar 1');
  if (fs.existsSync(schooljaar1)) {
    roots.push({ name: 'Schooljaar 1', path: schooljaar1 });
  }
  return roots;
}

export function getDefaultTineNotesRoot(workspaceRoot = getDefaultWorkspaceRoot()) {
  const candidates = [
    path.join(workspaceRoot, 'POLARIS-Notes'),
    path.join(os.homedir(), 'Documents', 'Ai engineering', 'POLARIS-Notes'),
    path.join(os.homedir(), 'POLARIS-Notes'),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return candidates[0];
}
