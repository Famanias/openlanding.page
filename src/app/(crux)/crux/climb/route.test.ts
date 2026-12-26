import { describe, expect, it } from "vitest";
import { buildRoutePath, clamp01, climbAt, HERO_PROBLEM, trackProgress } from "./routeData";

describe("CRUX hero climb maths", () => {
  it("clamps invalid progress values safely", () => {
    expect(clamp01(-0.2)).toBe(0);
    expect(clamp01(2.4)).toBe(1);
    expect(clamp01(Number.NaN)).toBe(0);
  });

  it("begins at START 0.9m and climbs monotonically to TOP 4.5m", () => {
    const start = climbAt(0);
    expect(start.activeIndex).toBe(0);
    expect(start.heightMeters).toBe(0.9);
    expect(start.sent).toBe(false);

    const mid = climbAt(0.5);
    expect(mid.heightMeters).toBeGreaterThan(2.0);
    expect(mid.heightMeters).toBeLessThan(3.5);
    expect(mid.traceLength).toBeGreaterThan(0.4);

    const crux = climbAt(0.58);
    expect(crux.cruxBurst).toBeGreaterThan(0.15);

    const finish = climbAt(1);
    expect(finish.activeIndex).toBe(HERO_PROBLEM.length - 1);
    expect(finish.heightMeters).toBe(4.5);
    expect(finish.sent).toBe(true);
    expect(finish.traceLength).toBe(1);
  });

  it("maps scroll offsets and builds valid SVG route curves", () => {
    expect(trackProgress(0, 0, 4000, 900)).toBe(0);
    expect(trackProgress(1550, 0, 4000, 900)).toBeCloseTo(0.5, 4);
    expect(trackProgress(5000, 0, 4000, 900)).toBe(1);

    const path = buildRoutePath(HERO_PROBLEM);
    expect(path.startsWith("M 24 80")).toBe(true);
    expect(path).toContain("C ");
  });
});
