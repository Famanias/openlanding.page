import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  clampMagneticOffset,
  computeParallaxRange,
  splitHeadlineChunks,
} from './motionMath';

test('clampMagneticOffset centers at zero and clamps extreme edges within maxPullPx', () => {
  const center = clampMagneticOffset({
    pointerX: 150,
    pointerY: 70,
    rectLeft: 100,
    rectTop: 50,
    rectWidth: 100,
    rectHeight: 40,
    maxPullPx: 6,
  });
  assert.deepEqual(center, { x: 0, y: 0 });

  const farEdge = clampMagneticOffset({
    pointerX: 400,
    pointerY: -200,
    rectLeft: 100,
    rectTop: 50,
    rectWidth: 100,
    rectHeight: 40,
    maxPullPx: 6,
  });
  assert.deepEqual(farEdge, { x: 6, y: -6 });

  const degenerate = clampMagneticOffset({
    pointerX: 50,
    pointerY: 50,
    rectLeft: 0,
    rectTop: 0,
    rectWidth: 0,
    rectHeight: 0,
  });
  assert.deepEqual(degenerate, { x: 0, y: 0 });
});

test('computeParallaxRange guarantees edge-safe overscan and honors reducedMotion', () => {
  const dramatic = computeParallaxRange('dramatic', false);
  assert.deepEqual(dramatic.yRange, ['-13%', '13%']);
  assert.ok(dramatic.overscanScale >= 1.26, 'dramatic overscan must cover 2x vertical drift');

  const medium = computeParallaxRange('medium', false);
  assert.deepEqual(medium.yRange, ['-9%', '9%']);
  assert.ok(medium.overscanScale >= 1.18, 'medium overscan must cover 2x vertical drift');

  const reduced = computeParallaxRange('dramatic', true);
  assert.deepEqual(reduced, { yRange: ['0%', '0%'], overscanScale: 1 });
});

test('splitHeadlineChunks groups words cleanly without leaving a single-word trailing orphan', () => {
  assert.deepEqual(
    splitHeadlineChunks('Adobe hacienda and lavender farm since 1932', 3),
    ['Adobe hacienda and', 'lavender farm since 1932'],
  );
  assert.deepEqual(splitHeadlineChunks('Campo and Bar Campo', 2), [
    'Campo and',
    'Bar Campo',
  ]);
  assert.deepEqual(splitHeadlineChunks('   ', 3), []);
});
