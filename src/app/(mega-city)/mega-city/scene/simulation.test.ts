import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  BASE_CAMERA,
  createMainRailwaySpline,
  createParallaxCamera,
  generatePierPlacements,
  projectPoint,
  TrainTrafficEngine,
  v3Dot,
  v3Len,
  v3Sub,
} from './railwayMath';
import { computeIntroProgress, INTRO_DURATION_SEC } from './introTimeline';
import { computeViewportTransform, SCENE_HEIGHT, SCENE_WIDTH } from './palette';

test('TrackSpline has uniform arc-length parameterization and orthonormal frames', () => {
  const spline = createMainRailwaySpline();
  assert.ok(spline.totalLength > 450, `Expected spline length > 450, got ${spline.totalLength}`);

  const fStart = spline.getFrameAtDistance(10);
  const fMid = spline.getFrameAtDistance(spline.totalLength * 0.45);
  const fEnd = spline.getFrameAtDistance(spline.totalLength - 10);

  for (const frame of [fStart, fMid, fEnd]) {
    assert.ok(Math.abs(v3Len(frame.tangent) - 1) < 1e-3, 'tangent must be unit length');
    assert.ok(Math.abs(v3Len(frame.right) - 1) < 1e-3, 'right must be unit length');
    assert.ok(Math.abs(v3Len(frame.up) - 1) < 1e-3, 'up must be unit length');
    assert.ok(Math.abs(v3Dot(frame.tangent, frame.right)) < 1e-3, 'tangent ⟂ right');
    assert.ok(Math.abs(v3Dot(frame.tangent, frame.up)) < 1e-3, 'tangent ⟂ up');
  }
});

test('Projected railway sweeps from lower foreground -> right curve -> left curve -> far right horizon', () => {
  const spline = createMainRailwaySpline();
  const pEntry = projectPoint(spline.getPointAtDistance(20), BASE_CAMERA);
  const pRightBend = projectPoint(spline.getPointAtDistance(78), BASE_CAMERA);
  const pLeftBend = projectPoint(spline.getPointAtDistance(225), BASE_CAMERA);
  const pFarRight = projectPoint(spline.getPointAtDistance(430), BASE_CAMERA);

  assert.ok(pEntry.visible && pRightBend.visible && pLeftBend.visible && pFarRight.visible);
  // Perspective Y rises toward horizon (smaller screen Y as depth grows)
  assert.ok(pEntry.y > pRightBend.y, 'foreground must sit lower on screen than right curve');
  assert.ok(pRightBend.y > pLeftBend.y, 'right curve must sit lower than left curve');
  assert.ok(pLeftBend.y > pFarRight.y, 'left curve must sit lower than far viaduct');

  // Horizontal S-curve geometry: entry left-of-bend -> right apex -> left apex -> far right exit
  assert.ok(pRightBend.x > pEntry.x + 250, 'railway must sweep right from foreground');
  assert.ok(pLeftBend.x < pRightBend.x - 180, 'railway must sweep back left in midground');
  assert.ok(pFarRight.x > pLeftBend.x + 260, 'railway must sweep right again in far distance');
});

test('Articulated train carriages maintain consistent world-space spacing around tight curves', () => {
  const spline = createMainRailwaySpline();
  const engine = new TrainTrafficEngine(spline);
  const train = engine.trains[0];

  // Position train squarely across the foreground-right S-curve
  train.headDistance = 115;
  const carriages = engine.getCarriages(train);
  assert.equal(carriages.length, train.def.carriageCount);

  const expectedCenterStep = train.def.carriageLength + train.def.couplerGap;
  for (let i = 0; i < carriages.length - 1; i++) {
    const a = carriages[i];
    const b = carriages[i + 1];
    const arcDelta = Math.abs(a.centerDist - b.centerDist);
    assert.ok(
      Math.abs(arcDelta - expectedCenterStep) < 1e-4,
      `Arc spacing mismatch: ${arcDelta} vs ${expectedCenterStep}`
    );
    // Euclidean distance between carriage centers on an outer curve can slightly exceed centerline arc step
    const euclid = v3Len(v3Sub(a.centerFrame.pos, b.centerFrame.pos));
    assert.ok(
      euclid <= expectedCenterStep * 1.1 && euclid > expectedCenterStep * 0.85,
      `Carriage articulation chord distance out of range: ${euclid}`
    );
  }
});

