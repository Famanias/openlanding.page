import { describe, expect, it } from "vitest";
import { buildCladding, CLADDING_STYLES } from "./house/cladding";
import { buildGarden } from "./house/garden";
import { Kit, type Box } from "./house/kit";
import { lightAt } from "./house/light";
import { EAVE, FC, FF, GF, OUTER, ROOMS, STAIRS, without } from "./house/plan";
import { COVERS, heightOf, HIGHEST, inset, LOWEST, mixRoof, peak, pitch, points, roofArea, roofState, STYLES, under } from "./house/roof";
import { countTiles, LAY } from "./house/roofing";
import { buildRooms } from "./house/rooms";
import { buildShell } from "./house/shell";
import { viewAt, WALK, walkAt } from "./stage/camera";
import { AT, FINISHED, LENGTH, momentAt, PLAN_CUT } from "./stage/timeline";
import { priceOf } from "./ui/price";

const kit = new Kit();
const counts = buildShell(kit);
const lamps = buildRooms(kit);
buildGarden(kit);

describe("the takeoff", () => {
  it("counts the metal panels of a gable roof once per slope", () => {
    // Two parts with two slopes each, and every panel runs from the eaves to the ridge.
    const slopes = COVERS.reduce((sum, c) => sum + 2 * Math.ceil((c.x1 - c.x0) / LAY.metal.width), 0);
    expect(countTiles(roofState("gable"), "metal")).toBe(slopes);
  });
});

describe("the plan", () => {
  it("cuts holes without losing or doubling any wall", () => {
    const panel = { a: 0, b: 10, y0: 0, y1: 3 };
    const holes = [{ a: 1, b: 3, y0: 1, y1: 2 }, { a: 5, b: 6, y0: -1, y1: 2 }];
    const area = without(panel, holes).reduce((sum, p) => sum + (p.b - p.a) * (p.y1 - p.y0), 0);
    expect(area).toBeCloseTo(30 - 2 - 2);
  });
  it("has stairs that end exactly on the upper floor", () => {
    expect(GF + STAIRS.risers * STAIRS.rise).toBeCloseTo(FF);
  });
  it("keeps every opening inside its wall and in a real room", () => {
    for (const w of OUTER) for (const o of w.openings) {
      expect(o.a).toBeGreaterThan(w.a);
      expect(o.b).toBeLessThan(w.b);
      expect(ROOMS[o.room].y0).toBeLessThanOrEqual(o.y0 + 0.01);
    }
  });
  it("gives every room a lamp inside its walls", () => {
    for (let i = 1; i < ROOMS.length; i++) expect(lamps.some((l) => l.room === i)).toBe(true);
    for (const l of lamps) {
      const r = ROOMS[l.room];
      expect(l.at[0] > r.x0 && l.at[0] < r.x1 && l.at[1] > r.y0 && l.at[1] < r.y1 && l.at[2] > r.z0 && l.at[2] < r.z1).toBe(true);
    }
  });
});

describe("the roof", () => {
  it("never dips below the ceiling, at any height, in any style or on the way between two", () => {
    for (const a of STYLES)
      for (const b of STYLES)
        for (const h of [LOWEST, 2, HIGHEST]) {
          const s = mixRoof(roofState(a, h), roofState(b, h), 0.5);
          for (let x = -5.4; x <= 5.4; x += 0.9) for (let z = -3.8; z <= 3.8; z += 0.4) expect(under(s, COVERS[0], x, z)).toBeGreaterThan(FC);
        }
  });
  it("keeps the wing's ridge below the eaves of the main house", () => {
    for (const a of STYLES) expect(COVERS[1].eave + heightOf(roofState(a, HIGHEST), COVERS[1]) + 0.24).toBeLessThan(EAVE[0]);
  });
  it("leans in only on a hip and has its peak where the style says", () => {
    expect(inset(roofState("gable"), COVERS[0], 2)).toBe(0);
    expect(inset(roofState("hip"), COVERS[0], 2.7)).toBeGreaterThan(4);
    expect(peak(roofState("gable"))).toBe(2);
    expect(peak(roofState("shed"))).toBe(0);
    expect(points(roofState("butterfly"), COVERS[0])[2].y).toBe(0);
  });
  it("gets steeper, larger and dearer when it is pulled up", () => {
    const [low, high] = [roofState("gable", 1), roofState("gable", 4)];
    expect(pitch(high)).toBeGreaterThan(pitch(low));
    expect(roofArea(high)).toBeGreaterThan(roofArea(low));
    expect(priceOf("gable", high, "clay", "brick")).toBeGreaterThan(priceOf("gable", low, "clay", "brick"));
  });
});

