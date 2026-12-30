import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { redactSecrets } from './secrets.mjs';

const MAX_PROMPT_CHARS = 12000;

function isExecutableFile(filePath) {
  if (!filePath) return false;
  try {
    const st = fs.statSync(filePath);
    if (!st.isFile()) return false;
    if (process.platform !== 'win32') {
      fs.accessSync(filePath, fs.constants.X_OK);
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Locates the Antigravity CLI (`agy`) binary even inside stripped systemd environments.
 */
export function findAgyBinary({ customBin = process.env.POLARIS_AGY_BIN || '', env = process.env } = {}) {
  const home = env.HOME || os.homedir();
  const names = process.platform === 'win32' ? ['agy.exe', 'agy.cmd', 'agy'] : ['agy'];

  const candidates = [];
  if (customBin) candidates.push(customBin);

  for (const name of names) {
    candidates.push(path.join(home, '.local', 'bin', name));
    candidates.push(path.join(home, '.antigravity', 'bin', name));
    if (process.platform === 'win32') {
      candidates.push(path.join(home, 'AppData', 'Local', 'Programs', 'Antigravity', name));
    } else {
      candidates.push(path.join('/usr/local/bin', name));
      candidates.push(path.join('/usr/bin', name));
    }
  }

  const pathEntries = String(env.PATH || '').split(path.delimiter).filter(Boolean);
  for (const dir of pathEntries) {
    for (const name of names) {
      candidates.push(path.join(dir, name));
    }
  }

  for (const candidate of candidates) {
    if (isExecutableFile(candidate)) {
      return { available: true, binPath: candidate };
    }
  }

  return { available: false, binPath: null };
}

/* ============================================================================
   SQLite Session & Message Persistence
   ============================================================================ */

export function listAlieSessions(db, { limit = 30 } = {}) {
  const rows = db
    .prepare(`
      SELECT
        s.id, s.agy_conversation_id, s.title, s.mode, s.created_at, s.updated_at,
        (SELECT COUNT(*) FROM alie_messages m WHERE m.session_id = s.id) AS message_count
      FROM alie_sessions s
      ORDER BY s.updated_at DESC
      LIMIT ?
    `)
    .all(limit);

  return rows.map((r) => ({
    id: r.id,
    agyConversationId: r.agy_conversation_id,
    title: r.title,
    mode: r.mode,
    messageCount: r.message_count,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

export function getAlieSession(db, sessionId) {
  const row = db
    .prepare('SELECT id, agy_conversation_id, title, mode, created_at, updated_at FROM alie_sessions WHERE id = ?')
    .get(sessionId);
  if (!row) return null;

  const msgs = db
    .prepare(`
      SELECT id, role, content, tools_json, duration_seconds, created_at
      FROM alie_messages
      WHERE session_id = ?
      ORDER BY id ASC
    `)
    .all(sessionId);

  return {
    id: row.id,
    agyConversationId: row.agy_conversation_id,
    title: row.title,
    mode: row.mode,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    messages: msgs.map((m) => {
      let tools = [];
      try {
        tools = JSON.parse(m.tools_json || '[]');
      } catch {
        tools = [];
      }
      return {
        id: m.id,
        role: m.role,
        content: m.content,
        tools,
        durationSeconds: m.duration_seconds,
        createdAt: m.created_at,
      };
    }),
  };
}

export function createAlieSession(db, { title = 'New ALIE Thread', mode = 'general' } = {}) {
  const now = new Date().toISOString();
  const id = `alie_${crypto.randomBytes(6).toString('hex')}`;
  const cleanTitle = String(title || 'New ALIE Thread').replace(/\s+/g, ' ').trim().slice(0, 72) || 'New ALIE Thread';
  const cleanMode = ['general', 'dojo', 'briefing', 'prep'].includes(mode) ? mode : 'general';

  db.prepare(`
    INSERT INTO alie_sessions (id, agy_conversation_id, title, mode, created_at, updated_at)
    VALUES (?, '', ?, ?, ?, ?)
  `).run(id, cleanTitle, cleanMode, now, now);

  return {
    id,
    agyConversationId: '',
    title: cleanTitle,
    mode: cleanMode,
    createdAt: now,
    updatedAt: now,
    messages: [],
  };
}

export function updateAlieSessionConversationId(db, sessionId, conversationId) {
  if (!sessionId || !conversationId) return;
  const now = new Date().toISOString();
  db.prepare('UPDATE alie_sessions SET agy_conversation_id = ?, updated_at = ? WHERE id = ?').run(
    conversationId,
    now,
    sessionId,
  );
}

export function appendAlieMessage(db, { sessionId, role, content, tools = [], durationSeconds = 0 }) {
  const now = new Date().toISOString();
  const res = db
    .prepare(`
      INSERT INTO alie_messages (session_id, role, content, tools_json, duration_seconds, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `)
    .run(sessionId, role, String(content || ''), JSON.stringify(tools || []), Number(durationSeconds || 0), now);

  db.prepare('UPDATE alie_sessions SET updated_at = ? WHERE id = ?').run(now, sessionId);

  return {
    id: Number(res.lastInsertRowid),
    sessionId,
    role,
    content: String(content || ''),
    tools: tools || [],
    durationSeconds: Number(durationSeconds || 0),
    createdAt: now,
  };
}

export function deleteAlieSession(db, sessionId) {
  const res = db.prepare('DELETE FROM alie_sessions WHERE id = ?').run(sessionId);
  return { deleted: res.changes > 0 };
}

/* ============================================================================
   Headless `agy -p --output-format stream-json` Runner
   ============================================================================ */

export function parseAgyStreamLine(rawLine) {
  const line = String(rawLine || '').trim();
  if (!line || !line.startsWith('{')) return null;
  try {
    const obj = JSON.parse(line);
    if (!obj || typeof obj !== 'object') return null;

    if (obj.event === 'init') {
      return {
        type: 'init',
        conversationId: obj.conversation_id || '',
      };
    }

    if (obj.event === 'step_update' && obj.step_update) {
      const su = obj.step_update;
      if (su.step_type === 'tool' && su.tool_name) {
        return {
          type: 'tool',
          conversationId: su.conversation_id || '',
          toolName: su.tool_name,
          state: su.state || 'ACTIVE',
        };
      }
      if (su.step_type === 'agent_response' && typeof su.text_delta === 'string' && su.text_delta.length > 0) {
        return {
          type: 'delta',
          conversationId: su.conversation_id || '',
          text: su.text_delta,
          state: su.state || 'ACTIVE',
        };
      }
      return null;
    }

    if (obj.event === 'result' && obj.result) {
      const r = obj.result;
      return {
        type: 'result',
        conversationId: r.conversation_id || '',
        status: r.status || 'UNKNOWN',
        response: typeof r.response === 'string' ? r.response : '',
        error: typeof r.error === 'string' ? r.error : '',
        durationSeconds: Number(r.duration_seconds || 0),
      };
    }

    // Fallback: single JSON envelope (--output-format json)
    if (typeof obj.status === 'string' && ('response' in obj || 'error' in obj)) {
      return {
        type: 'result',
        conversationId: obj.conversation_id || '',
        status: obj.status,
        response: typeof obj.response === 'string' ? obj.response : '',
        error: typeof obj.error === 'string' ? obj.error : '',
        durationSeconds: Number(obj.duration_seconds || 0),
      };
    }
  } catch {
    return null;
  }
  return null;
}

export function createAlieRunner({
  binPath = null,
  cwd = os.homedir(),
  timeout = '5m',
  model = process.env.POLARIS_ALIE_MODEL || 'gemini-helium-medium',
  agentRole = 'alie',
  spawnImpl = spawn,
  knownSecretsProvider = () => [],
} = {}) {
  const detected = binPath ? { available: true, binPath } : findAgyBinary();
  let activeRun = null; // { sessionId, proc, canceled }

  function getStatus() {
    return {
      available: detected.available,
      busy: Boolean(activeRun),
      activeSessionId: activeRun?.sessionId || null,
      model: model || null,
    };
  }

  function cancel() {
    if (!activeRun) return { canceled: false };
    const sid = activeRun.sessionId;
    activeRun.canceled = true;
    try {
      activeRun.proc.kill('SIGTERM');
    } catch {
      // ignore
    }
    return { canceled: true, sessionId: sid };
  }

  function runTurn({ sessionId, prompt, conversationId = '', mode = 'general', onEvent = () => {} }) {
    if (!detected.available || !detected.binPath) {
      return Promise.reject(
        new Error('Antigravity CLI (agy) is not installed on this POLARIS server host.'),
      );
    }
    if (activeRun) {
      const err = new Error('ALIE is already responding to another prompt. Wait a moment or tap Stop.');
      err.statusCode = 409;
      return Promise.reject(err);
    }
    const cleanPrompt = String(prompt || '').trim();
    if (!cleanPrompt) {
      return Promise.reject(new Error('Prompt cannot be empty.'));
    }
    if (cleanPrompt.length > MAX_PROMPT_CHARS) {
      return Promise.reject(new Error(`Prompt is too long (max ${MAX_PROMPT_CHARS} characters).`));
    }

    // Always respond in Dutch inside POLARIS (Windesheim lessons are in Dutch); keep technical terms/code natural.
    let cliPrompt;
    if (agentRole === 'jaha') {
      cliPrompt = `[JAHA Fleet Ops taalregel: Je bent JAHA, de geïsoleerde serverbeheerder in ~/jaha/. Antwoord in helder, direct Nederlands (houd Linux-commando's, paden en technische termen in het Engels). Behoud strikte scheiding met ALIE.]\n\n${cleanPrompt}`;
    } else {
      const modeNote =
        mode === 'prep'
          ? ' Gebruik Voorbereidingsmodus: geef een korte, overzichtelijke sneak peek van de les (kernonderwerpen, wat je kunt verwachten, gevonden Brightspace-documenten en 1 snelle warm-up vraag).'
          : mode === 'dojo'
            ? ' Activeer de AI Study Dojo: begin met een korte diagnose of gerichte oefenvraag en begeleid de gebruiker stap voor stap in plaats van direct alle antwoorden weg te geven.'
            : '';
      cliPrompt = `[POLARIS taalregel: Antwoord uitsluitend in natuurlijk, duidelijk Nederlands. Houd code, commando's en vaste technische termen in het Engels waar dat normaal is.${modeNote}]\n\n${cleanPrompt}`;
    }

    const args = ['-p', cliPrompt, '--output-format', 'stream-json', '--print-timeout', timeout];
    if (model) {
      args.push('--model', model);
    }
    if (conversationId) {
      args.push('--conversation', conversationId);
    }

    const home = process.env.HOME || os.homedir();
    const extraPath = [
      path.join(home, '.local', 'bin'),
      path.join(home, '.antigravity', 'bin'),
      '/usr/local/bin',
      '/usr/bin',
      '/bin',
    ].join(path.delimiter);
    const mergedPath = process.env.PATH ? `${extraPath}${path.delimiter}${process.env.PATH}` : extraPath;

    const childEnv = {
      ...process.env,
      HOME: home,
      PATH: mergedPath,
      NO_COLOR: '1',
    };
    if (process.platform === 'linux' && typeof process.getuid === 'function') {
      const uid = process.getuid();
      if (!childEnv.XDG_RUNTIME_DIR) childEnv.XDG_RUNTIME_DIR = `/run/user/${uid}`;
      if (!childEnv.DBUS_SESSION_BUS_ADDRESS) {
        childEnv.DBUS_SESSION_BUS_ADDRESS = `unix:path=/run/user/${uid}/bus`;
      }
    }

    const proc = spawnImpl(detected.binPath, args, {
      cwd: fs.existsSync(cwd) ? cwd : home,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: childEnv,
      windowsHide: true,
    });

    activeRun = { sessionId, proc, canceled: false };

    return new Promise((resolve) => {
      let stdoutBuf = '';
      let stderrBuf = '';
      let accumulatedText = '';
      let finalResult = null;
      let resolvedConvId = conversationId || '';
      const toolsUsed = [];
      const startedMs = Date.now();

      const processLine = (line) => {
        const parsed = parseAgyStreamLine(line);
        if (!parsed) return;
        if (parsed.conversationId) resolvedConvId = parsed.conversationId;

        if (parsed.type === 'init') {
          onEvent({ type: 'init', conversationId: resolvedConvId });
        } else if (parsed.type === 'tool') {
          if (!toolsUsed.includes(parsed.toolName)) toolsUsed.push(parsed.toolName);
          onEvent({ type: 'tool', toolName: parsed.toolName, state: parsed.state });
        } else if (parsed.type === 'delta') {
          accumulatedText += parsed.text;
          onEvent({ type: 'delta', text: parsed.text });
        } else if (parsed.type === 'result') {
          finalResult = parsed;
        }
      };

      proc.stdout?.on('data', (chunk) => {
        stdoutBuf += chunk.toString('utf8');
        let idx;
        while ((idx = stdoutBuf.indexOf('\n')) >= 0) {
          const line = stdoutBuf.slice(0, idx);
          stdoutBuf = stdoutBuf.slice(idx + 1);
          processLine(line);
        }
      });

      proc.stderr?.on('data', (chunk) => {
        stderrBuf += chunk.toString('utf8');
        if (stderrBuf.length > 16000) stderrBuf = stderrBuf.slice(-16000);
      });

      let finished = false;
      const finish = (exitCode, spawnErr = null) => {
        if (finished) return;
        finished = true;
        if (stdoutBuf.trim()) processLine(stdoutBuf);
        const wasCanceled = Boolean(activeRun?.canceled);
        activeRun = null;

        const secrets = knownSecretsProvider();
        const elapsedSec = Number(((Date.now() - startedMs) / 1000).toFixed(2));

        if (spawnErr) {
          const msg = redactSecrets(spawnErr.message || String(spawnErr), secrets);
          return resolve({
            ok: false,
            conversationId: resolvedConvId,
            status: 'ERROR',
            response: '',
            error: msg,
            tools: toolsUsed,
            durationSeconds: elapsedSec,
          });
        }

        if (wasCanceled) {
          return resolve({
            ok: false,
            conversationId: resolvedConvId,
            status: 'CANCELED',
            response: accumulatedText.trim(),
            error: 'Stopped by user.',
            tools: toolsUsed,
            durationSeconds: elapsedSec,
          });
        }

        if (finalResult) {
          const ok = finalResult.status === 'SUCCESS';
          const text = finalResult.response || accumulatedText;
          const errText = finalResult.error
            ? redactSecrets(finalResult.error, secrets)
            : !ok
              ? redactSecrets(stderrBuf.trim() || `ALIE ended with status ${finalResult.status}.`, secrets)
              : '';
          return resolve({
            ok,
            conversationId: finalResult.conversationId || resolvedConvId,
            status: finalResult.status,
            response: redactSecrets(text, secrets).trim(),
            error: errText,
            tools: toolsUsed,
            durationSeconds: finalResult.durationSeconds || elapsedSec,
          });
        }

        if (exitCode === 0 && accumulatedText.trim()) {
          return resolve({
            ok: true,
            conversationId: resolvedConvId,
            status: 'SUCCESS',
            response: redactSecrets(accumulatedText, secrets).trim(),
            error: '',
            tools: toolsUsed,
            durationSeconds: elapsedSec,
          });
        }

        const errFallback = redactSecrets(
          stderrBuf.trim() || `ALIE exited with code ${exitCode ?? 'unknown'}.`,
          secrets,
        );
        return resolve({
          ok: false,
          conversationId: resolvedConvId,
          status: 'ERROR',
          response: redactSecrets(accumulatedText, secrets).trim(),
          error: errFallback,
          tools: toolsUsed,
          durationSeconds: elapsedSec,
        });
      };

      proc.on('error', (err) => finish(1, err));
      proc.on('close', (code) => finish(code));
    });
  }

  return {
    getStatus,
    cancel,
    runTurn,
  };
}
