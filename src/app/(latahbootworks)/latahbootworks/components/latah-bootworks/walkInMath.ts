export interface WalkInOverlayStates {
  heroOpacity: number;
  heroTranslateY: number;
  insideOpacity: number;
  insideTranslateY: number;
  scrimOpacity: number;
  interiorScrimMix: number;
  heroInteractive: boolean;
  insideInteractive: boolean;
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 === edge0) return x < edge0 ? 0 : 1;
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Computes raw normalized scroll progress [0, 1] across the sticky walk-in runway.
 */
export function computeRawScrollProgress(
  stageTop: number,
  stageHeight: number,
  viewportHeight: number,
  navHeight: number,
): number {
  const stickyHeight = Math.max(1, viewportHeight - navHeight);
  const scrollable = Math.max(1, stageHeight - stickyHeight);
  return clamp((navHeight - stageTop) / scrollable, 0, 1);
}

/**
 * Maps normalized progress [0, 1] to video playback time in seconds:
 * - [0.00, 0.04]: dead-zone dwell at t = 0 so the Hero stays rock-steady
 * - (0.04, 0.94): linear walk-in across the full clip
 * - [0.94, 1.00]: end dwell at duration - 0.04 so the interior bench holds tack-sharp
 */
export function mapProgressToVideoTime(progress: number, duration: number): number {
  if (!Number.isFinite(duration) || duration <= 0) return 0;
  const p = clamp(progress, 0, 1);
  const maxEndTime = Math.max(0, duration - 0.04);

  if (p <= 0.04) return 0;
  if (p >= 0.94) return maxEndTime;

  const activeT = (p - 0.04) / (0.94 - 0.04);
  return clamp(activeT * maxEndTime, 0, maxEndTime);
}

/**
 * Deterministic overlay choreography across the walk-in runway:
 * - Hero (#top): steady on [0.00, 0.06], fades out [0.06, 0.22] (-20px)
 * - Open walk-in window [0.22, 0.72]: both overlays hidden, left scrim dips to 0.25
 * - 1.0 Inside Latah (#inside): enters [0.72, 0.90] (+20px -> 0), rests [0.90, 1.00]
 */
export function computeOverlayStates(progress: number): WalkInOverlayStates {
  const p = clamp(progress, 0, 1);

  const heroExit = smoothstep(0.06, 0.22, p);
  const heroOpacity = Number((1 - heroExit).toFixed(4));
  const heroTranslateY = Number((-20 * heroExit).toFixed(2));

  const insideEnter = smoothstep(0.72, 0.9, p);
  const insideOpacity = Number(insideEnter.toFixed(4));
  const insideTranslateY = Number((20 * (1 - insideEnter)).toFixed(2));

  // Drop left scrim opacity smoothly down to 0.25 during the middle walk-in transit
  const dipDown = smoothstep(0.18, 0.3, p);
  const riseBack = smoothstep(0.66, 0.8, p);
  const scrimDip = clamp(dipDown - riseBack, 0, 1);
  const scrimOpacity = Number((1 - 0.75 * scrimDip).toFixed(4));

  const interiorScrimMix = Number(smoothstep(0.45, 0.75, p).toFixed(4));

  return {
    heroOpacity,
    heroTranslateY,
    insideOpacity,
    insideTranslateY,
    scrimOpacity,
    interiorScrimMix,
    heroInteractive: p < 0.18,
    insideInteractive: p > 0.78,
  };
}

/**
 * Frame-rate-independent exponential smoothing that snaps cleanly to target
 * once within 0.0004 so the rAF loop can terminate with zero idle CPU drain.
 */
export function stepSmoothedProgress(
  current: number,
  target: number,
  dtSeconds: number,
  lambda = 9.5,
): number {
  const safeCurrent = clamp(current, 0, 1);
  const safeTarget = clamp(target, 0, 1);
  const dt = clamp(dtSeconds, 0, 0.1);
  const alpha = 1 - Math.exp(-lambda * dt);
  const next = safeCurrent + (safeTarget - safeCurrent) * alpha;

  if (Math.abs(safeTarget - next) < 0.0004) {
    return safeTarget;
  }

  return clamp(next, 0, 1);
}
