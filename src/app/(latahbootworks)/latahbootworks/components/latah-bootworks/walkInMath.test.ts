import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  computeOverlayStates,
  computeRawScrollProgress,
  mapProgressToVideoTime,
  stepSmoothedProgress,
} from './walkInMath';

test('computeRawScrollProgress maps stage geometry cleanly across [0, 1]', () => {
  // viewport = 900, nav = 64 => stickyHeight = 836; stageHeight = 2880 => scrollable = 2044
  assert.equal(computeRawScrollProgress(64, 2880, 900, 64), 0);
  assert.equal(computeRawScrollProgress(200, 2880, 900, 64), 0);

  const midTop = 64 - 1022;
  assert.equal(computeRawScrollProgress(midTop, 2880, 900, 64), 0.5);

  const endTop = 64 - 2044;
  assert.equal(computeRawScrollProgress(endTop, 2880, 900, 64), 1);
  assert.equal(computeRawScrollProgress(-5000, 2880, 900, 64), 1);
});

test('mapProgressToVideoTime enforces start dead-zone, linear scrub, and end dwell', () => {
  const duration = 10;
  const maxEnd = 9.96;

  // Start dwell [0.00, 0.04]
  assert.equal(mapProgressToVideoTime(0, duration), 0);
  assert.equal(mapProgressToVideoTime(0.04, duration), 0);

  // Midpoint of active scrub (0.04 + 0.45 = 0.49)
  const mid = mapProgressToVideoTime(0.49, duration);
  assert.ok(Math.abs(mid - maxEnd * 0.5) < 0.001);

  // End dwell [0.94, 1.00]
  assert.equal(mapProgressToVideoTime(0.94, duration), maxEnd);
  assert.equal(mapProgressToVideoTime(1, duration), maxEnd);

  // Degenerate duration safety
  assert.equal(mapProgressToVideoTime(0.5, 0), 0);
  assert.equal(mapProgressToVideoTime(0.5, Number.NaN), 0);
});

test('computeOverlayStates separates Hero, open walk-in window, and 1.0 Inside Latah', () => {
  const atStart = computeOverlayStates(0);
  assert.equal(atStart.heroOpacity, 1);
  assert.equal(atStart.heroTranslateY, 0);
  assert.equal(atStart.heroInteractive, true);
  assert.equal(atStart.insideOpacity, 0);
  assert.equal(atStart.insideInteractive, false);
  assert.equal(atStart.scrimOpacity, 1);

  // Open walk-in transit window (porch climb & door swing unobstructed)
  const midWalk = computeOverlayStates(0.5);
  assert.equal(midWalk.heroOpacity, 0);
  assert.equal(midWalk.insideOpacity, 0);
  assert.equal(midWalk.heroInteractive, false);
  assert.equal(midWalk.insideInteractive, false);
  assert.equal(midWalk.scrimOpacity, 0.25);

  // Resting interior state (1.0 Inside Latah)
  const atEnd = computeOverlayStates(0.96);
  assert.equal(atEnd.heroOpacity, 0);
  assert.equal(atEnd.heroInteractive, false);
  assert.equal(atEnd.insideOpacity, 1);
  assert.equal(atEnd.insideTranslateY, 0);
  assert.equal(atEnd.insideInteractive, true);
  assert.equal(atEnd.scrimOpacity, 1);
});

test('stepSmoothedProgress is frame-rate independent and snaps cleanly when settled', () => {
  // One 60Hz step vs two 120Hz steps should reach the exact same value
  const oneStep60 = stepSmoothedProgress(0, 1, 1 / 60, 9.5);
  const twoSteps120 = stepSmoothedProgress(
    stepSmoothedProgress(0, 1, 1 / 120, 9.5),
    1,
    1 / 120,
    9.5,
  );
  assert.ok(Math.abs(oneStep60 - twoSteps120) < 1e-6);

  // Large dt spike is clamped to 0.1s
  const hugeDt = stepSmoothedProgress(0, 1, 5.0, 9.5);
  const clampedDt = stepSmoothedProgress(0, 1, 0.1, 9.5);
  assert.equal(hugeDt, clampedDt);

  // Snaps directly to target when within epsilon
  assert.equal(stepSmoothedProgress(0.9998, 1, 1 / 60, 9.5), 1);
});
