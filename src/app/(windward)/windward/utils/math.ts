export interface Vec2 {
  x: number;
  y: number;
}

export const STAGE_WIDTH = 1920;
export const STAGE_HEIGHT = 1080;

export function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function inverseLerp(a: number, b: number, value: number): number {
  if (a === b) return 0;
  return clamp((value - a) / (b - a), 0, 1);
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = inverseLerp(edge0, edge1, x);
  return t * t * (3 - 2 * t);
}

export function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = inverseLerp(edge0, edge1, x);
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function easeOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

export function easeInOutQuad(t: number): number {
  const u = clamp(t, 0, 1);
  return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}

/**
 * Critically smooth frame-rate independent exponential damping.
 */
export function damp(current: number, target: number, lambda: number, dt: number): number {
  return lerp(current, target, 1 - Math.exp(-lambda * Math.max(0, dt)));
}

/**
 * Deterministic Mulberry32 PRNG for reproducible procedural details.
 */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function cubicBezierPoint(
  p0: Vec2,
  p1: Vec2,
  p2: Vec2,
  p3: Vec2,
  t: number
): Vec2 {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
  };
}

export function quadraticBezierPoint(
  p0: Vec2,
  p1: Vec2,
  p2: Vec2,
  t: number
): Vec2 {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

/**
 * Sample a smooth Catmull-Rom spline chain into dense polyline points.
 */
export function sampleCatmullRom(points: readonly Vec2[], subdivisions = 8): Vec2[] {
  if (points.length < 2) return [...points];
  const result: Vec2[] = [];
  const n = points.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(n - 1, i + 2)];
    for (let s = 0; s < subdivisions; s++) {
      const t = s / subdivisions;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
      const y =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
      result.push({ x, y });
    }
  }
  result.push(points[n - 1]);
  return result;
}

export interface StageTransform {
  scale: number;
  offsetX: number;
  offsetY: number;
  visibleLeft: number;
  visibleRight: number;
  visibleTop: number;
  visibleBottom: number;
}

/**
 * Responsive cover framing for the 1920x1080 virtual stage.
 * On narrow/portrait viewports, biases framing toward the right-hand windmill citadel
 * (focal anchor ~75% across the stage) so the spires remain prominently composed
 * while guaranteeing zero blank margins on any aspect ratio.
 */
export function computeStageTransform(
  viewportWidth: number,
  viewportHeight: number
): StageTransform {
  const vw = Math.max(1, viewportWidth);
  const vh = Math.max(1, viewportHeight);
  const scale = Math.max(vw / STAGE_WIDTH, vh / STAGE_HEIGHT);
  const scaledW = STAGE_WIDTH * scale;
  const scaledH = STAGE_HEIGHT * scale;

  const extraX = scaledW - vw;
  const extraY = scaledH - vh;

  // Aspect ratio < 16/9 crops horizontally: anchor smoothly toward the right-hand citadel
  // so 1440x900 laptops and 390x844 mobile keep both the main citadel and sentinel tower framed.
  const aspect = vw / vh;
  const targetAspect = STAGE_WIDTH / STAGE_HEIGHT;
  const narrowFactor = clamp((targetAspect - aspect) / 0.85, 0, 1);
  const anchorX = lerp(0.5, 0.84, Math.pow(narrowFactor, 0.72));
  // Keep upper summit pennant cleanly in frame on ultrawide viewports.
  const anchorY = 0.36;

  const offsetX = extraX === 0 ? 0 : -extraX * anchorX;
  const offsetY = extraY === 0 ? 0 : -extraY * anchorY;

  return {
    scale,
    offsetX,
    offsetY,
    visibleLeft: -offsetX / scale,
    visibleRight: (vw - offsetX) / scale,
    visibleTop: -offsetY / scale,
    visibleBottom: (vh - offsetY) / scale,
  };
}
