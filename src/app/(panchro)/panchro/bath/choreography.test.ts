import { describe, expect, it } from "vitest";
import { BATH_BEATS, sampleBathProgress, TOTAL_BATH_FRAMES } from "./choreography";

describe("bath choreography", () => {
  it("clamps out-of-range inputs and maps endpoints accurately", () => {
    const start = sampleBathProgress(-0.5);
    expect(start.progress).toBe(0);
    expect(start.frameIndex).toBe(1);
    expect(start.beatIndex).toBe(0);
    expect(start.roomLightness).toBe(0);
    expect(start.isLightHeader).toBe(false);
    expect(start.beatOpacities[0]).toBe(1);
    expect(start.beatOpacities[3]).toBe(0);

    const end = sampleBathProgress(1.8);
    expect(end.progress).toBe(1);
    expect(end.frameIndex).toBe(TOTAL_BATH_FRAMES);
    expect(end.beatIndex).toBe(3);
    expect(end.roomLightness).toBe(1);
    expect(end.isLightHeader).toBe(true);
    expect(end.timerText).toBe("03:15");
    expect(end.beatOpacities[3]).toBe(1);
  });

  it("transitions monotonically from darkroom ruby to 5000K lightbox", () => {
    let prev = 0;
    for (let i = 0; i <= 20; i++) {
      const state = sampleBathProgress(i / 20);
      expect(state.roomLightness).toBeGreaterThanOrEqual(prev);
      prev = state.roomLightness;
    }
    expect(BATH_BEATS).toHaveLength(4);
    expect(sampleBathProgress(0.36).tempC).toBe("38.0 °C");
  });

  it("advances across every frame from 1 to 24 smoothly", () => {
    const seen = new Set<number>();
    for (let i = 0; i <= 100; i++) {
      const s = sampleBathProgress(i / 100);
      expect(s.frameIndex).toBeGreaterThanOrEqual(1);
      expect(s.frameIndex).toBeLessThanOrEqual(TOTAL_BATH_FRAMES);
      seen.add(s.frameIndex);
    }
    expect(seen.size).toBe(TOTAL_BATH_FRAMES);
  });

  it("handles NaN safely", () => {
    const s = sampleBathProgress(Number.NaN);
    expect(s.progress).toBe(0);
    expect(s.frameIndex).toBe(1);
  });
});
