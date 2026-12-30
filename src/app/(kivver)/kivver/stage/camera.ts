import { centre } from "../quilt/cloth";
import { PLOT } from "../homes";
import { mix, ramp } from "./timeline";

type Triple = [number, number, number];
export type Shot = { eye: Triple; look: Triple; fov: number; shift: [number, number]; hold: { x: number; y: number; away: number; size: number } };
const blend = (a: Triple, b: Triple, k: number): Triple => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];

/**
 * Where the camera is. `aspect` is width by height: a phone stands further back and holds things
 * higher. `room` is the part of a tall screen that is left above the card. */
export function shotAt(u: number, aspect: number, [hx, hz]: [number, number], room = 0.47): Shot {
  const tall = Math.min(1, Math.max(0, (1.25 - aspect) / 0.75));
  const [px, pz] = centre(PLOT);
  const keys: { at: number; eye: Triple; look: Triple; fov: number; shift: [number, number] }[] = [
    { at: 0, eye: [1.9 - tall * 0.5, 0.98 + tall * 0.42, 4.5 + tall * 0.2], look: [1.0 + tall * 0.1, 0.62 - tall * 0.1, 0], fov: 38 + tall * 20, shift: [0, -0.2] },
    { at: 0.55, eye: [1.75 - tall * 0.4, 1.15 + tall * 0.45, 4.3 + tall * 0.3], look: [0.9 + tall * 0.1, 0.55 - tall * 0.1, 0], fov: 38 + tall * 20, shift: [0, -0.17] },
    { at: 1.9, eye: [0.1, 8.1 + tall * 9.4, 11.2 + tall * 7.2], look: [0.1, -0.2, 0.35 + tall * 0.3], fov: 36, shift: [0, 0.05 + tall * 0.06] },
    { at: 3.45, eye: [0.1, 7.8 + tall * 9.4, 10.8 + tall * 7.2], look: [0.1, -0.2, 0.35 + tall * 0.3], fov: 36, shift: [0, 0.05 + tall * 0.06] },
    { at: 4.6, eye: [hx * 0.8, 3.5, hz + 3.7], look: [hx * 0.9, 0.1, hz - 0.3], fov: 34, shift: [0, 0] },
    { at: 6.8, eye: [hx * 0.8, 3.4, hz + 3.6], look: [hx * 0.9, 0.1, hz - 0.3], fov: 34, shift: [0, 0] },
    { at: 7.65, eye: [px + 0.95, 1.25 + tall * 0.75, pz + 2.35 + tall * 1.2], look: [px + 0.02, 0.1, pz - 0.06], fov: 32, shift: [mix(0.17, 0, tall), tall * 0.13] },
    { at: 8.95, eye: [px + 0.5, 1.1 + tall * 0.75, pz + 2.5 + tall * 1.2], look: [px + 0.02, 0.14, pz - 0.06], fov: 32, shift: [mix(0.17, 0, tall), tall * 0.13] },
    { at: 10.7, eye: [12.6 + tall * 1.5, 9.8 + tall * 6, 22.5 + tall * 10], look: [0.2 + tall * 0.9, -0.3 + tall * 0.2, -2.2], fov: 33 + tall * 9, shift: [mix(0.1, 0.07, tall), 0.085 + tall * 0.03] },
  ];
  let i = 0;
  while (i < keys.length - 2 && u > keys[i + 1].at) i++;
  const a = keys[i], b = keys[i + 1];
  const k = ramp(u, a.at, b.at);
  return {
    eye: blend(a.eye, b.eye, k),
    look: blend(a.look, b.look, k),
    fov: mix(a.fov, b.fov, k),
    shift: [mix(a.shift[0], b.shift[0], k), mix(a.shift[1], b.shift[1], k)],
    hold: { x: mix(-0.36, 0, tall), y: mix(0.04, 0.32 + (0.47 - room) * 1.5, tall), away: mix(2.3, 3.1, tall), size: mix(1, Math.min(1, Math.max(0.5, (room - 0.08) / 0.39)), tall) },
  };
}
