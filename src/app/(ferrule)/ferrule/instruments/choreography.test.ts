import { describe, expect, it } from "vitest";
import { chapterAnchorProgress, stageAt, trackProgress } from "./choreography";

describe("ferrule stage choreography", () => {
  it("normalizes track scroll progress safely across edge bounds", () => {
    expect(trackProgress(0, 0, 4000, 1000)).toBe(0);
    expect(trackProgress(1500, 0, 4000, 1000)).toBeCloseTo(0.5, 4);
    expect(trackProgress(9999, 0, 4000, 1000)).toBe(1);
    expect(trackProgress(-100, 0, 4000, 1000)).toBe(0);
    expect(trackProgress(100, 0, 900, 900)).toBe(0);
  });

  it("opens chapter 0 with readable copy and slides the cap right as scroll advances", () => {
    const start = stageAt(0);
    expect(start.chapterIndex).toBe(0);
    expect(start.beat).toBe("sealed");
    expect(start.chapters[0].opacity).toBe(1);
    expect(start.chapters[0].copyOpacity).toBe(1);
    expect(start.chapters[0].capSlideX).toBe(0);

    const mid = stageAt(0.16);
    expect(mid.chapterIndex).toBe(0);
    expect(mid.chapters[0].capSlideX).toBeGreaterThan(15);
    expect(mid.chapters[0].inkProgress).toBeGreaterThan(0);
    expect(mid.chapters[0].beat === "inked" || mid.chapters[0].beat === "uncap").toBe(true);
  });

  it("transitions across all three instruments and lands chapter anchors inside settled copy", () => {
    for (let i = 0; i < 3; i += 1) {
      const s = stageAt(chapterAnchorProgress(i));
      expect(s.chapterIndex).toBe(i);
      expect(s.chapters[i].opacity).toBe(1);
      expect(s.chapters[i].copyOpacity).toBe(1);
      expect(s.chapters[i].inkProgress).toBeGreaterThan(0.9);
      expect(s.beat).toBe("settled");
    }
  });
});
