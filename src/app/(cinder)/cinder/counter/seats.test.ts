import { describe, expect, it } from "vitest";
import { MAX_PARTY, SEAT_COUNT, takenSeats, toggleSeat } from "./seats";

describe("seats", () => {
  it("returns the same taken seats for the same date and valid seat numbers", () => {
    const a = takenSeats("2026-12-12");
    expect(takenSeats("2026-12-12")).toEqual(a);
    expect(a.length).toBeGreaterThanOrEqual(3);
    expect(a.length).toBeLessThanOrEqual(6);
    for (const s of a) {
      expect(s).toBeGreaterThanOrEqual(1);
      expect(s).toBeLessThanOrEqual(SEAT_COUNT);
    }
    expect(new Set(a).size).toBe(a.length);
  });

  it("varies by date", () => {
    const dates = ["2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13"];
    const sets = new Set(dates.map((d) => takenSeats(d).join(",")));
    expect(sets.size).toBeGreaterThan(1);
  });

  it("adds, removes and sorts selected seats", () => {
    expect(toggleSeat([], 5, [])).toEqual([5]);
    expect(toggleSeat([5], 2, [])).toEqual([2, 5]);
    expect(toggleSeat([2, 5], 5, [])).toEqual([2]);
  });

  it("ignores taken seats, out-of-range seats and selections past the party limit", () => {
    expect(toggleSeat([], 3, [3])).toEqual([]);
    expect(toggleSeat([], 0, [])).toEqual([]);
    expect(toggleSeat([], SEAT_COUNT + 1, [])).toEqual([]);
    const full = Array.from({ length: MAX_PARTY }, (_, i) => i + 1);
    expect(toggleSeat(full, 12, [])).toBe(full);
  });
});
