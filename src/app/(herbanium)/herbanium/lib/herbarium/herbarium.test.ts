import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  evaluateExposureBreath,
  evaluateLeafFlutter,
  evaluateStemAngleOffset,
  LOOP_DURATION,
  normalizeLoopTime,
  sampleDeformedSpine,
} from './animation';
import { HERBARIUM_SPECIMENS } from './composition';
import {
  DEFAULT_DUAL_THEME,
  deriveHerbariumPalette,
  hexToRgb,
  hsvToRgb,
  hueSatToWheelPoint,
  relativeLuminance,
  rgbToHex,
  rgbToHsv,
  wheelPointToHueSat,
} from './palette';
import { createRng, fbm2D } from './prng';
import { LOGICAL_HEIGHT, LOGICAL_WIDTH } from './types';
import { computeViewportTransform } from './viewport';

test('PRNG and FBM noise are strictly deterministic for identical seeds', () => {
  const r1 = createRng(184309);
  const r2 = createRng(184309);
  for (let i = 0; i < 20; i++) {
    assert.equal(r1(), r2());
  }
  assert.equal(fbm2D(1.25, 2.75, 41, 4), fbm2D(1.25, 2.75, 41, 4));
});

test('16-second loop continuity holds exactly between t=0 and t=16 across all specimens', () => {
  assert.equal(LOOP_DURATION, 16);
  assert.equal(normalizeLoopTime(0), 0);
  assert.equal(normalizeLoopTime(16), 0);
  assert.equal(normalizeLoopTime(32), 0);

  for (const spec of HERBARIUM_SPECIMENS) {
    // Stem wave continuity
    for (const s of [0, 0.25, 0.5, 0.75, 1]) {
      const a0 = evaluateStemAngleOffset(s, 0, spec.motion);
      const a16 = evaluateStemAngleOffset(s, LOOP_DURATION, spec.motion);
      assert.ok(
        Math.abs(a0 - a16) < 1e-10,
        `Specimen ${spec.id} stem wave discontinuity at s=${s}: ${a0} vs ${a16}`
      );
    }

    // Spine tip continuity & root anchoring
    const spine0 = sampleDeformedSpine(spec.spine, 0, spec.motion, 24, false);
    const spine16 = sampleDeformedSpine(spec.spine, LOOP_DURATION, spec.motion, 24, false);

    assert.equal(spine0[0].x, spec.spine.rootX);
    assert.equal(spine0[0].y, spec.spine.rootY);

    const tip0 = spine0[spine0.length - 1];
    const tip16 = spine16[spine16.length - 1];
    assert.ok(Math.hypot(tip0.x - tip16.x, tip0.y - tip16.y) < 1e-8);

    // Leaf flutter continuity
    const f0 = evaluateLeafFlutter(0.7, 5, 0, spec.motion, false);
    const f16 = evaluateLeafFlutter(0.7, 5, LOOP_DURATION, spec.motion, false);
    assert.ok(Math.abs(f0.angleDelta - f16.angleDelta) < 1e-10);
    assert.ok(Math.abs(f0.twistScale - f16.twistScale) < 1e-10);
  }

  // Atmospheric exposure breath continuity
  const b0 = evaluateExposureBreath(0, false);
  const b16 = evaluateExposureBreath(LOOP_DURATION, false);
  assert.ok(Math.abs(b0.shiftX1 - b16.shiftX1) < 1e-10);
  assert.ok(Math.abs(b0.toneOpacity - b16.toneOpacity) < 1e-10);
});

test('stems deform elastically with visible tip sway while preserving arc length and anchored roots', () => {
  const tallGrass = HERBARIUM_SPECIMENS.find((s) => s.id === 'mid-center-left-tall-grass-1');
  assert.ok(tallGrass, 'Tall grass specimen should exist');

  const staticSpine = sampleDeformedSpine(tallGrass.spine, 0, tallGrass.motion, 28, true);
  const calcLength = (pts: typeof staticSpine) => {
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    }
    return total;
  };
  const restLength = calcLength(staticSpine);

  let maxTipDisplacement = 0;
  for (let t = 0; t < LOOP_DURATION; t += 0.5) {
    const deformed = sampleDeformedSpine(tallGrass.spine, t, tallGrass.motion, 28, false);
    // Root never detaches
    assert.equal(deformed[0].x, tallGrass.spine.rootX);
    assert.equal(deformed[0].y, tallGrass.spine.rootY);

    // Arc length preserved (no rubbery stretching)
    const len = calcLength(deformed);
    assert.ok(Math.abs(len - restLength) < 1e-6, `Arc length changed: ${len} vs ${restLength}`);

    const tip = deformed[deformed.length - 1];
    const restTip = staticSpine[staticSpine.length - 1];
    maxTipDisplacement = Math.max(maxTipDisplacement, Math.hypot(tip.x - restTip.x, tip.y - restTip.y));
  }

  assert.ok(
    maxTipDisplacement > 10,
    `Tall grass tip should sway visibly (>10px), got ${maxTipDisplacement.toFixed(2)}px`
  );
});

