import { Kit, type V3 } from "./kit";
import { FC, FF, GC, GF, INNER, MAIN, OUTER, PARTITION, ROOM, ROOMS, STAIRS, STAIRS_END, STAIRWELL, WALL, WING, without, type Opening, type Span, type Wall } from "./plan";

export const FRAME = "#22292B";
export const PAINT = "#F1EFE9";
export const PINK = "#D6156A";
const OAK = "#FFFFFF";

/** When each trade arrives, on the clock of the build, which runs from 0 to 10. */
export const WHEN = { slab: 0.5, studs: 1.2, stairs: 2.3, joists: 2.4, upper: 2.9, rafters: 3.7, boards: 4.5, deck: 5.1, windows: 5.4, chimney: 5.5, tiles: 5.9, cladding: 6.8, plaster: 7.4, furniture: 7.9, trim: 8.4, garden: 8.9 } as const;

/** Turns wall coordinates into the world: along the wall, height, and distance out from its outer face. */
export function onWall(w: Wall) {
  const out = w.out || 1;
  return (a: number, y: number, d: number): V3 => (w.along === "x" ? [a, y, w.at + d * out] : [w.at + d * out, y, a]);
}
const spanOf = (o: Opening): Span => ({ a: o.a, b: o.b, y0: o.y0, y1: o.y1 });
/** The other wall of the same corner covers this much, so boards don't overlap there. */
const along = (w: Wall, a: number) => (a - w.a) / (w.b - w.a);

export type Counts = { studs: number; panels: number; joists: number; windows: number; doors: number; steps: number; concrete: number };

/** The parts that stay the same under every roof and cladding. */
export function buildShell(kit: Kit): Counts {
  const n: Counts = { studs: 0, panels: 0, joists: 0, windows: 0, doors: 0, steps: STAIRS.risers, concrete: 0 };
  foundations(kit, n);
  floors(kit, n);
  for (const w of OUTER) outerWall(kit, w, n);
  for (const w of INNER) partition(kit, w, n);
  for (let i = 1; i < ROOMS.length; i++) plaster(kit, i);
  for (const w of [...OUTER, ...INNER]) for (const o of w.openings) fitOpening(kit, w, o, n);
  stairs(kit);
  chimney(kit);
  porch(kit);
  return n;
}

function foundations(kit: Kit, n: Counts) {
  kit.room(0).look({ color: "#B9B9B2", rough: 0.92 });
  for (const [i, r] of [MAIN, WING].entries()) {
    kit.arrive(WHEN.slab + i * 0.3, 0, -0.6, 0);
    kit.box("stone", [r.x0 + (i ? 0.02 : -0.02), -0.3, r.z0 - 0.02], [r.x1 + 0.02, 0.2, r.z1 + 0.02]);
    kit.look({ color: "#C9A36E", rough: 0.8 });
    kit.box("osb", [r.x0 + 0.02, 0.2, r.z0 + 0.02], [r.x1 - 0.02, GF - 0.025, r.z1 - 0.02], { grain: 0 });
    kit.look({ color: "#B9B9B2", rough: 0.92 });
    n.concrete += (r.x1 - r.x0) * (r.z1 - r.z0) * 0.5;
  }
}

