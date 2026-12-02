import { describe, expect, it } from "vitest";
import { COURSES, courseIndexAt, heatAt, heatNorm, phaseOf, MAX_HEAT, MIN_HEAT } from "./heat";

describe("heat", () => {
  it("has seven courses with strictly falling temperatures from max to min", () => {
    expect(COURSES).toHaveLength(7);
    expect(COURSES[0].temp).toBe(MAX_HEAT);
    expect(COURSES[COURSES.length - 1].temp).toBe(MIN_HEAT);
    for (let i = 1; i < COURSES.length; i++) expect(COURSES[i].temp).toBeLessThan(COURSES[i - 1].temp);
    expect(new Set(COURSES.map((c) => c.imageKey)).size).toBe(7);
    for (const c of COURSES) {
      expect(c.imageKey).toMatch(/^course-/);
      expect(c.imageAlt.length).toBeGreaterThan(20);
    }
  });

  it("interpolates heat between course stops and clamps out-of-range progress", () => {
    expect(heatAt(0)).toBe(MAX_HEAT);
    expect(heatAt(1)).toBe(MIN_HEAT);
    expect(heatAt(-2)).toBe(MAX_HEAT);
    expect(heatAt(5)).toBe(MIN_HEAT);
    const mid = (COURSES[0].temp + COURSES[1].temp) / 2;
    expect(heatAt(0.5 / (COURSES.length - 1))).toBe(Math.round(mid));
  });

  it("maps progress to an equal slice per course", () => {
    expect(courseIndexAt(0)).toBe(0);
    expect(courseIndexAt(0.999)).toBe(6);
    expect(courseIndexAt(1)).toBe(6);
    expect(courseIndexAt(1 / 7 + 0.001)).toBe(1);
    expect(courseIndexAt(Number.NaN)).toBe(0);
  });

  it("names the phase of the fire from the temperature", () => {
    expect(phaseOf(900)).toBe("flame");
    expect(phaseOf(700)).toBe("flame");
    expect(phaseOf(699)).toBe("coals");
    expect(phaseOf(400)).toBe("coals");
    expect(phaseOf(399)).toBe("embers");
    expect(phaseOf(150)).toBe("embers");
    expect(phaseOf(149)).toBe("ash");
  });

  it("normalises temperature to 0..1", () => {
    expect(heatNorm(MAX_HEAT)).toBe(1);
    expect(heatNorm(MIN_HEAT)).toBe(0);
    expect(heatNorm(2000)).toBe(1);
    expect(heatNorm(0)).toBe(0);
  });
});
