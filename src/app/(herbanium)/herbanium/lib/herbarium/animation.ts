import { MotionProfile, SpineConfig, SpineSample } from './types';

/** Exact seamless infinite loop duration in seconds */
export const LOOP_DURATION = 16;
export const TWO_PI = Math.PI * 2;

/**
 * Wraps any elapsed time (including negative values) into [0, LOOP_DURATION).
 */
export function normalizeLoopTime(timeSeconds: number): number {
  const mod = timeSeconds % LOOP_DURATION;
  return mod < 0 ? mod + LOOP_DURATION : mod;
}

/**
 * Evaluates a cubic Bezier point at parameter u in [0, 1].
 */
export function evalCubicBezier(spine: SpineConfig, u: number): { x: number; y: number } {
  const inv = 1 - u;
  const inv2 = inv * inv;
  const inv3 = inv2 * inv;
  const u2 = u * u;
  const u3 = u2 * u;

  const x =
    inv3 * spine.rootX +
    3 * inv2 * u * spine.cp1X +
    3 * inv * u2 * spine.cp2X +
    u3 * spine.tipX;

  const y =
    inv3 * spine.rootY +
    3 * inv2 * u * spine.cp1Y +
    3 * inv * u2 * spine.cp2Y +
    u3 * spine.tipY;

  return { x, y };
}

/**
 * Periodic multi-harmonic breeze displacement angle at normalized stem position s in [0, 1].
 * Because all frequencies are integer multiples of 2π / LOOP_DURATION,
 * evaluateStemAngleOffset(s, 0, motion) === evaluateStemAngleOffset(s, 16, motion).
 */
export function evaluateStemAngleOffset(
  s: number,
  timeSeconds: number,
  motion: MotionProfile
): number {
  if (s <= 0) return 0;

  const t = normalizeLoopTime(timeSeconds);
  const baseOmega = (TWO_PI * t) / LOOP_DURATION;

  const primary = Math.sin(
    baseOmega * motion.cycles + motion.phase - s * motion.waveLag
  );
  const secondary = Math.sin(
    baseOmega * motion.secondaryCycles + motion.phase * 1.37 + 0.85 - s * motion.waveLag * 1.45
  );
  // Subtle third gentle breathing harmonic (1 cycle per loop) for non-mechanical breeze ebb & flow
  const gustMod = 0.86 + 0.14 * Math.sin(baseOmega + motion.phase * 0.5);

  const envelope = Math.pow(s, motion.flexibility);
  return motion.swayAmplitude * envelope * gustMod * (primary + motion.secondaryRatio * secondary);
}

/**
 * Computes an arc-length-preserving elastic deformed spine for a botanical stem.
 * The root remains anchored while the upper stem bends smoothly with zero rubbery stretching.
 */
export function sampleDeformedSpine(
  spine: SpineConfig,
  timeSeconds: number,
  motion: MotionProfile,
  segments = 24,
  reducedMotion = false
): SpineSample[] {
  const basePoints: Array<{ x: number; y: number }> = new Array(segments + 1);
  for (let i = 0; i <= segments; i++) {
    basePoints[i] = evalCubicBezier(spine, i / segments);
  }

  const samples: SpineSample[] = new Array(segments + 1);
  let curX = basePoints[0].x;
  let curY = basePoints[0].y;

  const dx0 = basePoints[1].x - basePoints[0].x;
  const dy0 = basePoints[1].y - basePoints[0].y;
  const rootAngle = Math.atan2(dy0, dx0);

  samples[0] = {
    x: curX,
    y: curY,
    angle: rootAngle,
    s: 0,
  };

  for (let i = 1; i <= segments; i++) {
    const prev = basePoints[i - 1];
    const curr = basePoints[i];
    const segDx = curr.x - prev.x;
    const segDy = curr.y - prev.y;
    const segLen = Math.hypot(segDx, segDy);
    const baseAngle = Math.atan2(segDy, segDx);

    const s = i / segments;
    const midS = (i - 0.5) / segments;
    const angleDelta = reducedMotion ? 0 : evaluateStemAngleOffset(midS, timeSeconds, motion);
    const deformedAngle = baseAngle + angleDelta;

    curX += Math.cos(deformedAngle) * segLen;
    curY += Math.sin(deformedAngle) * segLen;

    samples[i] = {
      x: curX,
      y: curY,
      angle: deformedAngle,
      s,
    };
  }

  return samples;
}