function floors(kit: Kit, n: Counts) {
  const cut = (r: { x0: number; x1: number; z0: number; z1: number }, hole?: typeof STAIRWELL) =>
    without({ a: r.x0, b: r.x1, y0: r.z0, y1: r.z1 }, hole ? [{ a: hole.x0, b: hole.x1, y0: hole.z0, y1: hole.z1 }] : []);
  // Each floor reaches to the middle of the walls around it, so doorways have a floor too.
  const reach = PARTITION / 2;
  ROOMS.forEach((r, i) => {
    if (!i) return;
    const up = r.y0 === FF;
    kit.room(i).arrive(up ? WHEN.stairs + 0.4 : WHEN.slab + 0.5, 0, up ? 0 : -0.4, 0);
    const tiled = i === ROOM.bath;
    kit.look({ color: tiled ? "#E4E6E2" : "#F2E6D6", rough: tiled ? 0.35 : 0.52 });
    const edge = { x0: r.x0 - (r.x0 > MAIN.x0 + WALL + 0.01 && i !== ROOM.kitchen ? reach : 0), x1: r.x1 + (r.x1 < MAIN.x1 - WALL - 0.01 || i === ROOM.dining ? (i === ROOM.dining ? WALL : reach) : 0), z0: r.z0 - (i === ROOM.study ? 0.06 : 0), z1: r.z1 + (i === ROOM.bath ? 0.06 : 0) };
    for (const p of cut(edge, i === ROOM.landing ? STAIRWELL : undefined)) kit.box(tiled ? "paving" : "oak", [p.a, r.y0 - 0.025, p.y0], [p.b, r.y0, p.y1], { grain: 2 });
    kit.arrive(WHEN.plaster + 0.2, 0, 0.3, 0).look({ color: "#F6F5F1", rough: 0.95 });
    for (const p of cut(r, i === ROOM.hall ? STAIRWELL : undefined)) kit.box("solid", [p.a, r.y1, p.y0], [p.b, r.y1 + 0.015, p.y1], { skip: "+y" });
  });
  // The lining of the stairwell.
  kit.room(ROOM.landing).look({ color: PAINT, rough: 0.6 });
  const s = STAIRWELL;
  const [lo, hi] = [GC, FF - 0.001];
  kit.box("solid", [s.x0 - 0.02, lo, s.z0 - 0.02], [s.x0, hi, s.z1 + 0.02]);
  kit.box("solid", [s.x1 - 0.004, lo, s.z0 - 0.02], [s.x1 + 0.02, FF + 0.004, s.z1 + 0.02]);
  kit.box("solid", [s.x0, lo, s.z1], [s.x1, hi, s.z1 + 0.02]);
  kit.box("solid", [s.x0, lo, s.z0 - 0.02], [s.x1, hi, s.z0]);

  // Joists, seen while the house goes up.
  kit.room(0).look({ color: "#FFFFFF", rough: 0.75 });
  for (let x = MAIN.x0 + 0.1; x < MAIN.x1; x += 0.4) {
    const [z0, z1] = [MAIN.z0 + 0.03, MAIN.z1 - 0.03];
    const over = x > s.x0 - 0.05 && x < s.x1 + 0.02;
    kit.arrive(WHEN.joists + ((x - MAIN.x0) / 10.8) * 0.5, 0, 1.2, 0);
    for (const [a, b] of over ? [[z0, s.z0 - 0.03], [s.z1 + 0.03, z1]] : [[z0, z1]]) {
      kit.box("frame", [x - 0.022, GC + 0.03, a], [x + 0.022, FF - 0.03, b], { grain: 2, shift: x });
      n.joists++;
    }
  }
}

