import assert from 'node:assert/strict';
import { test } from 'vitest';
import { BOOT_CUTOUT_MANIFEST, type BootCutoutKey } from '../../data/latahMedia';
import {
  computeBezierFlightKeyframes,
  computeCarouselSlotPose,
  computeCircularOffset,
  computeFitBox,
  computeGiantWordScale,
  computeLayerParallaxTransform,
  computeParallaxStep,
  computeSharedMaxAspectRatio,
  resolveFilteredActiveBuild,
  resolveNextBuildIndex,
} from './bootStageMath';

const KEYS: BootCutoutKey[] = [
  'builderpro',
  'hotshot',
  'falcon',
  'overlander',
  'lineman',
  'station',
  'ranger',
  'packer',
  'mocwork',
  'urbanlogger',
];

test('computeFitBox aligns all 10 transparent cut-outs to bottom: 0 with exact relative shaft heights and zero distortion', () => {
  const inputs = KEYS.map((key) => {
    const asset = BOOT_CUTOUT_MANIFEST[key];
    return {
      bbox: asset.bbox,
      imgWidth: asset.width,
      imgHeight: asset.height,
      shaftScale: asset.shaftScale,
    };
  });

  const sharedAr = computeSharedMaxAspectRatio(inputs);
  assert.ok(sharedAr > 1 && sharedAr < 1.3, `Expected realistic sharedAr, got ${sharedAr}`);

  const layouts = Object.fromEntries(
    KEYS.map((key) => {
      const asset = BOOT_CUTOUT_MANIFEST[key];
      return [key, computeFitBox(asset.bbox, asset.width, asset.height, sharedAr, asset.shaftScale)];
    }),
  );

  for (const key of KEYS) {
    const l = layouts[key];
    const asset = BOOT_CUTOUT_MANIFEST[key];
    assert.equal(l.boxBottomPct, 0, `${key} must rest flush on sole floor bottom: 0`);
    assert.ok(l.boxWidthPct > 0 && l.boxWidthPct <= 100.01, `${key} width fits inside shared box`);
    assert.ok(l.boxLeftPct >= -0.01 && l.boxLeftPct <= 50, `${key} centered horizontally`);

    // Zero distortion check: rendered image aspect matches natural aspect ratio
    const renderedImgW = (l.boxWidthPct / 100) * sharedAr * (l.imgWidthPct / 100);
    const renderedImgH = (l.boxHeightPct / 100) * (l.imgHeightPct / 100);
    const renderedAr = renderedImgW / renderedImgH;
    const naturalAr = asset.width / asset.height;
    assert.ok(
      Math.abs(renderedAr - naturalAr) < 0.002,
      `${key} aspect ratio distorted: rendered ${renderedAr} vs natural ${naturalAr}`,
    );
  }

  // Relative shaft height hierarchy: 10"/12" > 8" > 6"
  assert.equal(layouts.builderpro.boxHeightPct, 100);
  assert.equal(layouts.hotshot.boxHeightPct, 100);
  assert.equal(layouts.lineman.boxHeightPct, 100);
  assert.equal(layouts.station.boxHeightPct, 100);
  assert.equal(layouts.overlander.boxHeightPct, 90);
  assert.equal(layouts.ranger.boxHeightPct, 90);
  assert.equal(layouts.packer.boxHeightPct, 90);
  assert.equal(layouts.mocwork.boxHeightPct, 90);
  assert.equal(layouts.urbanlogger.boxHeightPct, 82);
  assert.equal(layouts.falcon.boxHeightPct, 80);
});

test('computeBezierFlightKeyframes generates 17 smooth arc frames matching theatrical spec (scale 1->0.12, -14deg, final 10% fade)', () => {
  const start = { left: 500, top: 320, width: 320, height: 280 };
  const end = { left: 1240, top: 18, width: 96, height: 44 };
  const frames = computeBezierFlightKeyframes(start, end, 16);

  assert.equal(frames.length, 17);
  assert.equal(frames[0].offset, 0);
  assert.equal(frames[0].dx, 0);
  assert.equal(frames[0].dy, 0);
  assert.equal(frames[0].scale, 1);
  assert.equal(frames[0].opacity, 1);

  const last = frames[frames.length - 1];
  const expectedDx = end.left + end.width / 2 - (start.left + start.width / 2);
  const expectedDy = end.top + end.height / 2 - (start.top + start.height / 2);
  assert.ok(Math.abs(last.dx - expectedDx) < 0.05);
  assert.ok(Math.abs(last.dy - expectedDy) < 0.05);
  assert.equal(last.scale, 0.12);
  assert.equal(last.rotateDeg, -14);
  assert.equal(last.opacity, 0);

  // Midpoint lifts above straight-line chord due to -140px control point
  const mid = frames[8];
  const linearMidDy = expectedDy / 2;
  assert.ok(mid.dy < linearMidDy - 40, 'Quadratic Bezier arc must curve cleanly upward');
  assert.equal(mid.opacity, 1);
});

