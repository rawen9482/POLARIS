import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const pluginDir = path.join(os.homedir(), '.gemini', 'config', 'plugins', 'polaris');
const sourceAgentsPath = fs.existsSync(path.join(rootDir, '..', 'Systemprompt', 'ALIE.md'))
  ? path.join(rootDir, '..', 'Systemprompt', 'ALIE.md')
  : path.join(rootDir, '..', 'Systemprompt', 'AGENTS.md');

fs.mkdirSync(distDir, { recursive: true });

// 1. Bundle single-file MCP App UI (dist/app.html) using shared Obsidian/Crimson design system
const uiBundle = await esbuild.build({
  entryPoints: [path.join(rootDir, 'src', 'ui', 'app.js')],
  bundle: true,
  minify: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  write: false,
});

const jsCode = uiBundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const cssCode = fs.readFileSync(path.join(rootDir, 'src', 'ui-shared', 'design-system.css'), 'utf8');
const template = fs.readFileSync(path.join(rootDir, 'src', 'ui', 'template.html'), 'utf8');
const html = template
  .replace('/*__INLINE_CSS__*/', () => cssCode)
  .replace('/*__INLINE_JS__*/', () => jsCode);

const htmlOutPath = path.join(distDir, 'app.html');
fs.writeFileSync(htmlOutPath, html, 'utf8');

// 1b. Bundle Self-Hosted Web / iPhone PWA assets (src/web/public/app.js + styles.css)
const webPublicDir = path.join(rootDir, 'src', 'web', 'public');
fs.mkdirSync(webPublicDir, { recursive: true });
await esbuild.build({
  entryPoints: [path.join(rootDir, 'src', 'web', 'client.mjs')],
  bundle: true,
  minify: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  outfile: path.join(webPublicDir, 'app.js'),
});
fs.writeFileSync(path.join(webPublicDir, 'styles.css'), cssCode, 'utf8');

