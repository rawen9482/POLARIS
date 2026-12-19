# POLARIS Command Center

Personal AI Command Center for Windesheim HBO-ICT studies, software/AI projects, tasks, knowledge management, and native ALIE integration inside Google Antigravity.

## Architecture

- **Runtime:** Node.js `v26+` (ES Modules) + built-in `node:sqlite` (`WAL` mode + `FTS5` + native online `backup()`) + built-in `fetch`.
- **Decoupled Core (`src/core/`):** Transport-agnostic database, secret storage, Windesheim iCalendar sync, read-only school document & Brightspace manifest indexer, and Projects/Tasks/Vault/Dashboard services.
- **Antigravity Plugin (`~/.gemini/config/plugins/polaris/`):**
  - Auto-loaded ALIE rules (`rules/AGENTS.md`, with personal timetable key redacted).
  - Operational skill (`skills/polaris-ops/SKILL.md`).
  - MCP Server + interactive MCP App UI (`ui://polaris/app.html`) available in both the **side pane (`aux_pane`)** and **full-page left sidebar (`global`)**.

## Commands

*(Note: on Windows PowerShell with default `Restricted` execution policy, invoke `node` directly or `cmd /c npm ...`.)*

```powershell
# Build server + single-file UI and install/update the Antigravity plugin
node scripts/build.mjs

# Run all automated unit & MCP integration tests
node --test tests/*.test.mjs

# Run live bootstrap (migrates timetable key to owner-only secrets.json, syncs iCal & school docs, creates backup)
node scripts/bootstrap-live.mjs
```

## Security & Data Boundaries

- Runtime database (`polaris.db`), backups (`backups/`), exports (`exports/`), and secrets (`secrets.json`) live outside this Git repository in `${PLUGIN_DATA}` (`%USERPROFILE%\.gemini\antigravity\plugin_data\polaris\`).
- `secrets.json` is restricted to owner-only NTFS permissions (`icacls`), excluded from backups/exports, and never exposed to LLM outputs or sync logs.
- `Brightspace Mirror`, `Personal`, and `Documents\School Datapunten` are strictly **read-only** inputs.
