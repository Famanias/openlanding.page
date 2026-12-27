import * as THREE from "three";
import type { V3 } from "./kit";

/** Sky, sun and lamps for any hour. Everything here is a plain function of the time. */
export type Light = {
  hour: number;
  /** Direction towards the sun, or towards the moon once it is dark. */
  sun: V3;
  sunColor: THREE.Color;
  sunPower: number;
  /** Top of the sky, its edge, and the glow around the sun. */
  top: THREE.Color;
  edge: THREE.Color;
  glow: THREE.Color;
  /** Light of the sky on everything that sees it. */
  sky: number;
  /** 0 by day, 1 when all lamps are on. */
  lamps: number;
  stars: number;
  /** Height of the real sun in degrees. */
  height: number;
};

const SUNRISE = 6;
const SUNSET = 20;

/** Stops by the height of the sun, in degrees. */
const STOPS: { at: number; top: string; edge: string; glow: string; sun: string; power: number; sky: number; lamps: number; stars: number }[] = [
  { at: -24, top: "#060B1C", edge: "#16223F", glow: "#16223F", sun: "#A9C0EE", power: 0.6, sky: 0.2, lamps: 1, stars: 1 },
  { at: -11, top: "#0E1838", edge: "#3A4470", glow: "#5A4C78", sun: "#A9C0EE", power: 0.42, sky: 0.26, lamps: 1, stars: 0.7 },
  { at: -4, top: "#2A3E73", edge: "#D9A0A4", glow: "#F0A08E", sun: "#FF9A66", power: 0.08, sky: 0.5, lamps: 1, stars: 0.1 },
  { at: 1, top: "#4E74B4", edge: "#F3B79B", glow: "#FFA066", sun: "#FF8E4E", power: 1.2, sky: 0.6, lamps: 0.85, stars: 0 },
  { at: 9, top: "#5A93CF", edge: "#F2DCC0", glow: "#FFD09A", sun: "#FFB676", power: 3, sky: 0.72, lamps: 0.35, stars: 0 },
  { at: 24, top: "#4C93D8", edge: "#CDE3EE", glow: "#FFF0D2", sun: "#FFE9CC", power: 4.1, sky: 0.86, lamps: 0, stars: 0 },
  { at: 60, top: "#3C86D4", edge: "#C6E0EE", glow: "#FFFFFF", sun: "#FFF7EA", power: 4.4, sky: 0.95, lamps: 0, stars: 0 },
];
const PARSED = STOPS.map((s) => ({ ...s, top: new THREE.Color(s.top), edge: new THREE.Color(s.edge), glow: new THREE.Color(s.glow), sun: new THREE.Color(s.sun) }));

export function lightAt(time: number): Light {
  const hour = ((time % 24) + 24) % 24;
  const day = (hour - SUNRISE) / (SUNSET - SUNRISE);
  const climb = Math.sin(day * Math.PI);
  // After dark the sun keeps sinking, slower, until midnight.
  const night = hour > SUNSET ? hour - SUNSET : hour < SUNRISE ? SUNRISE - hour : 0;
  const height = night ? -Math.min(30, night * 11) : climb * 57;
  let i = 0;
  while (i < PARSED.length - 2 && height > PARSED[i + 1].at) i++;
  const [a, b] = [PARSED[i], PARSED[i + 1]];
  const k = Math.min(Math.max((height - a.at) / (b.at - a.at), 0), 1);
  const n = (p: number, q: number) => p + (q - p) * k;
  const c = (p: THREE.Color, q: THREE.Color) => p.clone().lerp(q, k);
  // The sun crosses from right to left in front of the house. The moon stands high at the right.
  const turn = day * Math.PI;
  const dark = height < -5;
  const up = (Math.max(height, 1.5) * Math.PI) / 180;
  const sun: V3 = dark ? [0.46, 0.66, 0.6] : [Math.cos(turn) * Math.cos(up), Math.sin(up), (0.25 + 0.75 * Math.abs(Math.sin(turn))) * Math.cos(up)];
  const l = Math.hypot(...sun);
  return {
    hour,
    height,
    sun: [sun[0] / l, sun[1] / l, sun[2] / l],
    sunColor: c(a.sun, b.sun),
    sunPower: n(a.power, b.power),
    top: c(a.top, b.top),
    edge: c(a.edge, b.edge),
    glow: c(a.glow, b.glow),
    sky: n(a.sky, b.sky),
    lamps: n(a.lamps, b.lamps),
    stars: n(a.stars, b.stars),
  };
}

export function clock(time: number) {
  const m = Math.round((((time % 24) + 24) % 24) * 12) * 5;
  const h = Math.floor(m / 60) % 24;
  return `${((h + 11) % 12) + 1}:${String(m % 60).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}