test('composition covers all 3 depth layers, all 6 botanical families, and preserves upper-left negative space', () => {
  const depths = new Set(HERBARIUM_SPECIMENS.map((s) => s.depth));
  assert.deepEqual(
    [...depths].sort(),
    ['background', 'foreground', 'midground']
  );

  const families = new Set(HERBARIUM_SPECIMENS.map((s) => s.family));
  for (const required of ['fern', 'eucalyptus', 'umbel', 'wildflower', 'grass', 'sprig'] as const) {
    assert.ok(families.has(required), `Missing botanical family: ${required}`);
  }

  // Ensure no foreground/midground specimens intrude into the serene upper-left Prussian blue negative space
  for (const spec of HERBARIUM_SPECIMENS) {
    if (spec.depth !== 'background') {
      const inUpperLeft =
        spec.spine.tipX > 150 &&
        spec.spine.tipX < 620 &&
        spec.spine.tipY < 400;
      assert.equal(
        inUpperLeft,
        false,
        `Specimen ${spec.id} intrudes into upper-left negative space (${spec.spine.tipX}, ${spec.spine.tipY})`
      );
    }
  }
});

test('responsive viewport transform covers every aspect ratio cleanly without empty edges', () => {
  const viewports = [
    [1440, 900],
    [1920, 1080],
    [1280, 720],
    [390, 844],
    [2560, 1080],
  ] as const;

  for (const [vw, vh] of viewports) {
    const tr = computeViewportTransform(vw, vh);
    const leftEdge = tr.offsetX;
    const rightEdge = tr.offsetX + LOGICAL_WIDTH * tr.scale;
    const topEdge = tr.offsetY;
    const bottomEdge = tr.offsetY + LOGICAL_HEIGHT * tr.scale;

    assert.ok(leftEdge <= 0.01, `Left gap exposed at ${vw}x${vh}: ${leftEdge}`);
    assert.ok(rightEdge >= vw - 0.01, `Right gap exposed at ${vw}x${vh}: ${rightEdge} < ${vw}`);
    assert.ok(topEdge <= 0.01, `Top gap exposed at ${vw}x${vh}: ${topEdge}`);
    assert.ok(bottomEdge >= vh - 0.01, `Bottom gap exposed at ${vw}x${vh}: ${bottomEdge} < ${vh}`);
  }
});

test('HSV/RGB/Hex and color wheel polar conversions round-trip accurately', () => {
  const samples = ['#102F50', '#E6EFDF', '#3A2317', '#123529', '#EBE5D8'];
  for (const hex of samples) {
    const rgb = hexToRgb(hex);
    const hsv = rgbToHsv(rgb);
    const back = rgbToHex(hsvToRgb(hsv));
    assert.equal(back, hex, `Round-trip mismatch for ${hex}: got ${back}`);
  }

  const pt = hueSatToWheelPoint(215, 0.72, 86);
  const backHs = wheelPointToHueSat(pt.dx, pt.dy, 86);
  assert.ok(Math.abs(backHs.h - 215) < 1e-6);
  assert.ok(Math.abs(backHs.s - 0.72) < 1e-6);
});

test('dual-color palette derivation produces monotonic exposure depth for dark and light papers', () => {
  const cyan = deriveHerbariumPalette(DEFAULT_DUAL_THEME);
  assert.equal(cyan.paperHex, '#102F50');
  assert.equal(cyan.floraHex, '#E6EFDF');

  // Dark paper -> flora tones brighten monotonically from ghostBlue to ivory
  assert.ok(relativeLuminance(cyan.tones.ghostBlue.rim) < relativeLuminance(cyan.tones.dustyBlue.rim));
  assert.ok(relativeLuminance(cyan.tones.dustyBlue.rim) < relativeLuminance(cyan.tones.paleCyan.rim));
  assert.ok(relativeLuminance(cyan.tones.paleCyan.rim) < relativeLuminance(cyan.tones.ivory.rim));

  // Inverted light paper -> flora tones darken monotonically from ghostBlue to ivory
  const parchment = deriveHerbariumPalette({ paperHex: '#EBE5D8', floraHex: '#1A2D42' });
  assert.ok(relativeLuminance(parchment.tones.ghostBlue.rim) > relativeLuminance(parchment.tones.dustyBlue.rim));
  assert.ok(relativeLuminance(parchment.tones.dustyBlue.rim) > relativeLuminance(parchment.tones.paleCyan.rim));
  assert.ok(relativeLuminance(parchment.tones.paleCyan.rim) > relativeLuminance(parchment.tones.ivory.rim));
});
