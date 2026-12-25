export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function easeOutExpo(t: number): number {
  const x = clamp(t, 0, 1);
  return x === 1 ? 1 : 1 - 2 ** (-10 * x);
}

export function easeInOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
}

/** 0..1 through a tall track whose stage is `position: sticky`. */
export function pinnedProgress(scrollY: number, trackTop: number, trackHeight: number, viewport: number): number {
  const travel = trackHeight - viewport;
  if (travel <= 0) return 0;
  return clamp((scrollY - trackTop) / travel, 0, 1);
}

export function staggerDelay(index: number, stepMs = 70, capMs = 420): number {
  return clamp(index * stepMs, 0, capMs);
}