test('Traffic engine prevents same-track collisions across extended simulation', () => {
  const spline = createMainRailwaySpline();
  const engine = new TrainTrafficEngine(spline);

  // Simulate 120 seconds of traffic in 50ms increments
  for (let step = 0; step < 2400; step++) {
    engine.step(0.05);
    for (let i = 0; i < engine.trains.length; i++) {
      for (let j = i + 1; j < engine.trains.length; j++) {
        const a = engine.trains[i];
        const b = engine.trains[j];
        if (a.def.trackIndex !== b.def.trackIndex) continue;

        const aMin = Math.min(a.headDistance, a.headDistance - a.def.direction * a.totalTrainLength);
        const aMax = Math.max(a.headDistance, a.headDistance - a.def.direction * a.totalTrainLength);
        const bMin = Math.min(b.headDistance, b.headDistance - b.def.direction * b.totalTrainLength);
        const bMax = Math.max(b.headDistance, b.headDistance - b.def.direction * b.totalTrainLength);

        const overlap = Math.min(aMax, bMax) - Math.max(aMin, bMin);
        assert.ok(overlap < -5, `Same-track train collision detected at step ${step}: overlap=${overlap}`);
      }
    }
  }
});

test('Parallax camera shifts smoothly without breaking projection visibility', () => {
  const spline = createMainRailwaySpline();
  const camLeft = createParallaxCamera(-1, 0.5);
  const camRight = createParallaxCamera(1, -0.5);
  const pt = spline.getPointAtDistance(120);
  const pL = projectPoint(pt, camLeft);
  const pR = projectPoint(pt, camRight);
  assert.ok(pL.visible && pR.visible);
  assert.ok(Math.abs(pL.x - pR.x) > 5 && Math.abs(pL.x - pR.x) < 120);
});

test('Pier placements span the visible viaduct and separate foreground trusses from distant portals', () => {
  const spline = createMainRailwaySpline();
  const piers = generatePierPlacements(spline);
  assert.ok(piers.length >= 10);
  assert.equal(piers[0].style, 'truss-tower');
  assert.equal(piers[piers.length - 1].style, 'concrete-portal');
});

test('Intro timeline maps all 5 phases cleanly and reaches complete state', () => {
  const p0 = computeIntroProgress(0);
  assert.equal(p0.phaseName, 'phase-1-first-light');
  assert.equal(p0.isComplete, false);
  assert.equal(p0.sunFill, 0);

  const p2 = computeIntroProgress(2.5);
  assert.equal(p2.phaseName, 'phase-2-distant-city');
  assert.equal(p2.sunFill, 1);
  assert.ok(p2.distantSkylineDraw > 0.5);

  const p3 = computeIntroProgress(5.0);
  assert.equal(p3.phaseName, 'phase-3-industrial-construction');
  assert.ok(p3.railwayDeck > 0.2);

  const p4 = computeIntroProgress(7.2);
  assert.equal(p4.phaseName, 'phase-4-city-activation');
  assert.ok(p4.foregroundReveal > 0.7 && p4.lightsActivation > 0.3);

  const pEnd = computeIntroProgress(INTRO_DURATION_SEC);
  assert.equal(pEnd.phaseName, 'phase-5-living');
  assert.equal(pEnd.isComplete, true);
  assert.equal(pEnd.blueprintAlpha, 0);
  assert.equal(pEnd.trainMotionFactor, 1);
});

test('Viewport transform covers desktop, ultrawide, and mobile viewports edge-to-edge without margins', () => {
  for (const [w, h] of [
    [1440, 900],
    [2560, 1080],
    [390, 844],
  ]) {
    const vt = computeViewportTransform(w, h);
    assert.ok(vt.offsetX <= 0.001, `Left margin detected on ${w}x${h}`);
    assert.ok(vt.offsetY <= 0.001, `Top margin detected on ${w}x${h}`);
    assert.ok(vt.offsetX + SCENE_WIDTH * vt.scale >= w - 0.5, `Right gap on ${w}x${h}`);
    assert.ok(vt.offsetY + SCENE_HEIGHT * vt.scale >= h - 0.5, `Bottom gap on ${w}x${h}`);
  }
});
