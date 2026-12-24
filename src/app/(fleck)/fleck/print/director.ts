import { smooth, span } from "./math";

export const SCENES = ["story", "goals", "dots", "terms", "close"] as const;
export type Scene = (typeof SCENES)[number];

/** Which two scenes the paper is between, and how far along. `tops` are page offsets, in SCENES order. */
export function sceneAt(scrollY: number, tops: number[], viewport: number): { from: number; to: number; mix: number } {
  for (let i = tops.length - 1; i > 0; i--) {
    const entered = scrollY + viewport - tops[i];
    if (entered <= viewport * 0.12) continue;
    const mix = smooth(span(entered, viewport * 0.12, viewport * 0.8));
    return mix >= 1 ? { from: i, to: i, mix: 0 } : { from: i - 1, to: i, mix };
  }
  return { from: 0, to: 0, mix: 0 };
}

/** Progress of a pinned section: 0 when its top reaches the top of the screen, 1 when its end reaches the bottom. */
export const pinned = (scrollY: number, top: number, height: number, viewport: number) => span(scrollY, top, top + Math.max(1, height - viewport));

export type Rect = { x: number; y: number; w: number; h: number };

/** Fills the screen with a picture, keeping the given corner of it (0 to 1 on each axis) in view. */
export function cover(ratio: number, width: number, height: number, keepX: number, keepY: number): Rect {
  const w = Math.max(width, height * ratio);
  const h = w / ratio;
  return { x: (width - w) * keepX, y: (height - h) * keepY, w, h };
}
