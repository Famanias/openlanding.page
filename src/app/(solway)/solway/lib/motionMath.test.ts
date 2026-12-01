import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  computeMagneticOffset,
  computeWordDelay,
  mapScrollToCurtainInset,
  mapScrollToParallax,
  tokenizeEditorialSegments,
} from './motionMath';

test('tokenizeEditorialSegments splits lines into word tokens preserving italic flags and sequential indices', () => {
  const tokenized = tokenizeEditorialSegments([
    [{ text: 'Quiet architecture for' }],
    [{ text: 'long northern light.', italic: true }],
  ]);

  assert.equal(tokenized.length, 2);
  assert.deepEqual(
    tokenized[0].map((t) => ({ word: t.word, italic: t.italic, index: t.index })),
    [
      { word: 'Quiet', italic: false, index: 0 },
      { word: 'architecture', italic: false, index: 1 },
      { word: 'for', italic: false, index: 2 },
    ]
  );
  assert.deepEqual(
    tokenized[1].map((t) => ({ word: t.word, italic: t.italic, index: t.index })),
    [
      { word: 'long', italic: true, index: 3 },
      { word: 'northern', italic: true, index: 4 },
      { word: 'light.', italic: true, index: 5 },
    ]
  );
});

test('computeWordDelay increases monotonically and caps spread cleanly', () => {
  assert.equal(computeWordDelay(0, 0.1, 0.05, 0.4), 0.1);
  assert.equal(computeWordDelay(2, 0.1, 0.05, 0.4), 0.2);
  assert.equal(computeWordDelay(20, 0.1, 0.05, 0.4), 0.5);
});

test('computeMagneticOffset centers at zero and clamps distance strictly to maxOffset', () => {
  const rect = { left: 100, top: 200, width: 160, height: 48 };
  const center = computeMagneticOffset(180, 224, rect, 7, 0.3);
  assert.deepEqual(center, { x: 0, y: 0 });

  const extreme = computeMagneticOffset(600, 500, rect, 7, 0.3);
  assert.ok(Math.hypot(extreme.x, extreme.y) <= 7.01);
  assert.ok(extreme.x > 0 && extreme.y > 0);
});

test('mapScrollToCurtainInset opens smoothly from maxInset to 0 and stays clamped', () => {
  assert.equal(mapScrollToCurtainInset(0, 14), 14);
  const mid = mapScrollToCurtainInset(0.3, 14);
  assert.ok(mid > 0 && mid < 14);
  assert.equal(mapScrollToCurtainInset(0.6, 14), 0);
  assert.equal(mapScrollToCurtainInset(1, 14), 0);
});

test('mapScrollToParallax maps [0, 1] symmetrically across [-range, +range]', () => {
  assert.equal(mapScrollToParallax(0, 24), -24);
  assert.equal(mapScrollToParallax(0.5, 24), 0);
  assert.equal(mapScrollToParallax(1, 24), 24);
});
