import { describe, expect, it } from "vitest";
import { conveyorEase } from "./conveyor";
import { placeWriting, write } from "./letters";
import { captionAt, cover, CUT_TO_ROAD, CUT_TO_TUNNEL, RIDE_LENGTH, rideAt } from "./stage";

const steps = Array.from({ length: 761 }, (_, i) => i / 100);

describe("the ride", () => {
  it("starts dusty and still, and ends clean and still", () => {
    expect(rideAt(0)).toMatchObject({ world: 0, soak: 0, foam: 0, rinse: 0, drops: 0, flash: 0, brushes: false, busy: false });
    expect(rideAt(RIDE_LENGTH)).toMatchObject({ world: 2, soak: 1, foam: 0, rinse: 0, drops: 0, flash: 0, brushes: false, busy: false });
  });

  it("only changes the view while foam or glare hides it", () => {
    expect(rideAt(CUT_TO_TUNNEL - 0.001).foam).toBe(1);
    expect(rideAt(CUT_TO_TUNNEL).foam).toBe(1);
    expect(rideAt(CUT_TO_TUNNEL).wiped).toBe(0);
    expect(rideAt(CUT_TO_ROAD - 0.001).flash).toBeGreaterThan(0.99);
    expect(rideAt(CUT_TO_ROAD).flash).toBeGreaterThan(0.99);
  });

  it("never jumps: every amount moves smoothly from one hundredth of a screen to the next", () => {
    for (let i = 1; i < steps.length; i++) {
      const a = rideAt(steps[i - 1]);
      const b = rideAt(steps[i]);
      for (const key of ["soak", "rinse", "dry", "flash"] as const) expect(Math.abs(a[key] - b[key])).toBeLessThan(0.06);
    }
  });

  it("wipes the foam only once the brushes meet in the middle", () => {
    const first = steps.find((u) => rideAt(u).wiped === 1)!;
    expect(rideAt(first).gap).toBeLessThan(0.2);
    expect(rideAt(first).brushes).toBe(true);
  });

  it("shows one caption at a time, in order", () => {
    const order = steps.map(captionAt).filter((c, i, all) => c && c !== all[i - 1]);
    expect(order).toEqual(["windows", "neutral", "breathe", "squeaky"]);
  });
});

describe("cover", () => {
  it.each([[16 / 9], [2.4], [1.2], [0.46]])("fills a stage of aspect %f without showing an edge", (stage) => {
    for (const zoom of [1, 1.08, 3]) {
      const [sx, sy, ox, oy] = cover(16 / 9, stage, zoom, [0.5, 0.57], [0.5, 0.5]);
      expect(ox).toBeGreaterThanOrEqual(0);
      expect(oy).toBeGreaterThanOrEqual(0);
      expect(ox + sx).toBeLessThanOrEqual(1.0001);
      expect(oy + sy).toBeLessThanOrEqual(1.0001);
      expect(((sx / sy) * (16 / 9)) / stage).toBeCloseTo(1, 5);
    }
  });
});

describe("the finger writing", () => {
  it("is one line on wide screens and two on tall ones, inside the windscreen", () => {
    expect(placeWriting(16 / 9).lines).toEqual(["WASH ME"]);
    expect(placeWriting(0.46).lines).toEqual(["WASH", "ME"]);
    for (const aspect of [0.46, 0.75, 1.3, 16 / 9, 2.4]) {
      const place = placeWriting(aspect);
      const { width, height } = write(place.lines);
      expect(place.left + place.width).toBeLessThan(0.95);
      // clear of the button under it
      expect(place.top + ((place.width * aspect * height) / width) * place.stretch).toBeLessThan(0.63);
    }
    expect(write(["WASH ME"]).strokes).toHaveLength(10);
  });
});

describe("the conveyor", () => {
  it("goes from 0 to 1 without ever rolling back", () => {
    expect(conveyorEase(0)).toBe(0);
    expect(conveyorEase(1)).toBe(1);
    for (let t = 0.01; t <= 1; t += 0.01) expect(conveyorEase(t)).toBeGreaterThan(conveyorEase(t - 0.01));
  });
});
