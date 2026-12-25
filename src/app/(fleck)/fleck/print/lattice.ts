/** Each ink is printed through its own tilted grid, like a real halftone screen. */
export const ANGLES = { orange: (15 * Math.PI) / 180, blue: (45 * Math.PI) / 180 };

export type Cell = { i: number; j: number; x: number; y: number };

/** Dot spacing in CSS pixels before a section makes it finer or coarser. */
export const basePitch = (width: number) => Math.min(11, Math.max(6.4, width / 150));

export function cellPosition(i: number, j: number, pitch: number, angle: number, width: number, height: number) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: (c * i - s * j) * pitch + width / 2, y: (s * i + c * j) * pitch + height / 2 };
}

/** The dot whose centre is closest to a point on screen. */
export function nearestCell(x: number, y: number, pitch: number, angle: number, width: number, height: number): Cell {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const dx = x - width / 2;
  const dy = y - height / 2;
  const i = Math.round((c * dx + s * dy) / pitch) + 0;
  const j = Math.round((c * dy - s * dx) / pitch) + 0;
  return { i, j, ...cellPosition(i, j, pitch, angle, width, height) };
}

/** Every grid cell that can touch the screen at this pitch, as flat i, j pairs for the GPU. */
export function visibleCells(pitch: number, angle: number, width: number, height: number): Int16Array {
  const reach = Math.ceil(Math.hypot(width, height) / 2 / pitch) + 2;
  const halfW = width / 2 + pitch * 2;
  const halfH = height / 2 + pitch * 2;
  const c = Math.cos(angle) * pitch;
  const s = Math.sin(angle) * pitch;
  const out = new Int16Array((2 * reach + 1) ** 2 * 2);
  let n = 0;
  for (let i = -reach; i <= reach; i++)
    for (let j = -reach; j <= reach; j++) {
      if (Math.abs(c * i - s * j) >= halfW || Math.abs(s * i + c * j) >= halfH) continue;
      out[n++] = i;
      out[n++] = j;
    }
  return out.slice(0, n);
}
