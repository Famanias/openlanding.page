import { describe, expect, it } from "vitest";
import {
  clamp,
  computeTilt,
  lerp,
  progressFromOffsets,
  quarterFromProgress,
  staggerDelay,
} from "./math";

describe("motion math", () => {
  it("clamps and guards NaN", () => {
    expect(clamp(NaN, 0, 1)).toBe(0);
    expect(clamp(2, 0, 1)).toBe(1);
    expect(lerp(10, 20, 0.5)).toBe(15);
  });

  it("handles zero maxScroll and maps Q1-Q4/OT", () => {
    expect(progressFromOffsets(100, 0)).toBe(0);
    expect(progressFromOffsets(500, 1000)).toBe(0.5);
    expect(quarterFromProgress(0.1)).toBe("Q1");
    expect(quarterFromProgress(0.3)).toBe("Q2");
    expect(quarterFromProgress(0.6)).toBe("Q3");
    expect(quarterFromProgress(0.8)).toBe("Q4");
    expect(quarterFromProgress(0.95)).toBe("OT");
  });

  it("computes stagger and tilt safely", () => {
    expect(staggerDelay(2, 70)).toBe(140);
    expect(staggerDelay(20, 70, 420)).toBe(420);
    expect(computeTilt(50, 50, 0, 100)).toEqual({ rx: 0, ry: 0, mx: 50, my: 50 });
    expect(computeTilt(100, 0, 100, 100, 5)).toEqual({ rx: 5, ry: 5, mx: 100, my: 0 });
  });
});