function outerWall(kit: Kit, w: Wall, n: Counts) {
  const at = onWall(w);
  const storeys: [number, number, number][] = w.wing ? [[GF, GC, WHEN.studs + 0.5]] : [[GF, GC, WHEN.studs], [FF, FC, WHEN.upper]];
  const holes = w.openings.map(spanOf);
  const stud = (a: number, y0: number, y1: number, width = 0.045) => kit.box("frame", at(a - width / 2, y0, -0.152), at(a + width / 2, y1, -0.014), { shift: a });
  const plate = (a: number, b: number, y0: number, y1: number) => kit.box("frame", at(a, y0, -0.152), at(b, y1, -0.014), { grain: w.along === "x" ? 0 : 2, shift: y0 });

  kit.room(w.wing ? -1 : 0).look({ color: "#FFFFFF", rough: 0.78 });
  for (const [y0, y1, start] of storeys) {
    kit.arrive(start, 0, 0.15, 0);
    plate(w.a, w.b, y0, y0 + 0.045);
    kit.arrive(start + 0.75, 0, 0.6, 0);
    plate(w.a, w.b, y1 - 0.045, y1 + 0.02);
    const here = holes.filter((h) => h.y0 < y1 && h.y1 > y0);
    for (let a = w.a + 0.03; a < w.b; a += 0.406) {
      const hole = here.find((h) => a > h.a - 0.06 && a < h.b + 0.06);
      kit.arrive(start + 0.1 + along(w, a) * 0.6, 0, 1.6, 0);
      if (!hole) {
        stud(a, y0 + 0.045, y1 - 0.045);
        n.studs++;
        continue;
      }
      if (hole.y0 > y0 + 0.2) stud(a, y0 + 0.045, hole.y0 - 0.045);
      if (hole.y1 < y1 - 0.3) stud(a, hole.y1 + 0.2, y1 - 0.045);
      n.studs++;
    }
    for (const h of here) {
      kit.arrive(start + 0.5, 0, 0.9, 0);
      for (const a of [h.a - 0.04, h.b + 0.04]) {
        stud(a, y0 + 0.045, y1 - 0.045, 0.07);
        n.studs++;
      }
      plate(h.a, h.b, h.y1 + 0.004, h.y1 + 0.2);
      if (h.y0 > y0 + 0.2) plate(h.a, h.b, h.y0 - 0.045, h.y0 - 0.002);
    }
  }
  // Above the top plate the studs run up into the roof, which cuts them off.
  const top = storeys[storeys.length - 1][1] + 0.02;
  for (let a = w.a + 0.23; a < w.b; a += 0.406) {
    kit.arrive(WHEN.rafters + 0.2 + along(w, a) * 0.4, 0, 0.8, 0);
    stud(a, top, w.y1);
  }
  // Sheets of board on the outside, 1.22 m wide.
  kit.look({ color: "#FFFFFF", rough: 0.85 });
  const d = w.out;
  for (let a = w.a; a < w.b - 0.01; a += 1.22)
    for (let y = w.y0; y < w.y1 - 0.01; y += 2.44) {
      kit.arrive(WHEN.boards + along(w, a) * 0.5 + (y / w.y1) * 0.35, w.along === "x" ? 0 : d * 1.6, 0.2, w.along === "x" ? d * 1.6 : 0);
      const sheet = { a, b: Math.min(a + 1.22, w.b), y0: y, y1: Math.min(y + 2.44, w.y1) };
      for (const p of without(sheet, holes)) kit.box("osb", at(p.a, p.y0, -0.012), at(p.b, p.y1, 0), { shift: a });
      if (y < (w.wing ? 3 : 5.6)) n.panels++;
    }
  // What the section cut shows in solid colour.
  kit.arrive(-10);
  const ends = w.along === "x" ? 0 : WALL;
  for (const p of without({ a: w.a + ends, b: w.b - ends, y0: w.y0, y1: w.y1 }, holes)) kit.box("poche", at(p.a, p.y0, -WALL), at(p.b, p.y1, 0.05));
}

function partition(kit: Kit, w: Wall, n: Counts) {
  const at = onWall(w);
  const holes = w.openings.map(spanOf);
  const start = w.y0 === GF ? WHEN.studs + 0.4 : WHEN.upper + 0.3;
  kit.room(0).look({ color: "#FFFFFF", rough: 0.78 });
  const half = PARTITION / 2 - 0.018;
  for (let a = w.a + 0.03; a < w.b; a += 0.406) {
    const hole = holes.find((h) => a > h.a - 0.04 && a < h.b + 0.04);
    kit.arrive(start + along(w, a) * 0.4, 0, 1.4, 0);
    kit.box("frame", at(a - 0.022, hole ? hole.y1 + 0.03 : w.y0, -half), at(a + 0.022, w.y1 - 0.005, half), { shift: a });
    n.studs++;
  }
  kit.arrive(-10);
  for (const p of without({ a: w.a, b: w.b, y0: w.y0, y1: w.y1 }, holes)) kit.box("poche", at(p.a, p.y0, -PARTITION / 2), at(p.b, p.y1, PARTITION / 2));
}

