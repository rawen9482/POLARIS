import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createAlieRunner } from './alie-bridge.mjs';
import { redactSecrets } from './secrets.mjs';

function escapeHtml(raw) {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Converts Markdown output from ALIE/JAHA into safe Matrix `org.matrix.custom.html`
 * (compatible with Element Web, Element Desktop, and Element X iOS).
 */
export function renderMatrixHtml(md) {
  const text = String(md || '');
  const codeBlocks = [];
  const withPlaceholders = text.replace(/```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g, (_, lang, code) => {
    const idx = codeBlocks.length;
    const cls = lang ? ` class="language-${escapeHtml(lang)}"` : '';
    codeBlocks.push(`<pre><code${cls}>${escapeHtml(code.replace(/\n$/, ''))}</code></pre>`);
    return `@@CODEBLOCK_${idx}@@`;
  });

  const lines = withPlaceholders.split(/\r?\n/);
  const out = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) {
      out.push('</ul>');
      inUl = false;
    }
    if (inOl) {
      out.push('</ol>');
      inOl = false;
    }
  };

  const inlineFormat = (line) =>
    escapeHtml(line)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');

  for (const line of lines) {
    const trimmed = line.trim();
    const cb = trimmed.match(/^@@CODEBLOCK_(\d+)@@$/);
    if (cb) {
      closeLists();
      out.push(codeBlocks[Number(cb[1])]);
      continue;
    }
    if (!trimmed) {
      closeLists();
      continue;
    }
    const heading = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      closeLists();
      const lvl = Math.min(heading[1].length + 2, 6);
      out.push(`<h${lvl}>${inlineFormat(heading[2])}</h${lvl}>`);
      continue;
    }
    const ul = trimmed.match(/^[-*]\s+(.+)$/);
    if (ul) {
      if (inOl) {
        out.push('</ol>');
        inOl = false;
      }
      if (!inUl) {
        out.push('<ul>');
        inUl = true;
      }
      out.push(`<li>${inlineFormat(ul[1])}</li>`);
      continue;
    }
    const ol = trimmed.match(/^\d+\.\s+(.+)$/);
    if (ol) {
      if (inUl) {
        out.push('</ul>');
        inUl = false;
      }
      if (!inOl) {
        out.push('<ol>');
        inOl = true;
      }
      out.push(`<li>${inlineFormat(ol[1])}</li>`);
      continue;
    }
    closeLists();
    out.push(`<p>${inlineFormat(trimmed)}</p>`);
  }
  closeLists();
  return out.join('\n');
}

export function loadMatrixBotsConfig(botsConfigPath = '') {
  const target =
    botsConfigPath ||
    process.env.POLARIS_MATRIX_BOTS_CONFIG ||
    path.join(os.homedir(), '.config', 'polaris-matrix', 'bots.json');
  if (!target || !fs.existsSync(target)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(target, 'utf8'));
    if (!parsed?.allowedSender || !parsed?.alie?.accessToken || !parsed?.jaha?.accessToken) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function createMatrixBotBridge({
  homeserverLocalUrl = 'http://127.0.0.1:6167',
  botsConfigPath = '',
  botsConfig = null,
  dataDir = '',
  knownSecretsProvider = () => [],
  alieRunnerOverride = null,
  jahaRunnerOverride = null,
  fetchImpl = fetch,
} = {}) {
  const cfg = botsConfig || loadMatrixBotsConfig(botsConfigPath);
  const baseUrl = String(homeserverLocalUrl || 'http://127.0.0.1:6167').replace(/\/+$/, '');
  const statePath = dataDir ? path.join(dataDir, 'matrix-bot-state.json') : '';

  const conversations = { alie: {}, jaha: {} };
  if (statePath && fs.existsSync(statePath)) {
    try {
      const saved = JSON.parse(fs.readFileSync(statePath, 'utf8'));
      if (saved?.alie) Object.assign(conversations.alie, saved.alie);
      if (saved?.jaha) Object.assign(conversations.jaha, saved.jaha);
    } catch {
      // ignore corrupted state file
    }
  }

  function saveState() {
    if (!statePath) return;
    try {
      fs.mkdirSync(path.dirname(statePath), { recursive: true });
      fs.writeFileSync(statePath, `${JSON.stringify(conversations, null, 2)}\n`, { mode: 0o600 });
    } catch {
      // ignore non-fatal persistence errors
    }
  }

  const extraSecrets = () => [
    ...knownSecretsProvider(),
    ...(cfg?.alie?.accessToken ? [cfg.alie.accessToken] : []),
    ...(cfg?.jaha?.accessToken ? [cfg.jaha.accessToken] : []),
  ];

  const runners = cfg
    ? {
        alie:
          alieRunnerOverride ||
          createAlieRunner({
            cwd: cfg.alie.cwd || path.join(os.homedir(), 'POLARIS'),
            agentRole: 'alie',
            knownSecretsProvider: extraSecrets,
          }),
        jaha:
          jahaRunnerOverride ||
          createAlieRunner({
            cwd: cfg.jaha.cwd || path.join(os.homedir(), 'jaha'),
            agentRole: 'jaha',
            knownSecretsProvider: extraSecrets,
          }),
      }
    : null;

  const queues = { alie: Promise.resolve(), jaha: Promise.resolve() };
  const processedEvents = new Set();
  const abortControllers = [];
  let running = false;
  let txnSeq = 0;

  function markProcessed(eventId) {
    if (!eventId) return false;
    if (processedEvents.has(eventId)) return true;
    processedEvents.add(eventId);
    if (processedEvents.size > 500) {
      const first = processedEvents.values().next().value;
      processedEvents.delete(first);
    }
    return false;
  }

  async function matrixFetch(token, apiPath, { method = 'GET', body = null, signal = null } = {}) {
    const headers = {
      Authorization: `Bearer ${token}`,
      'X-Forwarded-For': '127.0.0.1',
    };
    if (body !== null) headers['Content-Type'] = 'application/json';
    const res = await fetchImpl(`${baseUrl}${apiPath}`, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined,
      signal: signal || undefined,
    });
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      // ignore
    }
    return { ok: res.ok, status: res.status, json, text };
  }

  async function sendTyping(agentKey, roomId, typing) {
    if (!cfg?.[agentKey]) return;
    const bot = cfg[agentKey];
    await matrixFetch(
      bot.accessToken,
      `/_matrix/client/v3/rooms/${encodeURIComponent(roomId)}/typing/${encodeURIComponent(bot.userId)}`,
      { method: 'PUT', body: { typing, ...(typing ? { timeout: 60000 } : {}) } },
    ).catch(() => {});
  }

  async function sendReceipt(agentKey, roomId, eventId) {
    if (!cfg?.[agentKey] || !eventId) return;
    const bot = cfg[agentKey];
    await matrixFetch(
      bot.accessToken,
      `/_matrix/client/v3/rooms/${encodeURIComponent(roomId)}/receipt/m.read/${encodeURIComponent(eventId)}`,
      { method: 'POST', body: {} },
    ).catch(() => {});
  }

  async function sendRoomMessage(agentKey, roomId, markdownBody, { msgtype = 'm.text' } = {}) {
    if (!cfg?.[agentKey]) throw new Error(`Unknown Matrix bot agent: ${agentKey}`);
    const bot = cfg[agentKey];
    const safeBody = redactSecrets(String(markdownBody || ''), extraSecrets());
    const txnId = `polaris_${agentKey}_${Date.now()}_${++txnSeq}`;
    const payload = {
      msgtype,
      body: safeBody,
      format: 'org.matrix.custom.html',
      formatted_body: renderMatrixHtml(safeBody),
    };
    const res = await matrixFetch(
      bot.accessToken,
      `/_matrix/client/v3/rooms/${encodeURIComponent(roomId)}/send/m.room.message/${encodeURIComponent(txnId)}`,
      { method: 'PUT', body: payload },
    );
    if (!res.ok) {
      throw new Error(`Matrix send failed (${res.status}): ${res.text.slice(0, 200)}`);
    }
    return res.json;
  }

  function enqueueAgentTurn({ agentKey, roomId, prompt, mode = 'general', resetConversation = false, noticeHeader = '' }) {
    const runner = runners?.[agentKey];
    if (!runner) return Promise.reject(new Error(`Matrix bot ${agentKey} is not configured.`));

    const task = async () => {
      const clean = String(prompt || '').trim();
      if (!clean) return;

      if (resetConversation || /^\/(new|reset)\b/i.test(clean)) {
        conversations[agentKey][roomId] = '';
        saveState();
        if (/^\/(new|reset)\b/i.test(clean)) {
          await sendRoomMessage(agentKey, roomId, '✓ Nieuwe schone gespreksdraad gestart.', { msgtype: 'm.notice' });
          return;
        }
      }

      if (noticeHeader) {
        await sendRoomMessage(agentKey, roomId, noticeHeader, { msgtype: 'm.notice' });
      }

      await sendTyping(agentKey, roomId, true);
      const typingPulse = setInterval(() => {
        sendTyping(agentKey, roomId, true);
      }, 35000);
      typingPulse.unref();

      try {
        const convId = conversations[agentKey][roomId] || '';
        const result = await runner.runTurn({
          sessionId: `matrix_${agentKey}_${roomId}`,
          prompt: clean,
          conversationId: convId,
          mode,
        });

        if (result.conversationId) {
          conversations[agentKey][roomId] = result.conversationId;
          saveState();
        }

        if (result.ok && result.response) {
          await sendRoomMessage(agentKey, roomId, result.response);
        } else {
          const errText = result.error || 'Geen antwoord ontvangen van agent.';
          await sendRoomMessage(agentKey, roomId, `⚠ Fout bij verwerken: ${errText}`, { msgtype: 'm.notice' });
        }
      } catch (err) {
        const safeErr = redactSecrets(err?.message || String(err), extraSecrets());
        await sendRoomMessage(agentKey, roomId, `⚠ Fout bij verwerken: ${safeErr}`, { msgtype: 'm.notice' }).catch(
          () => {},
        );
      } finally {
        clearInterval(typingPulse);
        await sendTyping(agentKey, roomId, false);
      }
    };

    const next = queues[agentKey].then(task, task);
    queues[agentKey] = next.catch(() => {});
    return next;
  }

  async function runSyncLoop(agentKey) {
    const bot = cfg[agentKey];
    const allowedSender = cfg.allowedSender;
    let since = '';
    let backoffMs = 2000;

    while (running) {
      const ctrl = new AbortController();
      abortControllers.push(ctrl);
      try {
        const qs = since
          ? `?timeout=30000&since=${encodeURIComponent(since)}`
          : '?timeout=0';
        const res = await matrixFetch(bot.accessToken, `/_matrix/client/v3/sync${qs}`, {
          signal: ctrl.signal,
        });

        if (!res.ok || !res.json) {
          throw new Error(`Sync HTTP ${res.status}`);
        }

        const isInitial = !since;
        since = res.json.next_batch || since;
        backoffMs = 2000;

        // Auto-join private rooms invited strictly by allowedSender (@rawen)
        const invites = res.json.rooms?.invite || {};
        for (const [roomId, inv] of Object.entries(invites)) {
          const invEvents = inv?.invite_state?.events || [];
          const invitedByOwner = invEvents.some(
            (ev) => ev.type === 'm.room.member' && ev.sender === allowedSender,
          );
          if (invitedByOwner) {
            await matrixFetch(bot.accessToken, `/_matrix/client/v3/join/${encodeURIComponent(roomId)}`, {
              method: 'POST',
              body: {},
            }).catch(() => {});
          }
        }

        if (isInitial) continue;

        // Process only new text messages from allowedSender (@rawen)
        const joined = res.json.rooms?.join || {};
        for (const [roomId, roomData] of Object.entries(joined)) {
          const events = roomData?.timeline?.events || [];
          for (const ev of events) {
            if (ev.type !== 'm.room.message') continue;
            if (ev.sender !== allowedSender) continue;
            if (ev.content?.msgtype !== 'm.text') continue;
            const body = String(ev.content?.body || '').trim();
            if (!body) continue;
            if (markProcessed(ev.event_id)) continue;

            await sendReceipt(agentKey, roomId, ev.event_id);
            enqueueAgentTurn({
              agentKey,
              roomId,
              prompt: body,
              mode: agentKey === 'jaha' ? 'jaha' : 'general',
            });
          }
        }
      } catch (err) {
        if (!running) break;
        await new Promise((r) => {
          const t = setTimeout(r, backoffMs);
          t.unref();
        });
        backoffMs = Math.min(backoffMs * 2, 30000);
      } finally {
        const idx = abortControllers.indexOf(ctrl);
        if (idx >= 0) abortControllers.splice(idx, 1);
      }
    }
  }

  function start() {
    if (!cfg || running) return false;
    running = true;
    runSyncLoop('alie');
    runSyncLoop('jaha');
    return true;
  }

  function stop() {
    running = false;
    for (const c of abortControllers) {
      try {
        c.abort();
      } catch {
        // ignore
      }
    }
    abortControllers.length = 0;
  }

  function getStatus() {
    if (!cfg) {
      return { configured: false, running: false, alie: null, jaha: null };
    }
    return {
      configured: true,
      running,
      allowedSender: cfg.allowedSender,
      alie: {
        userId: cfg.alie.userId,
        displayName: cfg.alie.displayName,
        roomId: cfg.alie.roomId,
        available: Boolean(runners?.alie?.getStatus().available),
        busy: Boolean(runners?.alie?.getStatus().busy),
      },
      jaha: {
        userId: cfg.jaha.userId,
        displayName: cfg.jaha.displayName,
        roomId: cfg.jaha.roomId,
        available: Boolean(runners?.jaha?.getStatus().available),
        busy: Boolean(runners?.jaha?.getStatus().busy),
      },
    };
  }

  /**
   * Dispatches a POLARIS action (e.g., Voorbereiden, Study Dojo, Briefing) directly
   * into the ALIE or JAHA Element room so the reply lands right inside Element!
   */
  async function dispatch({ agent = 'alie', prompt, mode = 'general', label = '', newSession = true } = {}) {
    const agentKey = agent === 'jaha' ? 'jaha' : 'alie';
    if (!cfg?.[agentKey]) {
      return { ok: false, configured: false, error: 'Matrix bots are not configured on this host.' };
    }
    const cleanPrompt = String(prompt || '').trim();
    if (!cleanPrompt) {
      return { ok: false, configured: true, error: 'Prompt cannot be empty.' };
    }

    const roomId = cfg[agentKey].roomId;
    const modeLabel =
      label ||
      (mode === 'prep'
        ? 'Voorbereidingsmodus'
        : mode === 'dojo'
          ? 'AI Study Dojo'
          : mode === 'briefing'
            ? 'POLARIS Briefing'
            : agentKey === 'jaha'
              ? 'JAHA Fleet Ops'
              : 'ALIE');

    const preview = cleanPrompt.length > 160 ? `${cleanPrompt.slice(0, 160)}…` : cleanPrompt;
    const noticeHeader = `⏳ **${modeLabel}** gestart vanuit POLARIS:\n> ${preview}`;

    // Fire asynchronously so POLARIS UI switches immediately to 06 Messages while typing runs live
    enqueueAgentTurn({
      agentKey,
      roomId,
      prompt: cleanPrompt,
      mode: agentKey === 'jaha' ? 'jaha' : mode,
      resetConversation: Boolean(newSession),
      noticeHeader,
    });

    return {
      ok: true,
      configured: true,
      agent: agentKey,
      roomId,
      userId: cfg[agentKey].userId,
    };
  }

  return {
    configured: Boolean(cfg),
    start,
    stop,
    getStatus,
    dispatch,
    sendRoomMessage,
  };
}
