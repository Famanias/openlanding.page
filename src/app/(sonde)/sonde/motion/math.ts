export function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function range(value: number, start: number, end: number): number {
  if (end <= start) return 0;
  return clamp((value - start) / (end - start), 0, 1);
}

export function easeOutExpo(t: number): number {
  const x = clamp(t, 0, 1);
  if (x === 0) return 0;
  if (x === 1) return 1;
  return 1 - Math.pow(2, -10 * x);
}

export function easeInOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * Computes normalized 0..1 scroll travel of a section from its document top,
 * height, and current viewport height. 0 when section top enters viewport bottom;
 * 1 when section bottom clears viewport top.
 */
export function sectionProgress(
  scrollY: number,
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number,
): number {
  const total = sectionHeight + viewportHeight;
  if (total <= 0) return 0;
  return clamp((scrollY + viewportHeight - sectionTop) / total, 0, 1);
}

export function staggerDelay(index: number, stepMs = 65, capMs = 520): number {
  if (index <= 0) return 0;
  return Math.min(index * stepMs, capMs);
}

export function tiltAngles(
  normX: number,
  normY: number,
  maxDeg = 5,
): { rx: number; ry: number } {
  const cx = clamp(normX, 0, 1) * 2 - 1;
  const cy = clamp(normY, 0, 1) * 2 - 1;
  const rx = Number((-cy * maxDeg).toFixed(3));
  const ry = Number((cx * maxDeg).toFixed(3));
  return {
    rx: Object.is(rx, -0) ? 0 : rx,
    ry: Object.is(ry, -0) ? 0 : ry,
  };
}
