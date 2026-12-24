import { describe, expect, it } from "vitest";
import { cover, pinned, sceneAt } from "./director";
import { ANGLES, basePitch, cellPosition, nearestCell, visibleCells } from "./lattice";
import { change, cents, purchaseAt, PURCHASES } from "./purchases";
import { BEATS, storyFrame } from "./story";

describe("the dot grid", () => {
  it("finds the dot under a point, and puts it back where it came from", () => {
    for (const angle of Object.values(ANGLES))
      for (const [i, j] of [[0, 0], [7, -3], [-12, 20]]) {
        const at = cellPosition(i, j, 9.6, angle, 1440, 900);
        expect(nearestCell(at.x + 2, at.y - 2, 9.6, angle, 1440, 900)).toMatchObject({ i, j });
      }
  });

  it("covers the whole screen and little more", () => {
    const pitch = 10;
    const cells = visibleCells(pitch, ANGLES.orange, 800, 600);
    const count = cells.length / 2;
    expect(count).toBeGreaterThan((800 * 600) / pitch ** 2);
    expect(count).toBeLessThan((860 * 660) / pitch ** 2);
  });

  it("keeps dots readable from phones to wide screens", () => {
    expect(basePitch(375)).toBe(6.4);
    expect(basePitch(1440)).toBeCloseTo(9.6);
    expect(basePitch(3840)).toBe(11);
  });
});

describe("the opening story", () => {
  const at = (p: number) => storyFrame(p, 6, 225);

  it("starts and ends on the finished picture", () => {
    expect(at(0)).toMatchObject({ zoom: 1, others: 1, reveal: 1, close: 0, hero: 1, paid: 0 });
    expect(at(1)).toMatchObject({ zoom: 1, others: 1, reveal: 1, close: 0, hero: 0, paid: 1 });
  });

  it("leaves one dot alone in the middle for the sum", () => {
    const f = at(0.3);
    expect(f.close).toBe(1);
    expect(f.others).toBe(0);
    expect(f.radius).toBeCloseTo(225);
    expect(f.sum).toBe(1);
  });

  it("never shows a jump when the zoom resets", () => {
    const before = at(BEATS.back[0] - 1e-6);
    const after = at(BEATS.back[0] + 1e-6);
    expect(before.others).toBe(0);
    expect(after.reveal).toBe(0);
    expect(after.radius).toBeCloseTo(before.radius, 1);
  });

  it("only ever adds dots while it rains", () => {
    let last = 0;
    for (let p = BEATS.rain[0]; p <= BEATS.rain[1]; p += 0.01) {
      expect(at(p).reveal).toBeGreaterThanOrEqual(last);
      last = at(p).reveal;
    }
  });
});

describe("scene changes", () => {
  const tops = [0, 6000, 7600, 9200, 11000];

  it("holds a scene, then hands over as the next one arrives", () => {
    expect(sceneAt(0, tops, 900)).toEqual({ from: 0, to: 0, mix: 0 });
    const half = sceneAt(5520, tops, 900);
    expect(half).toMatchObject({ from: 0, to: 1 });
    expect(half.mix).toBeGreaterThan(0.3);
    expect(half.mix).toBeLessThan(0.7);
    expect(sceneAt(6000, tops, 900)).toEqual({ from: 1, to: 1, mix: 0 });
    expect(sceneAt(99999, tops, 900)).toEqual({ from: 4, to: 4, mix: 0 });
  });

  it("measures a pinned section by the part that scrolls", () => {
    expect(pinned(100, 100, 2900, 900)).toBe(0);
    expect(pinned(1100, 100, 2900, 900)).toBe(0.5);
    expect(pinned(5000, 100, 2900, 900)).toBe(1);
  });

  it("always covers the screen and keeps the chosen corner", () => {
    const r = cover(16 / 9, 1024, 768, 1, 1);
    expect(r.h).toBeCloseTo(768);
    expect(r.x + r.w).toBeCloseTo(1024);
    expect(r.x).toBeLessThan(0);
  });
});

describe("purchases", () => {
  it("rounds up to the change that becomes a dot", () => {
    expect(change(465)).toBe(35);
    expect(change(500)).toBe(0);
    expect(change(465, 500)).toBe(35);
    expect(cents(35)).toBe("35¢");
    expect(cents(135)).toBe("$1.35");
    expect(PURCHASES.every((p) => change(p.price) > 0)).toBe(true);
  });

  it("remembers what each dot was, and uses the whole list", () => {
    expect(purchaseAt(4, -9)).toBe(purchaseAt(4, -9));
    const seen = new Set<string>();
    for (let i = -20; i < 20; i++) for (let j = -20; j < 20; j++) seen.add(purchaseAt(i, j).what);
    expect(seen.size).toBe(PURCHASES.length);
  });
});
