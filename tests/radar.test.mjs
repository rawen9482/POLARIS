import test from 'node:test';
import assert from 'node:assert/strict';
import { parseScoreRatio, renderCompetencyRadar } from '../src/ui-shared/radar.mjs';

test('parseScoreRatio parses standard score strings and handles edge cases', () => {
  assert.deepEqual(parseScoreRatio('22 (28)'), { got: 22, max: 28, ratio: 22 / 28 });
  assert.deepEqual(parseScoreRatio('6 (9)'), { got: 6, max: 9, ratio: 6 / 9 });
  assert.deepEqual(parseScoreRatio('10 (0)'), { got: 10, max: 0, ratio: 0 });
  assert.deepEqual(parseScoreRatio(''), { got: 0, max: 0, ratio: 0 });
  assert.deepEqual(parseScoreRatio(null), { got: 0, max: 0, ratio: 0 });
  // Clamps out-of-range ratios safely to [0, 1]
  assert.equal(parseScoreRatio('15 (10)').ratio, 1);
});

test('renderCompetencyRadar produces a valid 5-axis SVG polygon from assessment records', () => {
  const sampleRecord = {
    code: 'KM-TEST',
    scores: {
      Analyseren: { score: '16 (20)', level: 'Op niveau' },
      Adviseren: { score: '9 (10)', level: 'Boven niveau' },
      Ontwerpen: { score: '14 (20)', level: 'Op niveau' },
      Realiseren: { score: '8 (20)', level: 'In ontwikkeling' },
      'Manage & Control': { score: '10 (15)', level: 'Op niveau' },
    },
  };

  const svg = renderCompetencyRadar(sampleRecord);
  assert.match(svg, /<svg[^>]*class="competency-radar-svg"/);
  assert.match(svg, /aria-label="KM-TEST competency radar"/);
  assert.match(svg, /ANALYSEREN/);
  assert.match(svg, /MANAGE & CTRL/);
  assert.match(svg, /16\/20/);
  assert.match(svg, /8\/20/);
  assert.doesNotMatch(svg, /NaN/);

  // 3 reference rings + 1 data polygon = 4 <polygon> elements
  const polyMatches = svg.match(/<polygon /g) || [];
  assert.equal(polyMatches.length, 4);

  // 5 vertex markers
  const circleMatches = svg.match(/<circle /g) || [];
  assert.equal(circleMatches.length, 5);
});

test('renderCompetencyRadar degrades gracefully when no scores exist', () => {
  const empty = renderCompetencyRadar(null);
  assert.match(empty, /No Kennismeting data available/);
  assert.doesNotMatch(empty, /<svg/);
});
