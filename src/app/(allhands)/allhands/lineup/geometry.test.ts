import { describe, expect, it } from "vitest";
import { armAngles, armOut, easeOutBack, FIGURE_RATIO, fileIn, headcount, MERGED_AT, PEOPLE, slotFor } from "./geometry";

const figure = (h: number) => ({ h, w: h * FIGURE_RATIO });
const all = Array.from({ length: PEOPLE }, (_, i) => i);

describe("the staff photo", () => {
  it("stands symmetrically and inside the frame on desktop and phones", () => {
    for (const [width, h, portrait] of [[1440, 690, false], [1920, 830, false], [375, 340, true], [768, 480, true]] as const) {
      const f = figure(h);
      const xs = all.map((i) => slotFor(i, width, f, portrait).x);
      expect(xs.reduce((a, b) => a + b, 0)).toBeCloseTo(0);
      for (const x of xs) expect(Math.abs(x) + f.w * 0.46).toBeLessThanOrEqual(width / 2 + 1);
    }
  });
  it("uses two rows on phones", () => {
    const ys = all.map((i) => slotFor(i, 375, figure(340), true).y);
    expect(new Set(ys).size).toBe(2);
  });
});

describe("filing in", () => {
  it("starts with six people and ends with one, never going back up", () => {
    expect(headcount(0)).toBe(6);
    let last = 6;
    for (let p = 0; p <= 1; p += 0.01) {
      const n = headcount(p);
      expect(n).toBeLessThanOrEqual(last);
      last = n;
    }
    expect(last).toBe(1);
  });
  it("has everyone behind the middle man before the swap", () => {
    for (const i of all) expect(fileIn(i, MERGED_AT)).toBe(1);
  });
});

describe("the arms", () => {
  it("stay hidden until there is one man, then all come out", () => {
    for (const n of all) {
      expect(armOut(n, MERGED_AT)).toBe(0);
      expect(armOut(n, 0.85)).toBe(1);
    }
    expect(easeOutBack(0)).toBeCloseTo(0);
    expect(easeOutBack(1)).toBe(1);
  });
  it("fan from top to bottom", () => {
    for (const portrait of [true, false]) {
      const [a, b, c] = armAngles(portrait);
      expect(a).toBeLessThan(b);
      expect(b).toBeLessThan(c);
    }
  });
});
