import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  addWaterRipple,
  computeAtmospherePhase,
  computeMagneticOffset,
  createParticleField,
  formatKanazawaTime,
  resolveBackgroundZone,
  sampleRippleDisplacement,
  stepWaterRipples,
  validateDispatchEmail,
} from './motion-physics';

test('resolveBackgroundZone maps viewport coordinates to obsidian, stone, and sand bands', () => {
  const bounds = { stoneStartY: 500, sandStartY: 1400, darkResumeY: 2000 };
  assert.equal(resolveBackgroundZone(120, bounds), 'obsidian');
  assert.equal(resolveBackgroundZone(600, bounds), 'stone');
  assert.equal(resolveBackgroundZone(1550, bounds), 'sand');
  assert.equal(resolveBackgroundZone(2100, bounds), 'obsidian');
});

test('computeAtmospherePhase morphs smoothly from molten embers to sakura petals', () => {
  const hero = computeAtmospherePhase(0.05);
  assert.equal(hero.emberFactor, 1);
  assert.equal(hero.petalFactor, 0);
  assert.ok(hero.driftDirection < 0, 'embers should float slightly upward');

  const transition = computeAtmospherePhase(0.41);
  assert.ok(transition.emberFactor > 0 && transition.emberFactor < 1);
  assert.ok(transition.petalFactor > 0 && transition.petalFactor < 1);

  const archive = computeAtmospherePhase(0.75);
  assert.equal(archive.petalFactor, 1);
  assert.equal(archive.emberFactor, 0);
  assert.equal(archive.driftDirection, 1);
});

test('computeMagneticOffset clamps displacement within max radius', () => {
  const center = computeMagneticOffset(100, 100, 100, 100, 0.3, 10);
  assert.deepEqual(center, { x: 0, y: 0 });

  const far = computeMagneticOffset(500, 500, 100, 100, 0.3, 10);
  assert.ok(Math.hypot(far.x, far.y) <= 10.01);

  const mild = computeMagneticOffset(110, 100, 100, 100, 0.25, 10);
  assert.equal(mild.x, 2.5);
  assert.equal(mild.y, 0);
});

test('water ripple lifecycle spawns, caps count, expands, and decays cleanly', () => {
  let ripples = addWaterRipple([], 100, 100, 120, 0.9, 2);
  ripples = addWaterRipple(ripples, 140, 110, 120, 0.9, 2);
  ripples = addWaterRipple(ripples, 180, 120, 120, 0.9, 2);
  assert.equal(ripples.length, 2, 'ring buffer should respect maxCount');

  const stepped = stepWaterRipples(ripples, 0.1);
  assert.ok(stepped[0].radius > ripples[0].radius);
  assert.ok(stepped[0].strength < ripples[0].strength);

  // Sample displacement near ring radius produces finite non-zero wave
  const disp = sampleRippleDisplacement(stepped, stepped[0].x + stepped[0].radius, stepped[0].y);
  assert.ok(Math.abs(disp) <= 18);

  // Advancing far past lifetime removes dissipated ripples
  let drained = stepped;
  for (let i = 0; i < 40; i++) {
    drained = stepWaterRipples(drained, 0.1);
  }
  assert.equal(drained.length, 0);
});

test('createParticleField builds deterministic particles within viewport bounds', () => {
  const fieldA = createParticleField(24, 1440, 900);
  const fieldB = createParticleField(24, 1440, 900);
  assert.equal(fieldA.length, 24);
  assert.deepEqual(fieldA, fieldB);
  assert.ok(fieldA.every((p) => p.x >= 0 && p.x <= 1440 && p.y >= 0 && p.y <= 900));
});

test('validateDispatchEmail accepts valid studio emails and rejects blanks or malformed strings', () => {
  assert.equal(validateDispatchEmail('').valid, false);
  assert.equal(validateDispatchEmail('invalid-email').valid, false);
  assert.equal(validateDispatchEmail('architect@studio.jp').valid, true);
});

test('formatKanazawaTime produces HH:MM:SS output', () => {
  const formatted = formatKanazawaTime(new Date('2026-12-25T10:00:00Z'));
  assert.match(formatted, /^\d{2}:\d{2}:\d{2}$/);
});
