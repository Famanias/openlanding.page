/** The staff photo as pure geometry: where everyone stands, how they file in, and how the arms fan out. */
export const PEOPLE = 6;
/** Width / height of the shared figure crop. */
export const FIGURE_RATIO = 950 / 2510;
/** Fractions of the figure crop. */
export const SHOULDER = { x: 0.13, y: 0.215 };
export const CARD = { left: 0.2505, right: 0.7484, top: 0.0402, bottom: 0.1769 };

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const between = (p: number, from: number, to: number) => clamp01((p - from) / (to - from));
export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
/** Overshoots slightly, then settles. Used for arms. */
export const easeOutBack = (t: number) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

export type Slot = { x: number; y: number; scale: number; z: number };

/** Offsets from the middle of the stage, in px. Portrait screens get two rows, like a class photo. */
export function slotFor(i: number, width: number, figure: { w: number; h: number }, portrait: boolean): Slot {
  if (!portrait) {
    const gap = Math.min(figure.w * 0.95, (width * 0.965 - figure.w) / (PEOPLE - 1));
    const fromMiddle = i - (PEOPLE - 1) / 2;
    return { x: fromMiddle * gap, y: 0, scale: 1, z: 10 - Math.round(Math.abs(fromMiddle)) };
  }
  // Odd people in the back row, even in front, so the order still reads left to right.
  const back = i % 2 === 1;
  const column = Math.floor(i / 2) - 1;
  const gap = (width - figure.w * 0.98) / 2.5;
  return { x: (column + (back ? 0.25 : -0.25)) * gap, y: back ? -figure.h * 0.3 : 0, scale: back ? 0.92 : 1, z: back ? 2 : 6 - Math.abs(column) };
}

/** 0 = in his own spot, 1 = hidden behind the man in the middle. The inner pair goes first. */
export function fileIn(i: number, progress: number): number {
  const order = Math.abs(i - (PEOPLE - 1) / 2) - 0.5; // 0, 1, 2
  const start = 0.1 + order * 0.075;
  return easeInOut(between(progress, start, start + 0.2));
}

/** People still visibly standing apart, counting the one in the middle. */
export function headcount(progress: number): number {
  let apart = 0;
  for (let i = 0; i < PEOPLE; i++) if (fileIn(i, progress) < 0.86) apart++;
  return Math.max(1, apart);
}

export const MERGED_AT = 0.47;

/** Degrees below (+) or above (-) horizontal for the three arms on each side, top to bottom. */
export function armAngles(portrait: boolean): [number, number, number] {
  return portrait ? [-76, -45, -13] : [-24, -4, 16];
}

/** How far arm `n` (0..5) has come out from behind him. Arms leave in left/right pairs, top first. */
export function armOut(n: number, progress: number): number {
  const pair = n % 3;
  const start = 0.52 + pair * 0.045 + (n > 2 ? 0.012 : 0);
  return between(progress, start, start + 0.16);
}