/** Plaster and skirting around one room, with holes wherever a wall there has one. */
function plaster(kit: Kit, i: number) {
  const r = ROOMS[i];
  const sides = [
    { along: "x", plane: r.z0, dir: -1, a: r.x0, b: r.x1 },
    { along: "x", plane: r.z1, dir: 1, a: r.x0, b: r.x1 },
    { along: "z", plane: r.x0, dir: -1, a: r.z0, b: r.z1 },
    { along: "z", plane: r.x1, dir: 1, a: r.z0, b: r.z1 },
  ] as const;
  const colors: Record<number, string> = { [ROOM.living]: "#E9E6DD", [ROOM.dining]: "#DDE3DD", [ROOM.bedroom]: "#D9DFE2", [ROOM.study]: "#CFD9CF", [ROOM.bath]: "#EDEFEC" };
  for (const s of sides) {
    const holes = [...OUTER, ...INNER].filter((w) => w.along === s.along && Math.abs(w.at - s.plane) < WALL + 0.03).flatMap((w) => w.openings.map(spanOf));
    const p = (a: number, y: number, d: number): V3 => (s.along === "x" ? [a, y, s.plane + d * s.dir] : [s.plane + d * s.dir, y, a]);
    kit.room(i).arrive(WHEN.plaster + (r.y0 === FF ? 0.15 : 0), 0, -0.5, 0).look({ color: colors[i] ?? "#EEECE5", rough: 0.94 });
    for (const q of without({ a: s.a, b: s.b, y0: r.y0, y1: r.y1 }, holes)) kit.box("solid", p(q.a, q.y0, 0), p(q.b, q.y1, 0.018));
    kit.arrive(WHEN.plaster + 0.4).look({ color: PAINT, rough: 0.5 });
    // Casings of the doorways stand on the floor, so the skirting stops before them.
    const wide = holes.filter((h) => h.y0 < r.y0 + 0.05 && h.y1 > r.y0 + 0.2).map((h) => ({ ...h, a: h.a - 0.075, b: h.b + 0.075 }));
    for (const q of without({ a: s.a, b: s.b, y0: r.y0, y1: r.y0 + 0.11 }, wide)) kit.box("solid", p(q.a, q.y0, 0), p(q.b, q.y1, -0.016), { bevel: 0.005 });
  }
}

/** Lining, casing, frame and glass of one opening. */
function fitOpening(kit: Kit, w: Wall, o: Opening, n: Counts) {
  const at = onWall(w);
  const outer = w.out !== 0;
  const isRight = w.id === "right";
  const [dIn, dOut] = outer ? [isRight ? -WALL - 0.002 : -WALL, isRight ? 0.002 : 0.01] : [-PARTITION / 2 - 0.002, PARTITION / 2 + 0.002];
  const start = outer && !isRight ? WHEN.windows + along(w, o.a) * 0.3 : WHEN.plaster + 0.3;
  const push = (k: number): [number, number, number] => (w.along === "x" ? [0, 0, k * (w.out || 1)] : [k * (w.out || 1), 0, 0]);
  kit.room(o.room).arrive(start, ...push(outer ? 0.6 : 0)).look({ color: PAINT, rough: 0.5 });
  const t = 0.018;
  const floor = o.y0 < GF + 0.05 || (o.y0 > FF - 0.05 && o.y0 < FF + 0.05);
  // Lining on all four sides.
  kit.box("solid", at(o.a, o.y0, dIn), at(o.a + t, o.y1, dOut));
  kit.box("solid", at(o.b - t, o.y0, dIn), at(o.b, o.y1, dOut));
  kit.box("solid", at(o.a + t, o.y1 - t, dIn), at(o.b - t, o.y1, dOut));
  if (!floor) kit.box("solid", at(o.a - 0.06, o.y0 - 0.03, dIn - 0.05), at(o.b + 0.06, o.y0, dIn + 0.02), { bevel: 0.008 }).box("solid", at(o.a + t, o.y0, dIn), at(o.b - t, o.y0 + t, dOut));
  // Casing on the inside, and on the other side of a partition.
  const casing = (d0: number, d1: number, room: number) => {
    kit.room(room);
    const c = 0.075;
    const foot = floor ? o.y0 : o.y0 - 0.0;
    kit.box("solid", at(o.a - c, foot, d0), at(o.a, o.y1, d1));
    kit.box("solid", at(o.b, foot, d0), at(o.b + c, o.y1, d1));
    kit.box("solid", at(o.a - c, o.y1, d0), at(o.b + c, o.y1 + c, d1));
  };
  casing(dIn - 0.014, dIn + 0.001, outer ? o.room : w.rooms[0]);
  if (!outer) casing(dOut - 0.001, dOut + 0.014, w.id === "landing-rooms" ? o.room : w.rooms[1]);
  if (isRight) casing(dOut - 0.001, dOut + 0.014, ROOM.kitchen);
  if (o.kind === "gap") return;

  // The dark frame, slightly set back from the boards.
  if (o.kind === "door") n.doors++;
  else n.windows++;
  kit.room(0).look({ color: FRAME, rough: 0.42, metal: 0.1 });
  const [f0, f1] = [-0.11, 0.075];
  const a0 = o.a + t;
  const b0 = o.b - t;
  const y1 = o.y1 - t;
  const y0 = o.y0 + (floor ? 0 : t);
  const f = 0.05;
  kit.box("solid", at(a0 - 0.045, y0 - (floor ? 0 : 0.04), f0), at(a0 + f, y1 + 0.045, f1), { bevel: 0.006 });
  kit.box("solid", at(b0 - f, y0 - (floor ? 0 : 0.04), f0), at(b0 + 0.045, y1 + 0.045, f1), { bevel: 0.006 });
  kit.box("solid", at(a0 + f, y1 - f, f0), at(b0 - f, y1 + 0.045, f1), { bevel: 0.006 });
  if (floor) kit.box("solid", at(a0 + f, y0, f0), at(b0 - f, y0 + 0.02, f1));
  else kit.box("solid", at(a0 - 0.07, y0 - 0.05, f0), at(b0 + 0.07, y0 + 0.012, 0.13), { bevel: 0.008 }).box("solid", at(a0 + f, y0, f0), at(b0 - f, y0 + f, 0.02), { bevel: 0.006 });
  if (o.kind === "door" || o.kind === "french") return;

  const [cols, rows] = o.panes ?? [1, 1];
  const span = (b0 - a0 - 2 * f) / cols;
  const low = y0 + (floor ? 0.02 : f);
  const tall = (y1 - f - low) / rows;
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) sash(kit, at, a0 + f + i * span, a0 + f + (i + 1) * span, low + j * tall, low + (j + 1) * tall, o.kind === "patio" ? 0.075 : 0.05, o.kind === "patio" && i % 2 ? -0.05 : 0);
}

