/**
 * Dynamic 5-Axis HBO-ICT Competency Radar driven exclusively by REAL SQLite
 * Kennismeting records (KM1–KM5). Parses "22 (28)" or "12/14" -> exact ratio.
 * Styled with POLARIS dual-color Electric Blue (#42C8FF) + Crimson (#FF405C) accents.
 */

const AXES = [
  { key: 'Analyseren', short: 'ANALYSEREN' },
  { key: 'Adviseren', short: 'ADVISEREN' },
  { key: 'Ontwerpen', short: 'ONTWERPEN' },
  { key: 'Realiseren', short: 'REALISEREN' },
  { key: 'Manage & Control', short: 'MANAGE & CTRL' },
];

export function parseScoreRatio(scoreStr) {
  const s = String(scoreStr || '');
  const m = s.match(/(\d+(?:\.\d+)?)\s*\(\s*(\d+(?:\.\d+)?)\s*\)/) || s.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
  if (!m) return { got: 0, max: 0, ratio: 0 };
  const got = Number(m[1]);
  const max = Number(m[2]);
  return { got, max, ratio: max > 0 ? Math.min(1, Math.max(0, got / max)) : 0 };
}

function levelColor(level) {
  const l = String(level || '').toLowerCase();
  if (l.includes('boven')) return 'var(--ok, #34d399)';
  if (l.includes('op niveau')) return 'var(--blue, #42C8FF)';
  if (l.includes('ontwikkeling')) return 'var(--crimson, #FF405C)';
  return 'var(--silver, #8996AA)';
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
      return `<polygon points="${pts}" fill="none" stroke="${
        s === 1 ? 'var(--blue-line, rgba(66,200,255,0.34))' : 'var(--line, rgba(234,242,255,0.1))'
      }" stroke-width="${s === 1 ? '1.15' : '0.9'}" ${s === 0.66 ? 'stroke-dasharray="3 3"' : ''}/>`;
    })
    .join('');

  const spokes = AXES.map((_, i) => {
    const [x, y] = pointAt(i, 1);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--line, rgba(234,242,255,0.1))" stroke-width="1"/>`;
  }).join('');

  const parsed = AXES.map((axis, i) => {
    const cell = kmRecord.scores[axis.key] || { score: '0 (0)', level: '' };
    const ratioObj = parseScoreRatio(cell.score);
    const [x, y] = pointAt(i, Math.max(0.08, ratioObj.ratio));
    const [lx, ly] = pointAt(i, 1.22);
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
        `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.8" fill="${p.color}" stroke="var(--void, #080B12)" stroke-width="1.5"/>`,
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
        <text x="${(p.lx + dx).toFixed(1)}" y="${(p.ly + dy + 11).toFixed(1)}" fill="var(--silver, #8996AA)" font-size="9" font-family="monospace" text-anchor="${anchor}">${pct}</text>
      `;
    })
    .join('');

  return `
    <svg class="competency-radar-svg" viewBox="0 0 350 248" role="img" aria-label="${kmRecord.code} competency radar">
      <defs>
        <radialGradient id="radarFillGrad" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stop-color="#42C8FF" stop-opacity="0.34"/>
          <stop offset="72%" stop-color="#147DCE" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#FF405C" stop-opacity="0.14"/>
        </radialGradient>
      </defs>
      <path d="M${cx} ${cy - 3.5} L${cx + 3.5} ${cy} L${cx} ${cy + 3.5} L${cx - 3.5} ${cy} Z" fill="#FF405C" opacity="0.85"/>
      ${rings}
      ${spokes}
      <polygon points="${dataPoly}" fill="url(#radarFillGrad)" stroke="#42C8FF" stroke-width="1.75" stroke-linejoin="round"/>
      ${vertices}
      ${labels}
    </svg>
  `;
}
