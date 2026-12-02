export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function easeOutExpo(t: number): number {
  const x = clamp(t, 0, 1);
  if (x === 0) return 0;
  if (x === 1) return 1;
  return 1 - Math.pow(2, -10 * x);
}

/**
 * 0..1 progress through a tall section whose stage is sticky: 0 when the section
 * top reaches the viewport top, 1 when its bottom reaches the viewport bottom.
 */
export function sectionTravel(scrollY: number, top: number, height: number, viewport: number): number {
  const travel = height - viewport;
  if (travel <= 0) return scrollY >= top ? 1 : 0;
  return clamp((scrollY - top) / travel, 0, 1);
}

/** 0..1 overall page scroll progress. */
export function pageProgress(scrollY: number, docHeight: number, viewport: number): number {
  const maxScroll = docHeight - viewport;
  if (maxScroll <= 0) return 0;
  return clamp(scrollY / maxScroll, 0, 1);
}

export function staggerDelay(index: number, stepMs = 70, capMs = 600): number {
  return index <= 0 ? 0 : Math.min(index * stepMs, capMs);
}

export function tiltAngles(normX: number, normY: number, maxDeg = 5): { rx: number; ry: number } {
  const cx = clamp(normX, 0, 1) * 2 - 1;
  const cy = clamp(normY, 0, 1) * 2 - 1;
  // `+ 0` normalises -0 so equality checks stay simple.
  return { rx: -cy * maxDeg + 0, ry: cx * maxDeg + 0 };
}