function sash(kit: Kit, at: (a: number, y: number, d: number) => V3, a0: number, a1: number, y0: number, y1: number, s: number, shift: number) {
  const g = 0.002;
  const [d0, d1] = [-0.075 + shift, -0.03 + shift];
  kit.box("solid", at(a0 + g, y0 + g, d0), at(a0 + s, y1 - g, d1), { bevel: 0.005 });
  kit.box("solid", at(a1 - s, y0 + g, d0), at(a1 - g, y1 - g, d1), { bevel: 0.005 });
  kit.box("solid", at(a0 + s, y0 + g, d0), at(a1 - s, y0 + s, d1), { bevel: 0.005 });
  kit.box("solid", at(a0 + s, y1 - s, d0), at(a1 - s, y1 - g, d1), { bevel: 0.005 });
  pane(kit, at, a0 + s - 0.004, a1 - s + 0.004, y0 + s - 0.004, y1 - s + 0.004, (d0 + d1) / 2);
}
export function pane(kit: Kit, at: (a: number, y: number, d: number) => V3, a0: number, a1: number, y0: number, y1: number, d: number) {
  const corners: V3[] = [at(a0, y0, d), at(a1, y0, d), at(a1, y1, d), at(a0, y1, d)];
  const o = at(a0, y0, d + 1);
  kit.flat("glass", corners, [[0, 0], [1, 0], [1, 1], [0, 1]], [o[0] - corners[0][0], 0, o[2] - corners[0][2]]);
}

