import { clamp, lerpLog, smooth, span } from "./math";

/**
 * The opening scroll, as one number from 0 to 1:
 * the finished picture, a dive into one dot, the sum that made it, blank paper, then dots until it is paid for.
 */
export const BEATS = {
  dive: [0.04, 0.24],
  sum: [0.19, 0.38],
  back: [0.36, 0.46],
  rain: [0.45, 0.87],
  paid: [0.88, 0.94],
} as const;

export type StoryFrame = {
  /** Magnification of the whole print around the chosen dot. */
  zoom: number;
  /** 1 while the other dots are printed, 0 once only the chosen dot is left. */
  others: number;
  /** Share of the picture that is printed. */
  reveal: number;
  /** 0 = the chosen dot is in its place, 1 = it fills the middle of the screen. */
  close: number;
  /** Radius of the chosen dot. */
  radius: number;
  hero: number;
  sum: number;
  count: number;
  paid: number;
};

const beat = (p: number, [a, b]: readonly [number, number]) => span(p, a, b);

export function storyFrame(progress: number, smallRadius: number, bigRadius: number): StoryFrame {
  const p = clamp(progress);
  const dive = smooth(beat(p, BEATS.dive));
  const back = smooth(beat(p, BEATS.back));
  const diving = p < BEATS.back[0];
  const close = diving ? dive : 1 - back;
  const sum = span(p, BEATS.sum[0], BEATS.sum[0] + 0.05) * (1 - span(p, BEATS.sum[1] - 0.03, BEATS.sum[1]));
  return {
    // By the time the view pulls back the rest of the paper is blank, so the zoom can reset unseen.
    zoom: diving ? lerpLog(1, bigRadius / smallRadius, dive) : 1,
    others: diving ? 1 - smooth(span(dive, 0.66, 0.97)) : 1,
    reveal: diving ? 1 : beat(p, BEATS.rain),
    close,
    radius: lerpLog(smallRadius, bigRadius, close),
    hero: 1 - span(p, 0.03, 0.12),
    sum,
    count: span(p, 0.44, 0.48) * (1 - span(p, 0.87, 0.89)),
    paid: beat(p, BEATS.paid),
  };
}
