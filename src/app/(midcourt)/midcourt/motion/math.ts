export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * clamp(t, 0, 1);
}

export function progressFromOffsets(scrollY: number, maxScroll: number): number {
  if (!Number.isFinite(scrollY) || !Number.isFinite(maxScroll) || maxScroll <= 0) {
    return 0;
  }
  return clamp(scrollY / maxScroll, 0, 1);
}

export function quarterFromProgress(progress: number): "Q1" | "Q2" | "Q3" | "Q4" | "OT" {
  const p = clamp(progress, 0, 1);
  if (p < 0.22) return "Q1";
  if (p < 0.48) return "Q2";
  if (p < 0.72) return "Q3";
  if (p < 0.92) return "Q4";
  return "OT";
}

export function staggerDelay(index: number, stepMs = 70, maxMs = 420): number {
  if (!Number.isFinite(index) || index <= 0) return 0;
  return Math.min(maxMs, Math.round(index * stepMs));
}

export function computeTilt(
  pointerX: number,
  pointerY: number,
  width: number,
  height: number,
  maxDeg = 5
): { rx: number; ry: number; mx: number; my: number } {
  if (width <= 0 || height <= 0 || !Number.isFinite(pointerX) || !Number.isFinite(pointerY)) {
    return { rx: 0, ry: 0, mx: 50, my: 50 };
  }
  const nx = clamp(pointerX / width, 0, 1);
  const ny = clamp(pointerY / height, 0, 1);
  const ry = (nx - 0.5) * 2 * maxDeg;
  const rx = (0.5 - ny) * 2 * maxDeg;
  return {
    rx,
    ry,
    mx: Math.round(nx * 100),
    my: Math.round(ny * 100),
  };
}
