import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  SOLWAY_DITHER_PALETTE,
  getBayerThreshold,
  quantizeDitherLevel,
  sampleAtmosphereField,
} from './footerDither';

test('getBayerThreshold stays strictly inside (0, 1) and tiles every 4 cells', () => {
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const value = getBayerThreshold(col, row);
      assert.ok(value > 0 && value < 1);
      assert.equal(value, getBayerThreshold(col + 4, row + 4));
    }
  }
});

test('sampleAtmosphereField stays clamped in [0, 1] and animates smoothly over time', () => {
  const topEdge = sampleAtmosphereField(0.5, 0.02, 0);
  const lowerHorizonT0 = sampleAtmosphereField(0.45, 0.72, 0);
  const lowerHorizonT4 = sampleAtmosphereField(0.45, 0.72, 4.2);

  assert.ok(topEdge >= 0 && topEdge <= 0.05, 'top edge fades cleanly to obsidian');
  assert.ok(lowerHorizonT0 > 0.2 && lowerHorizonT0 <= 1);
  assert.ok(lowerHorizonT4 >= 0 && lowerHorizonT4 <= 1);
  assert.notEqual(
    lowerHorizonT0,
    lowerHorizonT4,
    'field luminance evolves across time for live motion'
  );
});

test('quantizeDitherLevel produces deterministic bounded palette indices', () => {
  const levels = new Set<number>();
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      const level = quantizeDitherLevel(0.42, col, row);
      assert.ok(level >= 0 && level < SOLWAY_DITHER_PALETTE.length);
      levels.add(level);
    }
  }
  assert.ok(
    levels.size >= 2,
    'mid-tone luminance dithers across adjacent tonal steps within a 4x4 tile'
  );
  assert.equal(quantizeDitherLevel(0, 0, 0), 0);
  assert.equal(
    quantizeDitherLevel(1, 3, 3),
    SOLWAY_DITHER_PALETTE.length - 1
  );
});