function stairs(kit: Kit) {
  const s = STAIRS;
  for (let i = 0; i < s.risers - 1; i++) {
    const y = GF + (i + 1) * s.rise;
    const z = s.start - i * s.going;
    kit.arrive(WHEN.stairs + i * 0.03, 0, 0.5, 0);
    // Above the ceiling line the steps are seen from upstairs, and lit from there.
    kit.room(y > GC - 0.3 ? ROOM.landing : ROOM.hall);
    kit.look({ color: PAINT, rough: 0.6 }).box("solid", [s.x0, Math.max(GF, y - 1.4), z - s.going], [s.x1 - 0.002, y - 0.032, z], { skip: "" });
    kit.look({ color: OAK, rough: 0.48 }).box("oak", [s.x0 - 0.02, y - 0.032, z - s.going - 0.002], [s.x1 - 0.004, y, z + 0.022], { bevel: 0.008, grain: 0, shift: i * 0.13 });
    if (y - 1.4 > GF) kit.room(ROOM.hall).look({ color: PAINT, rough: 0.7 }).box("solid", [s.x0, GF, z - s.going], [s.x0 + 0.02, y - 1.4, z]);
  }
  // Closed at the back, under the top step.
  kit.room(ROOM.hall).look({ color: PAINT, rough: 0.7 }).box("solid", [s.x0, GF, STAIRS_END - 0.02], [s.x1, GC, STAIRS_END]);

  // Handrail down the stairs, level rail around the well.
  kit.arrive(WHEN.trim - 0.2, 0, 0.4, 0);
  const x = s.x0 + 0.035;
  const railY = 0.9;
  const slope = s.rise / s.going;
  const top = s.risers - 1;
  for (let i = 0; i < top; i++)
    for (const k of [0.3, 0.8]) {
      const z = s.start - (i + k) * s.going;
      const y = GF + (i + 1) * s.rise;
      const rail = GF + s.rise + (s.start - z) * slope + railY;
      if (rail > GC - 0.05 && y < FF - 0.9) continue;
      kit.room(y > GC - 0.9 ? ROOM.landing : ROOM.hall).look({ color: FRAME, rough: 0.4, metal: 0.3 }).box("solid", [x - 0.008, y, z - 0.008], [x + 0.008, Math.min(rail, y + 1.1), z + 0.008]);
    }
  kit.look({ color: OAK, rough: 0.4 });
  const endZ = s.start - ((GC - 0.1 - railY - GF - s.rise) / slope);
  kit.room(ROOM.hall).bar("oak", [x, GF + s.rise + railY, s.start], [x, GC - 0.1, endZ], 0.026, 0.026, 10);
  kit.box("oak", [x - 0.045, GF, s.start + 0.03], [x + 0.045, GF + s.rise + railY + 0.08, s.start + 0.12], { bevel: 0.01 });
  const w = STAIRWELL;
  kit.room(ROOM.landing);
  const rx = w.x0 - 0.06;
  kit.box("oak", [rx - 0.03, FF + 0.92, w.z0 + 0.02], [rx + 0.03, FF + 0.96, w.z1 + 0.09], { bevel: 0.012, grain: 2 });
  kit.box("oak", [rx - 0.03, FF + 0.92, w.z1 + 0.03], [w.x1, FF + 0.96, w.z1 + 0.09], { bevel: 0.012, grain: 0 });
  for (const [px, pz] of [[rx, w.z0 + 0.03], [rx, w.z1 + 0.06]]) kit.box("oak", [px - 0.04, FF, pz - 0.04], [px + 0.04, FF + 1.0, pz + 0.04], { bevel: 0.01 });
  kit.look({ color: FRAME, rough: 0.4, metal: 0.3 });
  for (let z = w.z0 + 0.16; z < w.z1; z += 0.115) kit.box("solid", [rx - 0.008, FF, z - 0.008], [rx + 0.008, FF + 0.93, z + 0.008]);
  for (let px = rx + 0.115; px < w.x1 - 0.03; px += 0.115) kit.box("solid", [px - 0.008, FF, w.z1 + 0.052], [px + 0.008, FF + 0.93, w.z1 + 0.068]);
}