describe("the model", () => {
  it("has only whole triangles and finite numbers", () => {
    const all = new Kit();
    buildShell(all);
    buildRooms(all);
    for (const style of CLADDING_STYLES) expect(buildCladding(all, style)).toBeGreaterThan(100);
    for (const [name, b] of all.buckets) {
      const n = b.position.length / 3;
      expect(b.index.length % 3, name).toBe(0);
      expect(b.index.every((i) => i < n), name).toBe(true);
      expect(b.position.every(Number.isFinite) && b.normal.every(Number.isFinite) && b.uv.every(Number.isFinite), name).toBe(true);
    }
  });
  it("counts a plausible house", () => {
    expect(counts.studs).toBeGreaterThan(200);
    expect(counts.windows).toBe(OUTER.flatMap((w) => w.openings).filter((o) => o.kind !== "gap" && o.kind !== "door").length);
  });
});

describe("the story", () => {
  it("builds the whole house and leaves it standing", () => {
    expect(momentAt(0)).toMatchObject({ clock: FINISHED, cut: 99, title: 1, finale: 0 });
    expect(momentAt((AT.plan + AT.clear) / 2).cut).toBeCloseTo(PLAN_CUT);
    expect(momentAt(AT.strings).clock).toBe(0);
    expect(momentAt(LENGTH)).toMatchObject({ clock: FINISHED, cut: 99, finale: 1, inside: 0 });
  });
  it("never lets time run backwards", () => {
    let before = 0;
    for (let u = 0; u <= LENGTH; u += 0.05) {
      const { time } = momentAt(u);
      expect(time).toBeGreaterThanOrEqual(before - 1e-9);
      before = time;
    }
  });
  it("walks through the rooms without touching anything", () => {
    const solid = kit.boxes.filter((b) => b.material !== "contact");
    const near = (b: Box, p: number[], r: number) => b.min.every((v, i) => p[i] > v - r) && b.max.every((v, i) => p[i] < v + r);
    const hits = new Set<string>();
    for (let t = WALK[0].t; t <= WALK[WALK.length - 1].t; t += 0.01) {
      const p = walkAt(t);
      for (const b of solid) if (near(b, p, 0.16)) hits.add(`${t.toFixed(2)} at ${p.slice(0, 3).map((v) => v.toFixed(2))}: ${b.material} ${b.min.map((v) => v.toFixed(2))} to ${b.max.map((v) => v.toFixed(2))}`);
    }
    expect([...hits]).toEqual([]);
  });
  it("visits the main rooms in order", () => {
    const seen: string[] = [];
    for (let t = WALK[0].t; t <= WALK[WALK.length - 1].t; t += 0.01) {
      const [x, y, z] = walkAt(t);
      const room = ROOMS.find((r, i) => i && x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1 && y > r.y0 && y < r.y1 + 0.3);
      if (room && seen[seen.length - 1] !== room.name) seen.push(room.name);
    }
    expect(seen).toEqual(["Hall", "Living room", "Hall", "Dining room", "Kitchen", "Dining room", "Hall", "Landing", "Bedroom"]);
  });
  it("moves the camera without jumps, on a desktop and on a phone", () => {
    for (const aspect of [1.6, 0.46]) {
      let before = viewAt(0, aspect, 0, 0).eye;
      for (let u = 0.01; u <= LENGTH; u += 0.01) {
        const { eye } = viewAt(u, aspect, 0, 0);
        expect(Math.hypot(...eye.map((v, i) => v - before[i])), `at ${u.toFixed(2)}`).toBeLessThan(1.6);
        before = eye;
      }
    }
  });
  it("turns night into day and back", () => {
    expect(lightAt(12).lamps).toBe(0);
    expect(lightAt(23).lamps).toBe(1);
    expect(lightAt(30).height).toBeCloseTo(0);
    expect(lightAt(12).sunPower).toBeGreaterThan(lightAt(19.5).sunPower);
  });
});