// 2. Bundle MCP server into dist/mcp-server.mjs
const serverOutPath = path.join(distDir, 'mcp-server.mjs');
await esbuild.build({
  entryPoints: [path.join(rootDir, 'src', 'mcp', 'server.mjs')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: ['node22'],
  outfile: serverOutPath,
  external: ['node:*'],
  banner: {
    js: "import { createRequire as __polarisCreateRequire } from 'node:module'; const require = __polarisCreateRequire(import.meta.url);",
  },
});

// 3. Install / update Antigravity plugin bundle (~/.gemini/config/plugins/polaris/)
const installPlugin = !process.argv.includes('--no-plugin');
if (installPlugin) {
  fs.mkdirSync(path.join(pluginDir, 'dist'), { recursive: true });
  fs.mkdirSync(path.join(pluginDir, 'assets'), { recursive: true });
  fs.mkdirSync(path.join(pluginDir, 'rules'), { recursive: true });
  fs.mkdirSync(path.join(pluginDir, 'skills', 'polaris-ops'), { recursive: true });

  fs.copyFileSync(serverOutPath, path.join(pluginDir, 'dist', 'mcp-server.mjs'));
  fs.copyFileSync(htmlOutPath, path.join(pluginDir, 'dist', 'app.html'));

  // Plugin manifest (strictly valid top-level fields per Antigravity plugin spec)
  const pluginJson = {
    name: 'polaris',
    displayName: 'POLARIS Command Center',
    version: '0.1.0',
    description:
      'Personal AI Command Center for Windesheim HBO-ICT timetable & school docs, project continuity, task tracking, knowledge vault, and ALIE integration.',
    logo: 'assets/logo.svg',
    suggestedPrompts: [
      'Open POLARIS and give me a briefing for my upcoming Windesheim classes and deadlines',
      'Check my active projects and blockers in POLARIS and suggest the best next step',
      'Start a Study Dojo session using my POLARIS mastery tracker and school documents',
    ],
  };
  fs.writeFileSync(path.join(pluginDir, 'plugin.json'), `${JSON.stringify(pluginJson, null, 2)}\n`, 'utf8');

  // Launch node.exe directly so PowerShell execution policy never interferes
  const nodeExe = process.execPath;
  const mcpConfig = {
    mcpServers: {
      command_center: {
        command: nodeExe,
        args: ['${PLUGIN_ROOT}/dist/mcp-server.mjs', '--data-dir=${PLUGIN_DATA}'],
      },
    },
  };
  fs.writeFileSync(path.join(pluginDir, 'mcp_config.json'), `${JSON.stringify(mcpConfig, null, 2)}\n`, 'utf8');

  // High-contrast Dual-Color Obsidian / Electric Blue / Crimson SVG logo (square 128x128)
  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  <rect x="12" y="12" width="104" height="104" rx="24" fill="#080B12" stroke="#42C8FF" stroke-width="3.5"/>
  <circle cx="64" cy="64" r="36" fill="none" stroke="rgba(66,200,255,0.45)" stroke-width="2" stroke-dasharray="7 6"/>
  <path d="M64 22 L72 56 L106 64 L72 72 L64 106 L56 72 L22 64 L56 56 Z" fill="rgba(66,200,255,0.22)" stroke="#42C8FF" stroke-width="3"/>
  <circle cx="64" cy="64" r="8" fill="#080B12" stroke="#42C8FF" stroke-width="2.5"/>
  <circle cx="64" cy="64" r="3.5" fill="#FF405C"/>
</svg>
`;
  fs.writeFileSync(path.join(pluginDir, 'assets', 'logo.svg'), logoSvg, 'utf8');

  // Auto-loaded ALIE rules: derived from Systemprompt/AGENTS.md with raw timetable key REDACTED
  if (fs.existsSync(sourceAgentsPath)) {
    const rawAgents = fs.readFileSync(sourceAgentsPath, 'utf8');
    const redactedAgents = rawAgents.replace(
      /`https:\/\/ical\.windesheim\.nl\/[^`]+`/gi,
      '`[STORED SECURELY IN POLARIS LOCAL SECRET STORAGE — use polaris_sync_timetable / polaris_get_schedule]`',
    );
    const bytes = Buffer.byteLength(redactedAgents, 'utf8');
    if (bytes > 23500) {
      throw new Error(`rules/AGENTS.md (${bytes} bytes) approaches Antigravity 24,000-byte limit!`);
    }
    fs.writeFileSync(path.join(pluginDir, 'rules', 'AGENTS.md'), redactedAgents, 'utf8');
  }

  // Operational skill teaching ALIE how to use POLARIS tools cleanly
  const skillMd = `---
name: polaris-ops
description: Use the POLARIS Command Center MCP tools to check Windesheim classes, search local school documents, track projects/decisions/tasks, store Knowledge Vault notes, and record verified Study Dojo mastery.
---

# POLARIS Operations Guide

Use the \`polaris_command_center\` MCP server tools as your primary context hub for schoolwork, projects, tasks, knowledge notes, and Study Dojo mastery.

## Core Workflows

1. **Daily / Weekly Briefing**
   - Call \`polaris_open_dashboard\` (or \`polaris_get_schedule\` + \`polaris_list_tasks\` + \`polaris_list_projects\`).
   - If \`syncHealth.timetableStale\` is true, call \`polaris_sync_timetable\` before making scheduling recommendations.
   - Always check \`Europe/Amsterdam\` dates and never invent classes, rooms, or deadlines.

2. **School Hub, Results & Brightspace Context**
   - Use \`polaris_search_school_docs\` to find slides, readers, templates, or exercises across \`Brightspace Mirror\`, \`Personal\`, and \`School Datapunten\`.
   - Call \`polaris_scan_school_docs\` whenever the user says they updated their local Brightspace export.
   - Use \`polaris_list_results\` / \`polaris_upsert_result\` to check or update Windesheim Kennismeting (\`KM\`) and Datapunt (\`DP\`) competency scores (kept strictly in local SQLite, never committed to Git).
   - Holidays/college-free entries are hidden by default in \`polaris_get_schedule\` so post-holiday classes appear immediately.
   - Treat school folders as read-only and always note freshness timestamps (Brightspace has no live API sync).

3. **Project & Task Continuity (Serious Focus Only)**
   - Keep POLARIS focused on serious study and engineering projects (\`POLARIS\`, Windesheim HBO-ICT, self-paced \`Python — Crash Course (3rd Ed.)\` with no deadlines). Use \`polaris_delete_project\` if hobby/unwanted folders should stay excluded.
   - Keep \`projects\` current via \`polaris_upsert_project\` (phase, next step, blocker) and log meaningful choices via \`polaris_log_decision\`.
   - Manage concrete actions via \`polaris_upsert_task\` and \`polaris_complete_task\`.

4. **Knowledge Vault & Study Dojo Mastery**
   - Save reusable technical discoveries or troubleshooting guides via \`polaris_upsert_note\`.
   - Track Study Dojo topics with \`polaris_upsert_mastery\`. Only set \`state: "Verified"\` after the user independently solves a new problem and explains why it works, recording that concrete evidence in \`evidenceNotes\`.

5. **Security & Backups**
   - Never ask the user to paste secret URLs/keys into chat when they can enter them directly in the POLARIS **Sync & System** tab (\`polaris_app_set_timetable_url\`).
   - Use \`polaris_backup\` before major updates or \`polaris_export_snapshot\` when the user wants a readable export.
`;
  fs.writeFileSync(path.join(pluginDir, 'skills', 'polaris-ops', 'SKILL.md'), skillMd, 'utf8');
}

const htmlSizeKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
const serverSizeKb = (fs.statSync(serverOutPath).size / 1024).toFixed(1);
console.log(`Built POLARIS successfully:`);
console.log(`- UI bundle: ${htmlOutPath} (${htmlSizeKb} KB)`);
console.log(`- Server bundle: ${serverOutPath} (${serverSizeKb} KB)`);
if (installPlugin) {
  console.log(`- Installed Antigravity plugin: ${pluginDir}`);
}