/** Outside the left gable. The shaft is built too tall, and the roof decides where it stops. */
function chimney(kit: Kit) {
  kit.room(0).look({ color: "#FFFFFF", rough: 0.9 });
  const out = MAIN.x0;
  for (let i = 0; i < 12; i++) {
    const y = i * 1.05;
    kit.arrive(WHEN.chimney + i * 0.09, 0, 0.7, 0);
    if (y < 3) kit.box("chimney", [out - 0.82, y, -0.85], [out + 0.0, y + 1.05, 0.85]);
    else kit.box("chimney", [out - 0.68, y, -0.52], [out - 0.0, y + 1.05, 0.52]);
  }
  kit.arrive(WHEN.chimney + 0.4, 0, 0.7, 0).look({ color: "#C8C6BD", rough: 0.85 });
  kit.flat("stone", [[out - 0.86, 3.15, 0.89], [out - 0.86, 3.15, -0.89], [out - 0.6, 3.42, -0.56], [out - 0.6, 3.42, 0.56]], undefined, [-0.7, 0.7, 0]);
  kit.flat("stone", [[out - 0.86, 3.15, 0.89], [out, 3.15, 0.89], [out, 3.42, 0.5], [out - 0.6, 3.42, 0.5]], undefined, [0, 0.7, 0.7]);
  kit.flat("stone", [[out - 0.86, 3.15, -0.89], [out, 3.15, -0.89], [out, 3.42, -0.5], [out - 0.6, 3.42, -0.5]], undefined, [0, 0.7, -0.7]);
  kit.box("stone", [out - 0.86, 3.08, -0.89], [out, 3.151, 0.89], { bevel: 0.01 });
}
/** The cap that rides on top of the shaft. Its origin is the top of the bricks. */
export function chimneyCap(kit: Kit) {
  kit.room(0).arrive(WHEN.chimney + 0.8, 0, 1, 0).look({ color: "#C8C6BD", rough: 0.85 });
  const x = MAIN.x0 - 0.34;
  kit.box("stone", [x - 0.42, 0, -0.6], [x + 0.42, 0.09, 0.6], { bevel: 0.015 });
  kit.look({ color: "#A65A3C", rough: 0.8 });
  for (const z of [-0.24, 0.24]) kit.turned("solid", x, 0.09, z, [[0.15, 0], [0.14, 0.05], [0.115, 0.32], [0.135, 0.34], [0.135, 0.39], [0.1, 0.39], [0.095, 0.1]], 18);
}

function porch(kit: Kit) {
  const z = MAIN.z1;
  const [x0, x1] = [-1.4, 1.05];
  kit.room(0).arrive(WHEN.trim, 0, -0.4, 0).look({ color: "#FFFFFF", rough: 0.85 });
  kit.box("paving", [x0 - 0.15, 0, z + 0.05], [x1 + 0.15, 0.17, z + 1.75], { bevel: 0.012 });
  kit.box("paving", [x0, 0.17, z + 0.05], [x1, GF - 0.02, z + 1.4], { bevel: 0.012 });
  kit.arrive(WHEN.trim + 0.15, 0, 0.7, 0).look({ color: FRAME, rough: 0.5, metal: 0.2 });
  kit.box("solid", [x0, GF + 2.42, z + 0.03], [x1, GF + 2.58, z + 1.32], { bevel: 0.012 });
  kit.look({ color: "#D9A66C", rough: 0.6 }).box("timber", [x0 + 0.03, GF + 2.4, z + 0.075], [x1 - 0.03, GF + 2.422, z + 1.29], { grain: 0 });
  for (const x of [x0 + 0.1, x1 - 0.1]) kit.look({ color: "#E3B27C", rough: 0.6 }).box("timber", [x - 0.055, GF - 0.02, z + 1.14], [x + 0.055, GF + 2.42, z + 1.25], { bevel: 0.01, shift: x });
  // A doormat, a lamp on each side and two pots.
  kit.look({ color: "#5B4A36", rough: 1 }).box("linen", [-0.8, GF - 0.02, z + 0.35], [-0.02, GF, z + 0.85]);
  kit.look({ color: FRAME, rough: 0.4, metal: 0.5 });
  kit.box("solid", [-1.16, GF + 1.72, z + 0.05], [-1.06, GF + 1.98, z + 0.1], { bevel: 0.008 });
  kit.look({ color: "#FFE2B0", rough: 0.4, glow: 1 }).turned("solid", -1.11, GF + 1.72, z + 0.15, [[0.0, 0], [0.045, 0], [0.045, 0.24], [0, 0.24]], 14);
  // House number and letterbox.
  kit.look({ color: "#E9E9E4", rough: 0.4, metal: 0.4 }).box("solid", [0.86, GF + 1.35, z + 0.06], [1.02, GF + 1.51, z + 0.09], { bevel: 0.006 });
}

