import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  PHYSICS_LAYERS,
  SCENARIO_PRESETS,
  rerollSeed,
  computeHeroTelemetry,
  generateAsciiGrid,
  calculateComputeEstimate,
  validateEmail,
  generateAccessReceiptCode,
} from './simulation';

test('rerollSeed produces a distinct valid hex seed format', () => {
  const first = '#A84-992F';
  const second = rerollSeed(first);
  const third = rerollSeed(second);

  assert.notEqual(second, first);
  assert.notEqual(third, second);
  assert.match(second, /^#[0-9A-F]{3}-[0-9A-F]{4}$/);
  assert.match(third, /^#[0-9A-F]{3}-[0-9A-F]{4}$/);
});

test('computeHeroTelemetry responds deterministically to preset, layer, and seed', () => {
  const wet = SCENARIO_PRESETS[0];
  const lidar = PHYSICS_LAYERS[0];
  const rain = PHYSICS_LAYERS[2];

  const a = computeHeroTelemetry(wet, lidar, '#A84-992F');
  const b = computeHeroTelemetry(wet, lidar, '#A84-992F');
  const c = computeHeroTelemetry(wet, rain, '#A84-992F');

  assert.deepEqual(a, b);
  assert.notEqual(a.physicsStepMs, c.physicsStepMs);
  assert.match(a.simToRealGap, /^\d+\.\d%$/);
  assert.match(a.physicsStepMs, /^\d+\.\d{2}ms$/);
});

test('generateAsciiGrid returns exact dimensions with valid ASCII elevation charset', () => {
  const lines = generateAsciiGrid({
    cols: 42,
    rows: 16,
    seed: '#A84-992F',
    phase: 0.5,
    profile: 'ridge',
  });

  assert.equal(lines.length, 16);
  for (const line of lines) {
    assert.equal(line.length, 42);
    assert.match(line, /^[ ·:+=#]+$/);
  }
});

test('calculateComputeEstimate scales nodes cleanly across cloud and onprem modes', () => {
  const cloudBase = calculateComputeEstimate('cloud', 1);
  const cloudScaled = calculateComputeEstimate('cloud', 4);
  const onPremBase = calculateComputeEstimate('onprem', 1);

  assert.equal(cloudBase.monthlyPriceLabel, '$2,400');
  assert.equal(cloudBase.parallelEnvs, 2048);
  assert.equal(cloudScaled.parallelEnvs, 8192);
  assert.equal(onPremBase.monthlyPriceLabel, '$2,100');
  assert.equal(onPremBase.framesPerMonthLabel, 'Unlimited local frames');
});

test('validateEmail rejects blank/invalid addresses and accepts valid work emails', () => {
  assert.equal(validateEmail('').valid, false);
  assert.equal(validateEmail('not-an-email').valid, false);
  assert.equal(validateEmail('engineer@autonomy.io').valid, true);
  assert.equal(validateEmail('engineer@autonomy.io').error, null);
});

test('generateAccessReceiptCode formats deterministic prefix per domain', () => {
  const code1 = generateAccessReceiptCode('lead@robotics.ai', 'Robotics');
  const code2 = generateAccessReceiptCode('lead@robotics.ai', 'Robotics');
  const code3 = generateAccessReceiptCode('lead@robotics.ai', 'Autonomy');

  assert.equal(code1, code2);
  assert.match(code1, /^ALB-ROB-[0-9A-F]{4}$/);
  assert.match(code3, /^ALB-AUT-[0-9A-F]{4}$/);
});
