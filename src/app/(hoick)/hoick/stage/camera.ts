import { FF, GF } from "../house/plan";
import { AT, clamp, ease, smooth } from "./timeline";

type P3 = [number, number, number];
/** The camera on a circle around the house: angles in degrees, seen from the front garden. */
type Orbit = { at: number; turn: number; rise: number; far: number; target: P3; fov: number; shift: [number, number] };

const WIDE: Orbit[] = [
  { at: 0, turn: -24, rise: 3.6, far: 31.5, target: [1.75, 3.6, 0], fov: 34, shift: [0, -0.125] },
  { at: AT.climb, turn: -17, rise: 9, far: 28, target: [1.8, 3.5, 0], fov: 34, shift: [0, -0.06] },
  { at: AT.cut + 0.55, turn: -26, rise: 44, far: 25, target: [2, 2.6, 0], fov: 34, shift: [0, 0] },
  { at: AT.plan, turn: 0, rise: 89, far: 24, target: [2.2, 0.8, -0.35], fov: 34, shift: [0, 0.01] },
  { at: AT.clear, turn: 0, rise: 89, far: 24, target: [2.2, 0.8, -0.35], fov: 34, shift: [0, 0.01] },
  { at: AT.strings + 0.25, turn: -14, rise: 38, far: 24, target: [2.2, 0.8, 0], fov: 34, shift: [-0.1, 0] },
  { at: AT.build + 1.3, turn: -34, rise: 17, far: 24.5, target: [2, 2.8, 0], fov: 34, shift: [-0.12, 0] },
  { at: AT.choose - 0.5, turn: 14, rise: 13, far: 30, target: [2, 3.4, 0], fov: 34, shift: [-0.12, 0] },
  { at: AT.choose + 0.2, turn: 27, rise: 7.5, far: 34, target: [2, 3.8, 0], fov: 34, shift: [0, -0.075] },
  { at: AT.evening, turn: 24, rise: 7, far: 34, target: [2, 3.8, 0], fov: 34, shift: [0, -0.075] },
  { at: AT.walk, turn: -12, rise: 3.6, far: 30, target: [1.7, 3.6, 0], fov: 34, shift: [0, -0.07] },
];
/** What changes on a phone held upright: further away, and the plan stands on its short side. */
const TALL: Partial<Orbit>[] = [
  { far: 54, target: [1.7, 4.2, 0], turn: 25, shift: [0, -0.135] },
  { far: 52, target: [1.7, 4, 0], turn: 20, shift: [0, -0.06] },
  { far: 50, target: [1.9, 2.6, 0], turn: -40 },
  { far: 40, turn: -90, target: [2.9, 0.8, 1.05], shift: [0, 0] },
  { far: 40, turn: -90, target: [2.9, 0.8, 1.05], shift: [0, 0] },
  { far: 48, shift: [0, -0.08] },
  { far: 50, shift: [0, -0.08] },
  { far: 54, shift: [0, -0.05] },
  { far: 54, target: [1.7, 4, 0], rise: 6, shift: [0, -0.005] },
  { far: 54, target: [1.7, 4, 0], rise: 6, shift: [0, -0.005] },
  { far: 52, target: [1.7, 4, 0], shift: [0, -0.01] },
];

export type View = { eye: P3; look: P3; fov: number; shift: [number, number] };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** 0 for a landscape screen, 1 for a phone held upright. */
export const tallness = (aspect: number) => clamp((1.45 - aspect) / 0.85);

function place(o: Omit<Orbit, "at">, turn: number, rise: number): View {
  const a = ((o.turn + turn) * Math.PI) / 180;
  const b = (clamp(o.rise + rise, 1.5, 89) * Math.PI) / 180;
  return { eye: [o.target[0] + Math.sin(a) * Math.cos(b) * o.far, o.target[1] + Math.sin(b) * o.far, o.target[2] + Math.cos(a) * Math.cos(b) * o.far], look: o.target, fov: o.fov, shift: o.shift };
}
function orbitAt(u: number, tall: number): Omit<Orbit, "at"> {
  let i = 0;
  while (i < WIDE.length - 2 && u > WIDE[i + 1].at) i++;
  const k = smooth(clamp((u - WIDE[i].at) / (WIDE[i + 1].at - WIDE[i].at)));
  const stop = (j: number) => {
    const w = WIDE[j];
    const t = { ...w, ...TALL[j] } as Orbit;
    return { turn: mix(w.turn, t.turn, tall), rise: mix(w.rise, t.rise, tall), far: mix(w.far, t.far, tall), fov: mix(w.fov, t.fov, tall), target: w.target.map((v, n) => mix(v, t.target[n], tall)) as P3, shift: w.shift.map((v, n) => mix(v, t.shift[n], tall)) as [number, number] };
  };
  const [a, b] = [stop(i), stop(i + 1)];
  return { turn: mix(a.turn, b.turn, k), rise: mix(a.rise, b.rise, k), far: mix(a.far, b.far, k), fov: mix(a.fov, b.fov, k), target: a.target.map((v, n) => mix(v, b.target[n], k)) as P3, shift: a.shift.map((v, n) => mix(v, b.shift[n], k)) as [number, number] };
}

