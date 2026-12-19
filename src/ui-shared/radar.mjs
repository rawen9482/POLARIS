/**
 * Dynamic 5-Axis HBO-ICT Competency Radar driven exclusively by REAL SQLite
 * Kennismeting records (KM1–KM5). Parses "22 (28)" -> exact ratio 22/28.
 */

const AXES = [
  { key: 'Analyseren', short: 'ANALYSEREN' },
  { key: 'Adviseren', short: 'ADVISEREN' },
  { key: 'Ontwerpen', short: 'ONTWERPEN' },
  { key: 'Realiseren', short: 'REALISEREN' },
  { key: 'Manage & Control', short: 'MANAGE & CTRL' },
];

export function parseScoreRatio(scoreStr) {
  const m = String(scoreStr || '').match(/(\d+(?:\.\d+)?)\s*\(\s*(\d+(?:\.\d+)?)\s*\)/);
  if (!m) return { got: 0, max: 0, ratio: 0 };
  const got = Number(m[1]);
  const max = Number(m[2]);
  return { got, max, ratio: max > 0 ? Math.min(1, Math.max(0, got / max)) : 0 };
}

function levelColor(level) {
  const l = String(level || '').toLowerCase();
  if (l.includes('boven')) return 'var(--ok, #34d399)';
  if (l.includes('op niveau')) return 'var(--text, #f1f5f9)';
  if (l.includes('ontwikkeling')) return 'var(--warn, #f59e0b)';
  return 'var(--silver, #94a3b8)';
}

export function renderCompetencyRadar(kmRecord) {
  if (!kmRecord || !kmRecord.scores) {
    return `<div class="empty-hairline">No Kennismeting data available for radar projection.</div>`;
  }

  const cx = 175;
  const cy = 122;
  const maxR = 70;

  const pointAt = (idx, scale) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / AXES.length;
    return [cx + Math.cos(angle) * maxR * scale, cy + Math.sin(angle) * maxR * scale];
  };

  const rings = [1, 0.66, 0.33]
    .map((s) => {
      const pts = AXES.map((_, i) => pointAt(i, s).map((n) => n.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="${s === 1 ? 'var(--line-strong, rgba(255,255,255,0.16))' : 'var(--line, rgba(255,255,255,0.08))'}" stroke-width="1"/>`;
    })
    .join('');

  const spokes = AXES.map((_, i) => {
    const [x, y] = pointAt(i, 1);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--line, rgba(255,255,255,0.08))" stroke-width="1"/>`;
  }).join('');

  const parsed = AXES.map((axis, i) => {
    const cell = kmRecord.scores[axis.key] || { score: '0 (0)', level: '' };
    const ratioObj = parseScoreRatio(cell.score);
    const [x, y] = pointAt(i, Math.max(0.08, ratioObj.ratio));
    const [lx, ly] = pointAt(i, 1.2);
    return {
      ...axis,
      cell,
      ...ratioObj,
      x,
      y,
      lx,
      ly,
      color: levelColor(cell.level),
    };
  });

  const dataPoly = parsed.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  const vertices = parsed
    .map(
      (p) =>
        `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.6" fill="${p.color}" stroke="var(--void, #040508)" stroke-width="1.4"/>`,
    )
    .join('');

  const labels = parsed
    .map((p, i) => {
      const anchor = i === 0 ? 'middle' : i === 1 || i === 2 ? 'start' : 'end';
      const dx = i === 0 ? 0 : i === 1 || i === 2 ? 5 : -5;
      const dy = i === 0 ? -12 : i === 2 || i === 3 ? 10 : 3;
      const pct = p.max > 0 ? `${p.got}/${p.max}` : '—';
      return `
        <text x="${(p.lx + dx).toFixed(1)}" y="${(p.ly + dy).toFixed(1)}" fill="${p.color}" font-size="9.5" font-weight="600" font-family="monospace" text-anchor="${anchor}">${p.short}</text>
        <text x="${(p.lx + dx).toFixed(1)}" y="${(p.ly + dy + 11).toFixed(1)}" fill="var(--silver, #94a3b8)" font-size="9" font-family="monospace" text-anchor="${anchor}">${pct}</text>
      `;
    })
    .join('');

  return `
    <svg class="competency-radar-svg" viewBox="0 0 350 248" role="img" aria-label="${kmRecord.code} competency radar">
      <defs>
        <radialGradient id="radarFillGrad" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#ff2a55" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#e11d48" stop-opacity="0.16"/>
        </radialGradient>
      </defs>
      ${rings}
      ${spokes}
      <polygon points="${dataPoly}" fill="url(#radarFillGrad)" stroke="#ff2a55" stroke-width="1.8" stroke-linejoin="round"/>
      ${vertices}
      ${labels}
    </svg>
  `;
}
