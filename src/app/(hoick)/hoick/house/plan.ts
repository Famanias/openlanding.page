/**
 * The plan of the house, in metres. x runs left to right, y up, z towards the visitor.
 * Everything else is built from these numbers: walls, windows, rooms, light, the drawing, the takeoff.
 */

/** Finished ground floor, its ceiling, finished upper floor, its ceiling. */
export const GF = 0.36;
export const GC = 2.96;
export const FF = 3.24;
export const FC = 5.69;
/** Underside of the roof at the outer edge of the eaves: main house, kitchen wing. */
export const EAVE = [5.85, 3.2] as const;
/** How high walls are built, before the roof cuts them to size. */
export const WALL_TOP = [EAVE[0] + 5, EAVE[1] + 2.6] as const;

export type Rect = { x0: number; x1: number; z0: number; z1: number };
/** Outer faces of the timber frame. */
export const MAIN: Rect = { x0: -5.4, x1: 5.4, z0: -3.8, z1: 3.8 };
export const WING: Rect = { x0: 5.4, x1: 10, z0: -3.3, z1: 2.1 };
/** Outer walls: board, 140 mm stud, plasterboard. Partitions are thinner. */
export const WALL = 0.2;
export const PARTITION = 0.12;

export type Kind = "window" | "door" | "patio" | "french" | "gap";
/** A hole in a wall: from `a` to `b` along the wall, from `y0` to `y1` in height. */
export type Opening = { a: number; b: number; y0: number; y1: number; kind: Kind; room: number; panes?: [number, number] };
/** `at` is the outer face for outer walls and the middle for partitions. `out` points outside. */
export type Wall = { id: string; along: "x" | "z"; at: number; a: number; b: number; y0: number; y1: number; out: 1 | -1 | 0; wing?: boolean; rooms: [number, number]; openings: Opening[] };

export type Room = Rect & { name: string; y0: number; y1: number };
/** Room 0 is outdoors. */
export const ROOMS: Room[] = [
  { name: "Outside", x0: 0, x1: 0, z0: 0, z1: 0, y0: 0, y1: 0 },
  { name: "Living room", x0: -5.2, x1: -1.32, z0: -3.6, z1: 3.6, y0: GF, y1: GC },
  { name: "Hall", x0: -1.2, x1: 1.3, z0: -3.6, z1: 3.6, y0: GF, y1: GC },
  { name: "Dining room", x0: 1.42, x1: 5.2, z0: -3.6, z1: 3.6, y0: GF, y1: GC },
  { name: "Kitchen", x0: 5.4, x1: 9.8, z0: -3.1, z1: 1.9, y0: GF, y1: GC },
  { name: "Landing", x0: -1.2, x1: 1.3, z0: -3.6, z1: 3.6, y0: FF, y1: FC },
  { name: "Bedroom", x0: -5.2, x1: -1.32, z0: -3.6, z1: 3.6, y0: FF, y1: FC },
  { name: "Study", x0: 1.42, x1: 5.2, z0: 0.06, z1: 3.6, y0: FF, y1: FC },
  { name: "Bathroom", x0: 1.42, x1: 5.2, z0: -3.6, z1: -0.06, y0: FF, y1: FC },
];
export const ROOM = { out: 0, living: 1, hall: 2, dining: 3, kitchen: 4, landing: 5, bedroom: 6, study: 7, bath: 8 } as const;

/** Stairs: 16 risers, climbing away from the front door. */
export const STAIRS = { x0: 0.36, x1: 1.3, start: 1.75, going: 0.25, risers: 16, rise: (FF - GF) / 16 };
export const STAIRS_END = STAIRS.start - (STAIRS.risers - 1) * STAIRS.going;
/** The hole in the upper floor above them. */
export const STAIRWELL: Rect = { x0: STAIRS.x0 - 0.06, x1: STAIRS.x1, z0: STAIRS_END, z1: 1.95 };

