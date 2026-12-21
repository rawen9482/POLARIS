/**
 * Builds a safe SQLite FTS5 MATCH prefix query from arbitrary user text.
 * Quoting every token neutralizes FTS5 reserved operators (AND, OR, NOT, NEAR)
 * and punctuation such as hyphens or symbols (e.g., DP-23, C++).
 */
export function buildFtsQuery(raw, { maxTokens = 12 } = {}) {
  const cleaned = String(raw || '').replace(/\0/g, ' ').trim();
  if (!cleaned) return '';

  const tokens = cleaned
    .split(/\s+/)
    .map((t) => t.replace(/["'*():^~]/g, '').trim())
    .filter(Boolean)
    .slice(0, maxTokens);

  if (tokens.length === 0) return '';
  return tokens.map((t) => `"${t}"*`).join(' AND ');
}
