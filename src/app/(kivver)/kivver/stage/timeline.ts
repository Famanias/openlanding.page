export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ramp = (u: number, a: number, b: number) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** One unit is one screen of scrolling. */
export const LENGTH = 11.2;
export const AT = { top: 0, find: 2.3, hold: 4.75, record: 6.25, sew: 8.1, room: LENGTH };

/** What is going on at each point of the scroll. */
export function momentAt(u: number) {
  const lifted = ramp(u, 3.75, 4.6) * (1 - ramp(u, 6.8, 7.4));
  return {
    title: 1 - ramp(u, 0.35, 0.85),
    find: ramp(u, 1.45, 1.9) * (1 - ramp(u, 3.45, 3.8)),
    held: lifted,
    /** 0 shows the house, 1 shows the record. */
    turn: ramp(u, 5.15, 5.95),
    card: ramp(u, 4.3, 4.65) * (1 - ramp(u, 6.75, 7.0)),
    sew: clamp((u - 7.55) / 1.35),
    provider: ramp(u, 7.5, 7.8) * (1 - ramp(u, 9.0, 9.3)),
    room: ramp(u, 8.95, 10.7),
    ready: ramp(u, 10.45, 10.95),
    hills: 1 - 0.55 * ramp(u, 9.0, 10.4),
    haze: 1 - ramp(u, 0.9, 1.9) + ramp(u, 3.7, 4.5) - ramp(u, 6.9, 7.6) * 0.06 - ramp(u, 8.9, 9.7) * 0.94,
    wash: ramp(u, 3.9, 4.6) * (1 - ramp(u, 6.7, 7.4)),
    focus: 0.76 + ramp(u, 0.9, 1.9) * 0.24,
    blur: 0.009 + ramp(u, 1, 1.9) * 0.004 + ramp(u, 9, 10.5) * 0.006,
    /** How much of the quilt can still be pulled by hand. */
    free: 1 - ramp(u, 3.5, 3.9),
  };
}
