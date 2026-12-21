/**
 * Shared pure formatting, escaping, Markdown rendering, and Amsterdam date/time helpers
 * used across all POLARIS workspaces (Antigravity MCP App + Web / iPhone PWA).
 */

export function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInlineMd(escapedLine) {
  return escapedLine
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
}

export function renderSafeMarkdown(raw) {
  const src = String(raw || '').replace(/\r\n/g, '\n');
  if (!src.trim()) return '';

  const parts = src.split(/(```[\s\S]*?```)/g);
  const out = [];

  for (const part of parts) {
    if (part.startsWith('```') && part.endsWith('```')) {
      const inner = part.slice(3, -3).replace(/^[a-zA-Z0-9_+-]*\n/, '');
      out.push(`<pre><code>${esc(inner)}</code></pre>`);
      continue;
    }

    const lines = part.split('\n');
    let listType = null;
    let para = [];

    const flushPara = () => {
      if (para.length > 0) {
        out.push(`<p>${para.join('<br/>')}</p>`);
        para = [];
      }
    };
    const closeList = () => {
      if (listType) {
        out.push(`</${listType}>`);
        listType = null;
      }
    };

    for (const rawLine of lines) {
      const trimmed = rawLine.trim();
      if (!trimmed) {
        flushPara();
        closeList();
        continue;
      }
      const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        flushPara();
        closeList();
        const tag = hMatch[1].length <= 2 ? 'h3' : 'h4';
        out.push(`<${tag}>${renderInlineMd(esc(hMatch[2]))}</${tag}>`);
        continue;
      }
      const ulMatch = trimmed.match(/^[-*•]\s+(.+)$/);
      if (ulMatch) {
        flushPara();
        if (listType !== 'ul') {
          closeList();
          listType = 'ul';
          out.push('<ul>');
        }
        out.push(`<li>${renderInlineMd(esc(ulMatch[1]))}</li>`);
        continue;
      }
      const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
      if (olMatch) {
        flushPara();
        if (listType !== 'ol') {
          closeList();
          listType = 'ol';
          out.push('<ol>');
        }
        out.push(`<li>${renderInlineMd(esc(olMatch[1]))}</li>`);
        continue;
      }
      closeList();
      para.push(renderInlineMd(esc(trimmed)));
    }
    flushPara();
    closeList();
  }

  return out.join('');
}

export function getAmsterdamGreeting(now = new Date()) {
  const h = Number(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Amsterdam',
      hour: '2-digit',
      hour12: false,
    }).format(now),
  );
  if (h >= 5 && h < 12) return 'Good morning';
  if (h >= 12 && h < 18) return 'Good afternoon';
  return 'Good evening';
}

export function getAmsterdamClock(now = new Date()) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now);
}

/**
 * Computes accurate Europe/Amsterdam CET (+01:00) or CEST (+02:00) ISO timestamp
 * for a YYYY-MM-DD date input so tasks never drift by 1 hour during daylight saving time.
 */
export function buildAmsterdamDueIso(dateStr, hour = 17, minute = 0) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  const hh = String(hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');
  try {
    const probe = new Date(Date.UTC(y, m - 1, d, hour, minute, 0));
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Amsterdam',
      timeZoneName: 'longOffset',
      hour: '2-digit',
      minute: '2-digit',
    }).formatToParts(probe);
    const tzPart = parts.find((p) => p.type === 'timeZoneName')?.value || 'GMT+01:00';
    const match = tzPart.match(/GMT([+-]\d{2}:\d{2})/);
    const offset = match ? match[1] : '+01:00';
    return `${dateStr}T${hh}:${mm}:00${offset}`;
  } catch {
    return `${dateStr}T${hh}:${mm}:00+01:00`;
  }
}

export function formatDateTime(iso) {
  if (!iso) return '—';
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return `${iso} (All day)`;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('nl-NL', {
    timeZone: 'Europe/Amsterdam',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

export function formatTimeRange(startIso, endIso, isAllDay) {
  if (isAllDay || /^\d{4}-\d{2}-\d{2}$/.test(startIso || '')) {
    return { day: startIso || '—', time: 'All day' };
  }
  const s = new Date(startIso);
  const e = endIso ? new Date(endIso) : null;
  if (Number.isNaN(s.getTime())) return { day: startIso, time: '' };
  const day = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  }).format(s);
  const fmt = (dt) =>
    new Intl.DateTimeFormat('nl-NL', {
      timeZone: 'Europe/Amsterdam',
      hour: '2-digit',
      minute: '2-digit',
    }).format(dt);
  return {
    day,
    time: e && !Number.isNaN(e.getTime()) ? `${fmt(s)}–${fmt(e)}` : fmt(s),
  };
}

export function countdownLabel(dueIso, todayDate) {
  if (!dueIso || !todayDate) return '';
  const ms = Date.parse(`${dueIso.slice(0, 10)}T00:00:00Z`) - Date.parse(`${todayDate}T00:00:00Z`);
  if (Number.isNaN(ms)) return '';
  const days = Math.round(ms / 86400000);
  if (days < 0) return `${Math.abs(days)}d overdue`;
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  return `in ${days}d`;
}

export function tagClassForLevel(level) {
  const l = String(level || '').toLowerCase();
  if (l.includes('boven')) return 'tag-boven';
  if (l.includes('op niveau') || l === 'done' || l === 'verified' || l === 'ok' || l === 'active') return 'tag-ok';
  if (
    l.includes('deels') ||
    l.includes('ontwikkeling') ||
    l.includes('progress') ||
    l.includes('repair') ||
    l === 'partial'
  ) {
    return 'tag-warn';
  }
  if (l.includes('blind') || l.includes('error') || l.includes('blocked') || l === 'inactive' || l === 'failed') {
    return 'tag-danger';
  }
  if (l.includes('niet gepubliceerd')) return '';
  return 'tag-info';
}

export function renderSteppedBar(done, total, maxSegs = 11, { tone = 'blue' } = {}) {
  const steps = Math.max(1, Math.min(total || maxSegs, maxSegs));
  const filled = total > 0 ? Math.round((done / total) * steps) : 0;
  const cells = [];
  for (let i = 0; i < steps; i += 1) {
    const cls = i < filled ? `done tone-${tone}` : i === filled && done < total ? 'active' : '';
    cells.push(`<div class="step-seg ${cls}"></div>`);
  }
  return `<div class="step-bar" style="--steps:${steps}">${cells.join('')}</div>`;
}

export function renderTelemetryMeter(pct, segments = 16) {
  const clamped = Math.max(0, Math.min(100, Math.round(pct || 0)));
  const filled = Math.round((clamped / 100) * segments);
  const tone = clamped >= 90 ? 'danger' : clamped >= 75 ? 'warn' : 'blue';
  const cells = [];
  for (let i = 0; i < segments; i += 1) {
    cells.push(`<div class="step-seg ${i < filled ? `done tone-${tone}` : ''}"></div>`);
  }
  return `<div class="step-bar meter" style="--steps:${segments}">${cells.join('')}</div>`;
}

export function formatGiB(bytes) {
  return (Number(bytes || 0) / 1024 ** 3).toFixed(1);
}

export function formatUptime(sec) {
  const s = Math.max(0, Math.floor(Number(sec || 0)));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  return d > 0 ? `${d}d ${h}h ${m}m` : `${h}h ${m}m`;
}
