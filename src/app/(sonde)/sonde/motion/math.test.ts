import { describe, expect, it } from "vitest";
import {
  clamp,
  easeInOutCubic,
  easeOutExpo,
  lerp,
  range,
  sectionProgress,
  staggerDelay,
  tiltAngles,
} from "./math";

describe("sonde motion math", () => {
  it("clamps values into [min, max]", () => {
    expect(clamp(-2, 0, 1)).toBe(0);
    expect(clamp(0.42, 0, 1)).toBe(0.42);
    expect(clamp(5, 0, 1)).toBe(1);
  });

  it("interpolates linearly with lerp", () => {
    expect(lerp(10, 20, 0)).toBe(10);
    expect(lerp(10, 20, 0.5)).toBe(15);
    expect(lerp(10, 20, 1)).toBe(20);
  });

  it("remaps sub-ranges and clamps cleanly", () => {
    expect(range(0.1, 0.2, 0.8)).toBe(0);
    expect(range(0.5, 0.2, 0.8)).toBeCloseTo(0.5, 5);
    expect(range(0.95, 0.2, 0.8)).toBe(1);
    expect(range(0.5, 0.5, 0.5)).toBe(0);
  });

  it("evaluates expo-out and cubic in-out easing endpoints", () => {
    expect(easeOutExpo(0)).toBe(0);
    expect(easeOutExpo(1)).toBe(1);
    expect(easeOutExpo(0.5)).toBeGreaterThan(0.9);
    expect(easeInOutCubic(0)).toBe(0);
    expect(easeInOutCubic(0.5)).toBe(0.5);
    expect(easeInOutCubic(1)).toBe(1);
  });

  it("computes scroll progress across a section from real offsets", () => {
    expect(sectionProgress(0, 1000, 800, 900)).toBe(0);
    expect(sectionProgress(100, 1000, 800, 900)).toBe(0);
    expect(sectionProgress(950, 1000, 800, 900)).toBeCloseTo(0.5, 5);
    expect(sectionProgress(1800, 1000, 800, 900)).toBe(1);
    expect(sectionProgress(2500, 1000, 800, 900)).toBe(1);
  });

  it("caps stagger delays so long grids never stall", () => {
    expect(staggerDelay(0, 65)).toBe(0);
    expect(staggerDelay(3, 65)).toBe(195);
    expect(staggerDelay(20, 65, 520)).toBe(520);
  });

  it("maps normalized pointer position to bounded tilt angles", () => {
    expect(tiltAngles(0.5, 0.5, 5)).toEqual({ rx: 0, ry: 0 });
    expect(tiltAngles(1, 0, 5)).toEqual({ rx: 5, ry: 5 });
    expect(tiltAngles(0, 1, 5)).toEqual({ rx: -5, ry: -5 });
    expect(tiltAngles(2, -1, 5)).toEqual({ rx: 5, ry: 5 });
  });
});