const hole = (kind: Kind, room: number, a: number, b: number, y0: number, y1: number, panes?: [number, number]): Opening => ({ kind, room, a, b, y0, y1, panes });
const R = ROOM;
const DOOR = GF + 2.12;
const TALL = GF + 2.2;

export const OUTER: Wall[] = [
  {
    id: "front", along: "x", at: MAIN.z1, a: MAIN.x0, b: MAIN.x1, y0: 0.2, y1: WALL_TOP[0], out: 1, rooms: [R.living, R.out],
    openings: [
      hole("window", R.living, -4.6, -2.2, GF + 0.5, TALL, [3, 1]),
      hole("door", R.hall, -0.92, 0.1, GF, TALL),
      hole("window", R.hall, 0.3, 0.72, GF + 0.02, TALL, [1, 1]),
      hole("window", R.dining, 2.1, 4.5, GF + 0.5, TALL, [3, 1]),
      hole("french", R.bedroom, -4.2, -2.6, FF, FF + 2.12, [2, 1]),
      hole("window", R.landing, -0.75, 0.55, FF + 0.8, FF + 2.12, [2, 1]),
      hole("window", R.study, 2.4, 4.2, FF + 0.8, FF + 2.12, [2, 1]),
    ],
  },
  {
    id: "back", along: "x", at: MAIN.z0, a: MAIN.x0, b: MAIN.x1, y0: 0.2, y1: WALL_TOP[0], out: -1, rooms: [R.living, R.out],
    openings: [
      hole("patio", R.living, -4.5, -2.3, GF, TALL, [2, 1]),
      hole("window", R.hall, -0.7, 0.5, GF + 0.9, TALL, [2, 1]),
      hole("window", R.dining, 2.4, 4.2, GF + 0.9, TALL, [2, 1]),
      hole("window", R.bedroom, -4.1, -2.5, FF + 0.8, FF + 2.12, [2, 1]),
      hole("window", R.landing, -0.6, 0.6, FF + 0.8, FF + 2.12, [2, 1]),
      hole("window", R.bath, 2.9, 3.9, FF + 1.15, FF + 2.12, [1, 1]),
    ],
  },
  {
    id: "left", along: "z", at: MAIN.x0, a: MAIN.z0, b: MAIN.z1, y0: 0.2, y1: WALL_TOP[0], out: -1, rooms: [R.living, R.out],
    openings: [
      hole("window", R.living, -2.75, -1.55, GF + 0.5, TALL, [1, 1]),
      hole("window", R.living, 1.55, 2.75, GF + 0.5, TALL, [1, 1]),
      hole("window", R.bedroom, -2.6, -1.6, FF + 0.8, FF + 2.12, [1, 1]),
      hole("window", R.bedroom, 1.9, 2.9, FF + 0.8, FF + 2.12, [1, 1]),
    ],
  },
  {
    id: "right", along: "z", at: MAIN.x1, a: MAIN.z0, b: MAIN.z1, y0: 0.2, y1: WALL_TOP[0], out: 1, rooms: [R.dining, R.kitchen],
    openings: [hole("gap", R.dining, -2.7, 1.5, GF, GF + 2.3)],
  },
  {
    id: "wing-front", along: "x", at: WING.z1, a: WING.x0, b: WING.x1, y0: 0.2, y1: WALL_TOP[1], out: 1, wing: true, rooms: [R.kitchen, R.out],
    openings: [hole("window", R.kitchen, 6.3, 9.1, GF + 0.95, TALL, [3, 1])],
  },
  {
    id: "wing-back", along: "x", at: WING.z0, a: WING.x0, b: WING.x1, y0: 0.2, y1: WALL_TOP[1], out: -1, wing: true, rooms: [R.kitchen, R.out],
    openings: [hole("window", R.kitchen, 7.1, 8.9, GF + 1.12, TALL, [2, 1])],
  },
  {
    id: "wing-right", along: "z", at: WING.x1, a: WING.z0, b: WING.z1, y0: 0.2, y1: WALL_TOP[1], out: 1, wing: true, rooms: [R.kitchen, R.out],
    openings: [hole("patio", R.kitchen, -2.1, 1.1, GF, TALL, [3, 1])],
  },
];

