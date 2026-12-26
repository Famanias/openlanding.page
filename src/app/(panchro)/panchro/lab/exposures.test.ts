import { describe, expect, it } from "vitest";
import { FILM_STOCKS, getExposureAsset, getFilmStock, STOP_ORDER } from "./exposures";

describe("push/pull exposure lab specs", () => {
  it("defines complete stop tables for every film stock", () => {
    for (const stock of FILM_STOCKS) {
      for (const stop of STOP_ORDER) {
        const spec = stock.stops[stop];
        expect(spec.ratedIso).toBeGreaterThan(0);
        expect(spec.devTime).toMatch(/^\d{2}:\d{2}$/);
        expect(spec.surchargeUsd).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it("maps stock and stop combinations to exact processed asset stems", () => {
    expect(getExposureAsset("c41", -1)).toBe("pp-c41-m1");
    expect(getExposureAsset("bw", 0)).toBe("pp-bw-0");
    expect(getExposureAsset("ecn2", 2)).toBe("pp-ecn2-p2");
    expect(getFilmStock("c41").stops[1].ratedIso).toBe(800);
  });
});