/* The walk: where the eye is, what it looks at, and when, in screens after the walk begins. */
const E1 = GF + 1.5;
const E2 = FF + 1.5;
type Step = { t: number; eye: P3; look: P3; fov: number };
export const WALK: Step[] = [
  { t: 0.3, eye: [-0.5, 2.1, 10.4], look: [-0.41, 2, 3], fov: 38 },
  { t: 0.62, eye: [-0.41, 1.95, 5.2], look: [-0.41, 1.85, 0], fov: 48 },
  { t: 0.88, eye: [-0.41, E1, 2.95], look: [-1.5, 1.72, -0.2], fov: 58 },
  { t: 1.14, eye: [-1.05, E1, 2.2], look: [-4.2, 1.45, 0.4], fov: 60 },
  { t: 1.46, eye: [-2.05, E1, 2.3], look: [-4.9, 1.35, -0.7], fov: 60 },
  { t: 1.8, eye: [-3.3, E1, 1.35], look: [-4.6, 1.35, -1.9], fov: 60 },
  { t: 2.08, eye: [-3.45, E1, -0.6], look: [-2.3, 1.5, -3.2], fov: 60 },
  { t: 2.32, eye: [-2.35, E1, -2.35], look: [0.6, 1.6, -2.9], fov: 60 },
  { t: 2.56, eye: [-0.6, E1, -2.72], look: [3, 1.55, -2.4], fov: 60 },
  { t: 2.8, eye: [1.35, E1, -2.72], look: [4, 1.4, -0.6], fov: 60 },
  { t: 3.08, eye: [2.6, E1, -2.3], look: [5.6, 1.35, 0.1], fov: 60 },
  { t: 3.38, eye: [4.7, E1, -1.6], look: [8.2, 1.35, -1.1], fov: 60 },
  { t: 3.68, eye: [5.85, E1, 0.1], look: [8.6, 1.2, -1.1], fov: 60 },
  { t: 3.94, eye: [5.35, E1, 1.0], look: [6.4, 1.5, -2.8], fov: 60 },
  { t: 4.16, eye: [4.55, E1, 1.35], look: [2.6, 1.3, -0.9], fov: 60 },
  { t: 4.38, eye: [3.4, E1, 2.6], look: [1, 1.7, 1.6], fov: 60 },
  { t: 4.6, eye: [1.4, E1, 2.68], look: [0.75, 2.2, -0.4], fov: 60 },
  { t: 4.76, eye: [0.85, E1 + 0.12, 2.0], look: [0.82, 3.0, -2], fov: 60 },
  { t: 5.04, eye: [0.83, 3.5, -0.4], look: [0.7, 4.2, -3.6], fov: 60 },
  { t: 5.24, eye: [0.72, E2 - 0.08, -2.05], look: [-0.6, 4.6, -3.7], fov: 60 },
  { t: 5.42, eye: [-0.2, E2, -2.72], look: [-3, 4.55, -2.6], fov: 60 },
  { t: 5.62, eye: [-1.35, E2, -2.72], look: [-4.6, 4.3, -1.2], fov: 62 },
  { t: 5.92, eye: [-2.35, E2, -1.75], look: [-5, 4.15, -0.1], fov: 62 },
  { t: 6.22, eye: [-2.75, E2, 0.25], look: [-4.6, 4.3, 3.4], fov: 60 },
  { t: 6.5, eye: [-3.38, E2, 2.2], look: [-3.5, 4.7, 8], fov: 56 },
  { t: 6.72, eye: [-3.4, E2 + 0.02, 4.7], look: [-2.4, 4.6, 12], fov: 48 },
];
/** Screens of scrolling for the walk, and its own length. */
const FIRST = WALK[0].t;
const LAST = WALK[WALK.length - 1].t;
/** How long the camera takes from the garden to the path in front of the door. */
const APPROACH = 0.62;
export const walkTime = (u: number) => mix(FIRST, LAST, clamp((u - AT.walk - APPROACH) / (AT.out - AT.walk - APPROACH)));

const TRACK = WALK.reduce<{ t: number; v: number[] }[]>((all, s) => {
  const d = s.look.map((v, i) => v - s.eye[i]);
  let yaw = Math.atan2(d[0], -d[2]);
  const before = all[all.length - 1]?.v[3];
  if (before !== undefined) while (Math.abs(yaw - before) > Math.PI) yaw += yaw < before ? Math.PI * 2 : -Math.PI * 2;
  all.push({ t: s.t, v: [...s.eye, yaw, Math.atan2(d[1], Math.hypot(d[0], d[2])), s.fov] });
  return all;
}, []);

