/** Where things are on the wall photograph, as fractions of its width (x) or height (y). The photo is 1:4. */
export const WALL_RATIO = 4;
export const WINDOW = { left: 0.393, right: 0.608, top: 0.1317, bottom: 0.2205 };
const WINDOW_CENTRE = (WINDOW.top + WINDOW.bottom) / 2;
/** The open window ends up this far down the screen. */
const WINDOW_REST = 0.45;

/** Neighbours in the windows, bottom to top: which side the camera leans to on narrow screens. */
export const LEANS: { at: number; side: -1 | 0 | 1 }[] = [
  { at: 1, side: 0 },
  { at: 0.78, side: 0 },
  { at: 0.64, side: -1 },
  { at: 0.52, side: 1 },
  { at: 0.4, side: -1 },
  { at: 0.285, side: 1 },
  { at: 0.176, side: 0 },
];

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** How far the wall slides down, in px, to bring the open window level with the visitor. */
export function wallTravel(wallWidth: number, stageHeight: number): number {
  const wallHeight = wallWidth * WALL_RATIO;
  return Math.max(0, wallHeight * (1 - WINDOW_CENTRE) - stageHeight * (1 - WINDOW_REST));
}

export type Phases = { rise: number; open: number; lower: number; release: number };

/** Scroll distance into the pinned scene, split into the four beats of a lift. */
export function phasesAt(scrolled: number, travel: number, stageHeight: number): Phases {
  const after = scrolled - travel;
  return {
    rise: travel > 0 ? clamp01(scrolled / travel) : 1,
    open: clamp01(after / (stageHeight * 0.85)),
    lower: clamp01((after - stageHeight * 0.75) / (stageHeight * 0.65)),
    release: clamp01((after - stageHeight * 1.45) / (stageHeight * 0.5)),
  };
}

/** Pixel insets of the room's clip: the open window at 0, the whole stage at 1. */
export function aperture(open: number, wall: { left: number; top: number; width: number }, stage: { width: number; height: number }) {
  const h = wall.width * WALL_RATIO;
  const keep = 1 - easeInOut(clamp01(open));
  return {
    top: Math.max(0, wall.top + WINDOW.top * h) * keep,
    right: Math.max(0, stage.width - (wall.left + WINDOW.right * wall.width)) * keep,
    bottom: Math.max(0, stage.height - (wall.top + WINDOW.bottom * h)) * keep,
    left: Math.max(0, wall.left + WINDOW.left * wall.width) * keep,
  };
}

/** -1..1 sideways lean for the wall height currently in the middle of the screen. */
export function leanAt(wallFraction: number): number {
  if (wallFraction >= LEANS[0].at) return LEANS[0].side;
  for (let i = 1; i < LEANS.length; i++) {
    const [below, above] = [LEANS[i - 1], LEANS[i]];
    if (wallFraction >= above.at) {
      const t = (below.at - wallFraction) / (below.at - above.at);
      return lerp(below.side, above.side, (1 - Math.cos(Math.PI * t)) / 2);
    }
  }
  return LEANS[LEANS.length - 1].side;
}
