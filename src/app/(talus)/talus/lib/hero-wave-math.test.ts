import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  HERO_WAVE_RIBBONS,
  MAX_WAVE_DPR,
  REDUCED_MOTION_WAVE_TIME,
  clampWaveDpr,
  evaluateHorizontalEnvelope,
  evaluateWaveRibbonY,
  stepDampedValue,
} from './hero-wave-math';

test('clampWaveDpr bounds invalid, fractional, and high-DPI values safely', () => {
  assert.equal(clampWaveDpr(0), 1);
  assert.equal(clampWaveDpr(-2), 1);
  assert.equal(clampWaveDpr(Number.NaN), 1);
  assert.equal(clampWaveDpr(1), 1);
  assert.equal(clampWaveDpr(1.25), 1.25);
  assert.equal(clampWaveDpr(3), MAX_WAVE_DPR);
});

test('stepDampedValue smoothly approaches target without overshooting', () => {
  const next = stepDampedValue(0, 1, 6, 0.016);
  assert.ok(next > 0 && next < 1);
  assert.equal(stepDampedValue(0.4, 1, 6, 0), 0.4);
  assert.equal(stepDampedValue(0.4, 1, 6, -0.5), 0.4);

  let value = 0;
  for (let i = 0; i < 120; i += 1) {
    value = stepDampedValue(value, 1, 8, 0.016);
  }
  assert.ok(value > 0.99 && value <= 1);
});

test('evaluateWaveRibbonY evolves continuously over time and stays within hero bounds', () => {
  assert.ok(HERO_WAVE_RIBBONS.length >= 4);
  assert.ok(REDUCED_MOTION_WAVE_TIME > 0);

  for (const ribbon of HERO_WAVE_RIBBONS) {
    const y0 = evaluateWaveRibbonY(ribbon, 0.25, 0, 0);
    const y1 = evaluateWaveRibbonY(ribbon, 0.25, 1.35, 0);
    assert.notEqual(y0, y1, `Ribbon ${ribbon.id} should move over time`);
    assert.ok(Math.abs(y0) < 0.75, `Ribbon ${ribbon.id} initial displacement out of bounds: ${y0}`);
    assert.ok(Math.abs(y1) < 0.75, `Ribbon ${ribbon.id} moved displacement out of bounds: ${y1}`);
  }
});

test('evaluateHorizontalEnvelope dissolves cleanly to zero at the stage edges', () => {
  assert.equal(evaluateHorizontalEnvelope(-1), 0);
  assert.equal(evaluateHorizontalEnvelope(1), 0);
  const center = evaluateHorizontalEnvelope(0);
  const shoulder = evaluateHorizontalEnvelope(0.44);
  assert.ok(center > 0.5 && center <= 1);
  assert.ok(shoulder > center, 'Shoulders flanking the command box should glow brighter than center');
  assert.equal(evaluateHorizontalEnvelope(-0.44), shoulder);
});
