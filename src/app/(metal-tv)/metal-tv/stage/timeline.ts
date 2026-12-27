/** The whole scroll story as one pure function. One unit is one screen height. */

/** Screens of scrolling while the stage stands still. */
export const LENGTH = 6.6;
/** Where the clip begins and ends, in seconds of the recording. */
export const START = 0.42;
export const END = 6.5;
/** Points worth gliding to: the tower standing again, and the clip played to its end. */
export const STANDING = 2.5;
export const PLAYED = 6.3;

export type Moment = {
  /** Seconds into the crash. */
  t: number;
  /** 0 is the close, tilted camera on the rubble, 1 the camera of the clip. */
  settle: number;
  /** 0 fills the screen, 1 sits in the app's player. */
  inApp: number;
  headline: number;
  answer: number;
  key: number;
  press: number;
  line: number;
};

const clamp = (x: number) => Math.min(Math.max(x, 0), 1);
export const span = (x: number, from: number, to: number) => clamp((x - from) / (to - from));
export const smooth = (x: number) => x * x * (3 - 2 * x);
/** 0, up to 1 between `a` and `b`, back to 0 between `c` and `d`. */
const bump = (x: number, a: number, b: number, c: number, d: number) => smooth(span(x, a, b)) * (1 - smooth(span(x, c, d)));

/** Seconds at each scroll position. Time runs backwards first, and forwards again in the app. */
const CLOCK = [
  [0.08, END],
  [0.5, 3.3],
  [1.55, 1.35],
  [2.1, 0.8],
  [2.35, START],
  [4.35, START],
  [4.7, 1.15],
  [5.4, 2.5],
  [6.25, END],
] as const;

export function clockAt(u: number): number {
  if (u <= CLOCK[0][0]) return END;
  for (let i = 1; i < CLOCK.length; i++) {
    const [to, end] = CLOCK[i];
    const [from, start] = CLOCK[i - 1];
    if (u <= to) return start + (end - start) * span(u, from, to);
  }
  return END;
}

export function momentAt(u: number): Moment {
  return {
    t: clockAt(u),
    settle: smooth(span(u, 0.15, 2.2)),
    inApp: smooth(span(u, 3.5, 4.35)),
    headline: 1 - span(u, 0.12, 0.75),
    answer: bump(u, 1.9, 2.3, 2.75, 2.95),
    key: bump(u, 2.75, 3.05, 3.5, 3.72),
    press: bump(u, 3.22, 3.36, 3.44, 3.56),
    line: smooth(span(u, 4.1, 4.5)),
  };
}