/**
 * Interpolates a point and tangent angle along a sampled deformed spine at s in [0, 1].
 */
export function interpolateSpine(samples: SpineSample[], s: number): SpineSample {
  const clamped = Math.max(0, Math.min(1, s));
  const lastIdx = samples.length - 1;
  const exact = clamped * lastIdx;
  const idx = Math.min(lastIdx - 1, Math.floor(exact));
  const frac = exact - idx;

  const a = samples[idx];
  const b = samples[idx + 1];

  // Shortest angular interpolation
  let dAngle = b.angle - a.angle;
  while (dAngle > Math.PI) dAngle -= TWO_PI;
  while (dAngle < -Math.PI) dAngle += TWO_PI;

  return {
    x: a.x + (b.x - a.x) * frac,
    y: a.y + (b.y - a.y) * frac,
    angle: a.angle + dAngle * frac,
    s: clamped,
  };
}

export interface LeafFlutterState {
  angleDelta: number;
  twistScale: number;
}

/**
 * Independent secondary leaf flutter and subtle silhouette foreshortening twist.
 * Phase-delayed per leaf so leaves ripple naturally instead of moving in lockstep.
 */
export function evaluateLeafFlutter(
  s: number,
  leafIndex: number,
  timeSeconds: number,
  motion: MotionProfile,
  reducedMotion = false
): LeafFlutterState {
  if (reducedMotion) {
    return { angleDelta: 0, twistScale: 1 };
  }

  const t = normalizeLoopTime(timeSeconds);
  const baseOmega = (TWO_PI * t) / LOOP_DURATION;
  const localPhase = motion.phase + leafIndex * 0.73 + s * 2.1;

  const flutterWave =
    Math.sin(baseOmega * motion.leafFlutterCycles + localPhase) +
    0.35 * Math.sin(baseOmega * (motion.leafFlutterCycles + 1) + localPhase * 1.41);

  const twistWave = Math.sin(
    baseOmega * Math.max(1, motion.leafFlutterCycles - 1) + localPhase + 1.15
  );

  // Leaves higher up the stem feel slightly stronger flutter
  const heightGain = 0.45 + 0.55 * Math.pow(Math.max(0.05, s), 0.7);

  return {
    angleDelta: motion.leafFlutterAmp * heightGain * flutterWave,
    twistScale: 1 - motion.leafTwistAmp * heightGain * (0.5 + 0.5 * twistWave),
  };
}

export interface ExposureBreathState {
  shiftX1: number;
  shiftY1: number;
  shiftX2: number;
  shiftY2: number;
  toneOpacity: number;
}

/**
 * Ultra-subtle 16-second periodic photographic exposure drift across the cyanotype paper.
 */
export function evaluateExposureBreath(
  timeSeconds: number,
  reducedMotion = false
): ExposureBreathState {
  if (reducedMotion) {
    return {
      shiftX1: 0,
      shiftY1: 0,
      shiftX2: 0,
      shiftY2: 0,
      toneOpacity: 0.04,
    };
  }

  const t = normalizeLoopTime(timeSeconds);
  const omega = (TWO_PI * t) / LOOP_DURATION;

  return {
    shiftX1: Math.cos(omega) * 55,
    shiftY1: Math.sin(omega) * 32,
    shiftX2: Math.sin(omega + 1.4) * 48,
    shiftY2: Math.cos(omega * 2 + 0.6) * 26,
    toneOpacity: 0.045 + 0.018 * Math.sin(omega - 0.5),
  };
}
