import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  computeExtractionProfile,
  computeScrollTelemetry,
  ROAST_PRESETS,
} from './extraction';

test('default medium omni preset produces dialed-in ~28s extraction at 9.0 bar', () => {
  const medium = ROAST_PRESETS.medium;
  const result = computeExtractionProfile({
    roast: 'medium',
    tempC: medium.recommendedTempC,
    preInfusionSec: medium.recommendedPreInfusionSec,
    grindMicrons: medium.recommendedGrindMicrons,
  });

  assert.equal(result.peakBar, 9.0);
  assert.equal(result.status, 'Dialed In');
  assert.equal(result.shotTimeSec, 28.2);
  assert.equal(result.doseGrams, 18.0);
  assert.ok(result.yieldGrams >= 35.5 && result.yieldGrams <= 37.5);
  assert.equal(result.curve.length, 65);
});

test('coarse grind speeds up extraction and lowers resistance below 9.0 bar', () => {
  const result = computeExtractionProfile({
    roast: 'medium',
    tempC: 89.0,
    preInfusionSec: 0,
    grindMicrons: 340,
  });

  assert.equal(result.status, 'Under-Extracted');
  assert.ok(result.shotTimeSec < 22.0);
  assert.ok(result.peakBar < 9.0);
});

test('very fine grind and high temperature produce over-extracted slow shot', () => {
  const result = computeExtractionProfile({
    roast: 'dark',
    tempC: 95.5,
    preInfusionSec: 7,
    grindMicrons: 185,
  });

  assert.equal(result.status, 'Over-Extracted');
  assert.ok(result.shotTimeSec > 36.0);
});

test('scroll telemetry maps 0 -> 1 cleanly from 0.0 bar to 9.0 bar, 28.0 s, 36.0 g', () => {
  const start = computeScrollTelemetry(0);
  assert.equal(start.pressureBar, 0.0);
  assert.equal(start.timerSec, 0.0);
  assert.equal(start.yieldGrams, 0.0);
  assert.equal(start.tempC, 93.0);

  const mid = computeScrollTelemetry(0.5);
  assert.equal(mid.pressureBar, 9.0);
  assert.equal(mid.timerSec, 14.0);
  assert.ok(mid.yieldGrams > 10 && mid.yieldGrams < 22);

  const end = computeScrollTelemetry(1);
  assert.equal(end.pressureBar, 9.0);
  assert.equal(end.timerSec, 28.0);
  assert.equal(end.yieldGrams, 36.0);
});