export const INNER: Wall[] = [
  {
    id: "living-hall", along: "z", at: -1.26, a: -3.6, b: 3.6, y0: GF, y1: GC, out: 0, rooms: [R.living, R.hall],
    openings: [hole("gap", R.living, -3.3, -2.1, GF, DOOR), hole("gap", R.living, 1.2, 3.1, GF, DOOR)],
  },
  {
    id: "hall-dining", along: "z", at: 1.36, a: -3.6, b: 3.6, y0: GF, y1: GC, out: 0, rooms: [R.hall, R.dining],
    openings: [hole("gap", R.dining, -3.3, -2.2, GF, DOOR), hole("gap", R.dining, 2.05, 3.3, GF, DOOR)],
  },
  {
    id: "bedroom-landing", along: "z", at: -1.26, a: -3.6, b: 3.6, y0: FF, y1: FC, out: 0, rooms: [R.bedroom, R.landing],
    openings: [hole("gap", R.bedroom, -3.3, -2.2, FF, FF + 2.08)],
  },
  {
    id: "landing-rooms", along: "z", at: 1.36, a: -3.6, b: 3.6, y0: FF, y1: FC, out: 0, rooms: [R.landing, R.study],
    openings: [hole("gap", R.bath, -3.3, -2.4, FF, FF + 2.08), hole("gap", R.study, 2.3, 3.2, FF, FF + 2.08)],
  },
  { id: "study-bath", along: "x", at: 0, a: 1.42, b: 5.2, y0: FF, y1: FC, out: 0, rooms: [R.bath, R.study], openings: [] },
];

export type Span = { a: number; b: number; y0: number; y1: number };

/** Cuts holes out of a panel. The pieces share all their corners, so no cracks can open between them. */
export function without(panel: Span, holes: Span[]): Span[] {
  const inside = (v: number, lo: number, hi: number) => v > lo + 1e-6 && v < hi - 1e-6;
  const near = holes.filter((h) => h.a < panel.b && h.b > panel.a && h.y0 < panel.y1 && h.y1 > panel.y0);
  if (!near.length) return [panel];
  const cuts = (lo: number, hi: number, at: number[]) => [lo, ...[...new Set(at.filter((v) => inside(v, lo, hi)))].sort((p, q) => p - q), hi];
  const as = cuts(panel.a, panel.b, near.flatMap((h) => [h.a, h.b]));
  const ys = cuts(panel.y0, panel.y1, near.flatMap((h) => [h.y0, h.y1]));
  const out: Span[] = [];
  for (let i = 0; i + 1 < as.length; i++)
    for (let j = 0; j + 1 < ys.length; j++) {
      const a = (as[i] + as[i + 1]) / 2;
      const y = (ys[j] + ys[j + 1]) / 2;
      if (!near.some((h) => inside(a, h.a, h.b) && inside(y, h.y0, h.y1))) out.push({ a: as[i], b: as[i + 1], y0: ys[j], y1: ys[j + 1] });
    }
  return out;
}

export const FEET = 3.28084;
export const squareFeet = (r: Rect) => Math.round((r.x1 - r.x0) * (r.z1 - r.z0) * FEET * FEET);
/** 12' 6" */
export function feetInches(metres: number) {
  const inches = Math.round(metres * FEET * 12);
  return `${Math.floor(inches / 12)}′ ${inches % 12}″`;
}
export const FLOOR_AREA = [1, 2, 3, 4, 5, 6, 7, 8].reduce((sum, i) => sum + squareFeet(ROOMS[i]), 0);
