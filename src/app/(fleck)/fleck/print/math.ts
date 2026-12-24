export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Where `v` sits between `a` and `b`, as 0 to 1. */
export const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const smooth = (t: number) => t * t * (3 - 2 * t);
/** Interpolates by ratio, so a zoom feels like constant speed. */
export const lerpLog = (a: number, b: number, t: number) => a * Math.pow(b / a, t);
