import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  evaluateIntroReveal,
  getIntroStageMeta,
} from './IntroRevealTimeline';
import { WindField } from './WindField';
import {
  ClothAndBridgeSystem,
  evaluatePennantWaveY,
} from './ClothAndBridgeSystem';
import { PALETTES, lerpColor, lerpPalette } from '../utils/palette';
import { computeStageTransform, STAGE_HEIGHT, STAGE_WIDTH } from '../utils/math';

test('IntroRevealTimeline evaluates all 4 stages deterministically and hands off seamlessly', () => {
  const start = evaluateIntroReveal(0);
  assert.equal(start.stageId, 'paper-sky');
  assert.equal(start.skyWash, 0);
  assert.equal(start.mainRockInk, 0);
  assert.equal(start.lifeBlend, 0);

  // Stage 2: Ink drafting precedes gouache color fill
  const midDraft = evaluateIntroReveal(0.32);
  assert.equal(midDraft.stageId, 'ink-drafting');
  assert.ok(
    midDraft.mainRockInk > midDraft.mainRockFill,
    'Ink stroke drafting must lead color fill'
  );
  assert.equal(midDraft.lifeBlend, 0);

  // Stage 3: Cloud sea & foreground promontory
  const cloudStage = evaluateIntroReveal(0.6);
  assert.equal(cloudStage.stageId, 'cloud-promontory');
  assert.ok(cloudStage.cloudsFarReveal > 0.8);
  assert.ok(cloudStage.grassSprout > 0);

  // Stage 4: Wind awakening ramps smoothly into lifeBlend
  const awakening = evaluateIntroReveal(0.8);
  assert.equal(awakening.stageId, 'wind-awakening');
  assert.ok(awakening.windmillRamp > 0 && awakening.windmillRamp < 1);
  assert.ok(awakening.lifeBlend > 0 && awakening.lifeBlend < 1);

  // Completed living loop
  const done = evaluateIntroReveal(1);
  assert.equal(done.stageId, 'living-loop');
  assert.equal(done.lifeBlend, 1);
  assert.equal(done.windmillRamp, 1);
  assert.equal(done.gliderEnter, 1);

  // Clamping out-of-range inputs
  assert.equal(evaluateIntroReveal(-0.5).progress, 0);
  assert.equal(evaluateIntroReveal(2.5).progress, 1);
  assert.equal(getIntroStageMeta(1).stageLabel, 'Living Loop');
});

test('WindField produces coherent left-to-right prevailing breeze and decays pointer eddies', () => {
  const field = new WindField();
  field.setStrength(1.0);
  const calm = field.sample(1200, 300, 1.5);
  assert.ok(calm.vx > 0, 'Prevailing breeze must flow left-to-right (vx > 0)');

  field.setStrength(2.0);
  const gale = field.sample(1200, 300, 1.5);
  assert.ok(gale.vx > calm.vx * 1.5, 'Higher windStrength must scale breeze');

  // Inject local pointer gust and verify impulse then decay
  field.setStrength(1.0);
  const before = field.sample(500, 500, 3.0);
  field.injectPointerGust(500, 500, 700, -400);
  const during = field.sample(500, 500, 3.0);
  assert.ok(during.vx > before.vx, 'Pointer gust should boost local vx');

  for (let i = 0; i < 40; i++) {
    field.update(0.1);
  }
  const after = field.sample(500, 500, 3.0);
  assert.ok(
    Math.abs(after.vx - before.vx) < 0.05,
    'Pointer gust eddy should smoothly decay back to baseline'
  );
});

test('Palette interpolation blends smoothly between Morning, Noon, and Dusk', () => {
  assert.equal(lerpColor('#000000', '#ffffff', 0), '#000000');
  assert.equal(lerpColor('#000000', '#ffffff', 1), '#ffffff');
  assert.equal(lerpColor('#000000', '#ffffff', 0.5), '#808080');

  const mid = lerpPalette(PALETTES.morning, PALETTES.dusk, 0.5);
  assert.notEqual(mid.skyZenith, PALETTES.morning.skyZenith);
  assert.notEqual(mid.skyZenith, PALETTES.dusk.skyZenith);
  assert.ok(
    PALETTES.dusk.windowGlowStrength > PALETTES.morning.windowGlowStrength,
    'Alpenglow Dusk should illuminate citadel windows more strongly than Morning'
  );
});

test('computeStageTransform covers viewport cleanly and right-anchors mobile on the citadel', () => {
  // Desktop 16:9 exact fit
  const hd = computeStageTransform(1920, 1080);
  assert.equal(hd.scale, 1);
  assert.equal(hd.offsetX, 0);
  assert.equal(hd.offsetY, 0);

  // Mobile portrait (390x844): covers full height without blank margins & keeps citadel (~x=1450) in view
  const mobile = computeStageTransform(390, 844);
  assert.ok(mobile.scale >= 844 / STAGE_HEIGHT);
  assert.ok(mobile.offsetX <= 0);
  assert.ok(mobile.visibleLeft < 1450 && mobile.visibleRight > 1450, 'Main citadel must remain framed on mobile');

  // Ultrawide (2560x900): covers full width without blank margins
  const wide = computeStageTransform(2560, 900);
  assert.ok(wide.scale >= 2560 / STAGE_WIDTH);
  assert.ok(wide.offsetY <= 0);
});

test('ClothAndBridgeSystem advances flag wave phase monotonically with bounded tip velocity at long runtimes', () => {
  const wind = new WindField();
  const cloth = new ClothAndBridgeSystem();

  let prevPhase = cloth.getClothPhase();
  let prevTipY = evaluatePennantWaveY(1, 112, 0.056, 2.3, prevPhase, 0.2, 1.0, 1.0);
  let maxDeltaY = 0;

  // Simulate across 180s (including large wind strength jumps) at 60 FPS
  const dt = 1 / 60;
  for (let step = 1; step <= 180 * 60; step++) {
    const t = step * dt;
    if (step === 3000) wind.setStrength(2.0);
    if (step === 6000) wind.setStrength(0.3);
    if (step === 9000) wind.setStrength(1.2);

    cloth.update(dt, wind, t);
    const phase = cloth.getClothPhase();
    const dPhase = phase - prevPhase;
    assert.ok(dPhase > 0, 'Cloth wave phase must always advance smoothly forward');
    assert.ok(dPhase < 0.05, 'Cloth wave phase step per frame must stay gently bounded');

    const tipY = evaluatePennantWaveY(
      1,
      112,
      0.056,
      2.3,
      phase,
      0.2,
      cloth.getSmoothedWind(),
      1.0
    );
    maxDeltaY = Math.max(maxDeltaY, Math.abs(tipY - prevTipY));
    prevPhase = phase;
    prevTipY = tipY;
  }

  assert.ok(
    maxDeltaY < 0.8,
    `Flag tip frame-to-frame jump (${maxDeltaY.toFixed(3)}px) must remain silky smooth with zero glitching`
  );
});