/** The front door in its own coordinates: hinge at the origin, opening towards +x, outside at +z. */
export function frontDoor(kit: Kit) {
  const w = 0.88;
  const h = 2.12;
  kit.room(0).arrive(WHEN.windows + 0.4, 0, 0, 0.8).look({ color: PINK, rough: 0.38 });
  kit.box("solid", [0.004, 0.03, -0.025], [w, h, 0.025], { bevel: 0.006 });
  // Four raised planks on each face.
  for (const s of [1, -1])
    for (let i = 0; i < 5; i++) kit.box("solid", [0.05 + i * 0.158, 0.08, s * 0.024], [0.05 + i * 0.158 + 0.147, h - 0.05, s * 0.034], { bevel: 0.006 });
  kit.look({ color: "#D9CDB0", rough: 0.25, metal: 0.95 });
  for (const s of [1, -1]) kit.bar("solid", [w - 0.09, 0.85, s * 0.075], [w - 0.09, 1.45, s * 0.075], 0.012, 0.012, 10).bar("solid", [w - 0.09, 0.93, s * 0.03], [w - 0.09, 0.93, s * 0.075], 0.008).bar("solid", [w - 0.09, 1.37, s * 0.03], [w - 0.09, 1.37, s * 0.075], 0.008);
}
/** One leaf of the balcony doors, hinge at the origin. `side` 1 opens towards +x. */
export function frenchLeaf(kit: Kit, side: 1 | -1) {
  const w = 0.73;
  const h = 2.045;
  kit.room(0).arrive(WHEN.windows + 0.3, 0, 0, 0.8).look({ color: FRAME, rough: 0.42, metal: 0.1 });
  const at = (a: number, y: number, d: number): V3 => [a * side, y, d];
  const s = 0.08;
  const [d0, d1] = [-0.022, 0.022];
  kit.box("solid", at(0.002, 0.03, d0), at(s, h, d1), { bevel: 0.005 });
  kit.box("solid", at(w - s, 0.03, d0), at(w - 0.002, h, d1), { bevel: 0.005 });
  kit.box("solid", at(s, 0.03, d0), at(w - s, 0.03 + 0.16, d1), { bevel: 0.005 });
  kit.box("solid", at(s, h - s, d0), at(w - s, h, d1), { bevel: 0.005 });
  pane(kit, at, s - 0.004, w - s + 0.004, 0.186, h - s + 0.004, 0);
  kit.look({ color: "#D9CDB0", rough: 0.25, metal: 0.95 }).bar("solid", at(w - 0.04, 0.98, 0.045), at(w - 0.13, 0.98, 0.045), 0.008).bar("solid", at(w - 0.04, 0.98, -0.045), at(w - 0.13, 0.98, -0.045), 0.008);
}
/** The rail in front of them. */
export function julietRail(kit: Kit, a: number, b: number) {
  const z = MAIN.z1 + 0.16;
  kit.room(0).arrive(WHEN.trim + 0.1, 0, 0, 0.6).look({ color: FRAME, rough: 0.4, metal: 0.4 });
  kit.box("solid", [a - 0.12, FF + 0.98, z - 0.02], [b + 0.12, FF + 1.02, z + 0.02], { bevel: 0.006 });
  kit.box("solid", [a - 0.12, FF + 0.06, z - 0.015], [b + 0.12, FF + 0.09, z + 0.015]);
  for (let x = a - 0.11; x <= b + 0.121; x += (b - a + 0.22) / 17) kit.box("solid", [x - 0.007, FF + 0.08, z - 0.007], [x + 0.007, FF + 0.99, z + 0.007]);
  for (const x of [a - 0.11, b + 0.11]) for (const y of [FF + 0.075, FF + 1]) kit.box("solid", [x - 0.012, y - 0.012, MAIN.z1], [x + 0.012, y + 0.012, z]);
}

