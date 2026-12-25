import { expect, it } from "vitest";
import { clamp, easeOutExpo, lerp, pinnedProgress, staggerDelay } from "./math";

it("clamps and interpolates", () => {
  expect(clamp(5, 0, 1)).toBe(1);
  expect(clamp(-5, 0, 1)).toBe(0);
  expect(lerp(10, 20, 0.5)).toBe(15);
});
it("eases from 0 to exactly 1", () => {
  expect(easeOutExpo(0)).toBe(0);
  expect(easeOutExpo(1)).toBe(1);
  expect(easeOutExpo(0.5)).toBeGreaterThan(0.9);
});
it("measures progress through a pinned track", () => {
  // Track of 2000 starting at 1000, 800 viewport: pinned from 1000 to 2200.
  expect(pinnedProgress(900, 1000, 2000, 800)).toBe(0);
  expect(pinnedProgress(1600, 1000, 2000, 800)).toBe(0.5);
  expect(pinnedProgress(2300, 1000, 2000, 800)).toBe(1);
  expect(pinnedProgress(50, 0, 500, 800)).toBe(0);
});
it("caps the total stagger", () => {
  expect(staggerDelay(0)).toBe(0);
  expect(staggerDelay(2, 70, 420)).toBe(140);
  expect(staggerDelay(50, 70, 420)).toBe(420);
});
