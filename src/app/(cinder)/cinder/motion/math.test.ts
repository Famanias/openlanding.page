import { describe, expect, it } from "vitest";
import { clamp, easeOutExpo, lerp, pageProgress, sectionTravel, staggerDelay, tiltAngles } from "./math";

describe("motion math", () => {
  it("clamps, lerps, and eases", () => {
    expect(clamp(5, 0, 1)).toBe(1);
    expect(clamp(-1, 0, 1)).toBe(0);
    expect(lerp(0, 10, 0.25)).toBe(2.5);
    expect(easeOutExpo(0)).toBe(0);
    expect(easeOutExpo(1)).toBe(1);
    expect(easeOutExpo(0.5)).toBeGreaterThan(0.9);
  });

  it("measures travel through a tall sticky section from its real offsets", () => {
    // section 3000 tall at top 1000, viewport 1000 -> travel spans 2000px of scroll
    expect(sectionTravel(1000, 1000, 3000, 1000)).toBe(0);
    expect(sectionTravel(2000, 1000, 3000, 1000)).toBe(0.5);
    expect(sectionTravel(3000, 1000, 3000, 1000)).toBe(1);
    expect(sectionTravel(0, 1000, 3000, 1000)).toBe(0);
    expect(sectionTravel(9999, 1000, 3000, 1000)).toBe(1);
    expect(sectionTravel(500, 0, 800, 1000)).toBe(1);
  });

  it("computes overall page progress and handles non-scrolling pages", () => {
    expect(pageProgress(0, 2000, 1000)).toBe(0);
    expect(pageProgress(500, 2000, 1000)).toBe(0.5);
    expect(pageProgress(1200, 2000, 1000)).toBe(1);
    expect(pageProgress(0, 800, 1000)).toBe(0);
  });

  it("caps stagger delays", () => {
    expect(staggerDelay(0)).toBe(0);
    expect(staggerDelay(3, 70, 600)).toBe(210);
    expect(staggerDelay(20, 70, 600)).toBe(600);
  });

  it("tilts toward the pointer", () => {
    expect(tiltAngles(0.5, 0.5)).toEqual({ rx: 0, ry: 0 });
    expect(tiltAngles(1, 0, 5)).toEqual({ rx: 5, ry: 5 });
    expect(tiltAngles(0, 1, 5)).toEqual({ rx: -5, ry: -5 });
  });
});