test('computeParallaxStep keeps boot planted on Y=0 with grounded tilt and computes perimeter depth', () => {
  const step = computeParallaxStep(0, 0, 1, -0.5, 0.5);
  assert.equal(step.mx, 0.5);
  assert.equal(step.my, -0.25);
  assert.equal(step.settled, false);
  assert.equal(step.bootTransform, 'translate3d(3px, 0px, 0px) rotateY(3.5deg) rotateX(1deg)');

  const layer = computeLayerParallaxTransform(step.mx, step.my, 12);
  assert.equal(layer, 'translate3d(-6px, 1.8px, 0px)');

  const settled = computeParallaxStep(0.0005, -0.0005, 0, 0, 0.07);
  assert.equal(settled.settled, true);
  assert.equal(settled.mx, 0);
  assert.equal(settled.my, 0);
});

test('computeGiantWordScale and navigation helpers keep split names balanced and filter switching safe', () => {
  const sHotshot = computeGiantWordScale('Hot', 'Shot');
  const sBuilder = computeGiantWordScale('Builder', 'Pro');
  const sOverlander = computeGiantWordScale('Over', 'Lander');
  assert.equal(sHotshot, 1);
  assert.ok(sBuilder < 1 && sBuilder > 0.75);
  assert.ok(sOverlander < 1 && sOverlander > 0.75);

  assert.equal(resolveNextBuildIndex(0, -1, 4, true), 3);
  assert.equal(resolveNextBuildIndex(0, -1, 4, false), 0);
  assert.equal(resolveNextBuildIndex(3, 1, 4, false), 3);
  assert.equal(resolveNextBuildIndex(0, 1, 1, true), 0);

  assert.equal(resolveFilteredActiveBuild('falcon', ['builderpro', 'overlander']), 'builderpro');
  assert.equal(resolveFilteredActiveBuild('hotshot', ['hotshot']), 'hotshot');
});

test('computeCircularOffset and computeCarouselSlotPose keep selected boot dead-center with symmetric flanking', () => {
  // Active index 0 in 10-boot ring: 0 centered, 9 at -1, 1 at +1, 5 at +5 (hidden back seam)
  assert.equal(computeCircularOffset(0, 0, 10), 0);
  assert.equal(computeCircularOffset(1, 0, 10), 1);
  assert.equal(computeCircularOffset(9, 0, 10), -1);
  assert.equal(computeCircularOffset(6, 0, 10), -4);
  assert.equal(computeCircularOffset(5, 0, 10), 5);

  // Active index 9 wraps cleanly to 0 at +1 and 8 at -1
  assert.equal(computeCircularOffset(9, 9, 10), 0);
  assert.equal(computeCircularOffset(0, 9, 10), 1);
  assert.equal(computeCircularOffset(8, 9, 10), -1);

  const center = computeCarouselSlotPose(0);
  const left1 = computeCarouselSlotPose(-1);
  const right1 = computeCarouselSlotPose(1);
  const seam = computeCarouselSlotPose(5);

  assert.equal(center.xUnits, 0);
  assert.ok(center.scale > right1.scale);
  assert.equal(center.opacity, 1);
  assert.equal(center.interactive, true);

  // Perfect horizontal symmetry on flanking slots
  assert.equal(left1.xUnits, -right1.xUnits);
  assert.equal(left1.scale, right1.scale);
  assert.equal(left1.opacity, right1.opacity);

  // Opposite seam slot stays invisible and non-interactive so wraps never fly across center
  assert.equal(seam.opacity, 0);
  assert.equal(seam.interactive, false);
});
