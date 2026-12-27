import { EAVE } from "./plan";

/**
 * One roof that can take any of five shapes. Its cross-section is a line through five points, front to
 * back, and `hip` leans the ends in. Every shape is a set of numbers, so one can turn into another.
 */
export type Shape = {
  /** Heights of the five points above the eaves, as a share of the roof's height. */
  line: [number, number, number, number, number];
  /** Where the second and fourth point lie, as a share of half the depth. */
  knee: number;
  /** How far the ends lean in, as a share of half the depth. 0 is a gable. */
  hip: number;
  /** The run from eaves to top, as a share of half the depth. Used for the pitch. */
  run: number;
};
export type RoofStyle = "gable" | "hip" | "barn" | "shed" | "butterfly";

export const ROOFS: Record<RoofStyle, { name: string; height: number; shape: Shape }> = {
  gable: { name: "Gable", height: 3.4, shape: { line: [0, 0.5, 1, 0.5, 0], knee: 0.5, hip: 0, run: 1 } },
  hip: { name: "Hip", height: 2.7, shape: { line: [0, 0.5, 1, 0.5, 0], knee: 0.5, hip: 0.98, run: 1 } },
  barn: { name: "Barn", height: 3.8, shape: { line: [0, 0.66, 1, 0.66, 0], knee: 0.64, hip: 0, run: 1 } },
  shed: { name: "Shed", height: 2.3, shape: { line: [1, 0.75, 0.5, 0.25, 0], knee: 0.5, hip: 0, run: 2 } },
  butterfly: { name: "Butterfly", height: 1.5, shape: { line: [1, 0.5, 0, 0.5, 1], knee: 0.5, hip: 0, run: 1 } },
};
export const STYLES = Object.keys(ROOFS) as RoofStyle[];

/** How low and how high the roof can be pulled. */
export const LOWEST = 0.5;
export const HIGHEST = 4.8;

export type RoofState = Shape & { height: number };
export const roofState = (style: RoofStyle, height = ROOFS[style].height): RoofState => ({ ...ROOFS[style].shape, height });

export function mixRoof(a: RoofState, b: RoofState, k: number): RoofState {
  const m = (p: number, q: number) => p + (q - p) * k;
  return { line: a.line.map((v, i) => m(v, b.line[i])) as Shape["line"], knee: m(a.knee, b.knee), hip: m(a.hip, b.hip), run: m(a.run, b.run), height: m(a.height, b.height) };
}

/** Thickness of the roof, measured straight down. */
export const ROOF_THICK = 0.24;

/** A roof over one part of the house. `x0` and `x1` are its outer edges. */
export type Cover = { eave: number; z: number; half: number; x0: number; x1: number; leftIsFree: boolean; scale: number; cap: number };
export const COVERS: Cover[] = [
  { eave: EAVE[0], z: 0, half: 4.25, x0: -5.85, x1: 5.85, leftIsFree: true, scale: 1, cap: 99 },
  { eave: EAVE[1], z: -0.6, half: 3.1, x0: 5.41, x1: 10.42, leftIsFree: false, scale: 3.1 / 4.25, cap: 2.3 },
];

export const heightOf = (s: RoofState, c: Cover) => Math.min(s.height * c.scale, c.cap);
/** The five points of the cross-section: z, and height above the eaves. */
export function points(s: RoofState, c: Cover) {
  const h = heightOf(s, c);
  return [-1, -s.knee, 0, s.knee, 1].map((k, i) => ({ z: c.z + k * c.half, y: s.line[i] * h }));
}
/** How far the end of the roof has moved in at a height above the eaves. */
export function inset(s: RoofState, c: Cover, y: number) {
  const h = heightOf(s, c);
  return h > 0.01 ? s.hip * c.half * (y / h) : 0;
}
/** Height of the underside of the roof at a point of the plan. */
export function under(s: RoofState, c: Cover, x: number, z: number) {
  const p = points(s, c);
  let i = 0;
  while (i < 3 && z > p[i + 1].z) i++;
  const k = (z - p[i].z) / (p[i + 1].z - p[i].z);
  let y = p[i].y + (p[i + 1].y - p[i].y) * k;
  const lean = s.hip * c.half;
  if (lean > 0.05) {
    const edge = c.leftIsFree ? Math.min(c.x1 - x, x - c.x0) : c.x1 - x;
    y = Math.min(y, (edge / lean) * heightOf(s, c));
  }
  return c.eave + y;
}
/** Index of the highest point: the ridge, or the high edge. */
export function peak(s: RoofState) {
  let best = 2;
  s.line.forEach((v, i) => {
    if (v > s.line[best] + 1e-3) best = i;
  });
  return best;
}
export const pitch = (s: RoofState) => (Math.atan(s.height / (s.run * COVERS[0].half)) * 180) / Math.PI;

/** Surface of all slopes in square metres. A hip has the same area as a gable of the same pitch, less its overlap. */
export function roofArea(s: RoofState) {
  return COVERS.reduce((sum, c) => {
    const p = points(s, c);
    let area = 0;
    for (let i = 0; i < 4; i++) {
      const slope = Math.hypot(p[i + 1].z - p[i].z, p[i + 1].y - p[i].y);
      const ends = c.leftIsFree ? 2 : 1;
      area += slope * (c.x1 - c.x0 - (ends * (inset(s, c, p[i].y) + inset(s, c, p[i + 1].y))) / 2);
    }
    const lean = s.hip * c.half;
    if (lean > 0.05) area += (c.leftIsFree ? 2 : 1) * c.half * Math.hypot(lean, heightOf(s, c));
    return sum + area;
  }, 0);
}