/** A smooth curve through all steps, with speeds that match on both sides of each. */
export function walkAt(t: number) {
  let i = 0;
  while (i < TRACK.length - 2 && t > TRACK[i + 1].t) i++;
  const [a, b] = [TRACK[i], TRACK[i + 1]];
  const span = b.t - a.t;
  const k = clamp((t - a.t) / span);
  const speed = (j: number, n: number) => {
    const p = TRACK[Math.max(j - 1, 0)];
    const q = TRACK[Math.min(j + 1, TRACK.length - 1)];
    return (q.v[n] - p.v[n]) / (q.t - p.t);
  };
  const k2 = k * k;
  const k3 = k2 * k;
  return a.v.map((v, n) => (2 * k3 - 3 * k2 + 1) * v + (k3 - 2 * k2 + k) * span * speed(i, n) + (3 * k2 - 2 * k3) * b.v[n] + (k3 - k2) * span * speed(i + 1, n));
}
const aim = (v: number[]): View => ({ eye: [v[0], v[1], v[2]], look: [v[0] + Math.sin(v[3]) * Math.cos(v[4]), v[1] + Math.sin(v[4]), v[2] - Math.cos(v[3]) * Math.cos(v[4])], fov: v[5], shift: [0, 0] });

/** The last view: the finished house at sunrise. */
const HOME = (tall: number): Omit<Orbit, "at"> => ({ turn: mix(-21, 22, tall), rise: 4.4, far: mix(31.5, 54, tall), target: [1.7, mix(3.6, 4.2, tall), 0], fov: 34, shift: [0, mix(-0.125, -0.07, tall)] });

/**
 * The camera for a point of the story. `turn` and `rise` come from the visitor's hand, in degrees:
 * outside they carry the camera around the house, indoors they turn the head.
 */
export function viewAt(u: number, aspect: number, turn: number, rise: number): View {
  const tall = tallness(aspect);
  if (u <= AT.walk) return place(orbitAt(u, tall), turn, rise);
  const wider = mix(1, 1.22, tall);
  if (u < AT.walk + APPROACH) {
    const from = place(orbitAt(AT.walk, tall), turn, rise);
    const to = aim(TRACK[0].v);
    const k = ease(u, AT.walk, AT.walk + APPROACH);
    const b = blend(from, to, k);
    return { ...b, fov: mix(from.fov, to.fov * wider, k) };
  }
  if (u <= AT.out) {
    const v = walkAt(walkTime(u));
    v[3] += (turn * Math.PI) / 180;
    v[4] = clamp(v[4] + (rise * Math.PI) / 180, -0.9, 0.9);
    const view = aim(v);
    return { ...view, fov: view.fov * wider };
  }
  // Out over the garden, backwards in a wide curve, and round to face the house.
  const end = place(HOME(tall), turn, rise);
  const start = walkAt(LAST);
  const k = ease(u, AT.out, AT.end - 0.1);
  const home = { yaw: Math.atan2(end.look[0] - end.eye[0], -(end.look[2] - end.eye[2])), pitch: Math.asin((end.look[1] - end.eye[1]) / Math.hypot(end.look[0] - end.eye[0], end.look[1] - end.eye[1], end.look[2] - end.eye[2])) };
  let yaw = home.yaw;
  while (yaw > start[3]) yaw -= Math.PI * 2;
  while (yaw < start[3] - Math.PI * 2) yaw += Math.PI * 2;
  const spin = ease(u, AT.out, AT.out + (AT.end - AT.out) * 0.72);
  const eye = [0, 1, 2].map((i) => mix(start[i], end.eye[i], k)) as P3;
  eye[2] += Math.sin(k * Math.PI) * 5;
  eye[1] += Math.sin(k * Math.PI) * 1.6;
  const view = aim([...eye, mix(start[3], yaw, spin), mix(start[4], home.pitch, spin), mix(start[5] * wider, end.fov, k)]);
  return { ...view, shift: [end.shift[0] * k, end.shift[1] * k] };
}
function blend(a: View, b: View, k: number): View {
  const n = (p: P3, q: P3) => p.map((v, i) => mix(v, q[i], k)) as P3;
  // Both look points are brought to the same distance first, so the view turns evenly.
  const far = (v: View): P3 => {
    const d = v.look.map((w, i) => w - v.eye[i]);
    const l = Math.hypot(...d);
    return v.eye.map((w, i) => w + (d[i] / l) * 20) as P3;
  };
  return { eye: n(a.eye, b.eye), look: n(far(a), far(b)), fov: mix(a.fov, b.fov, k), shift: [a.shift[0] * (1 - k), a.shift[1] * (1 - k)] };
}
