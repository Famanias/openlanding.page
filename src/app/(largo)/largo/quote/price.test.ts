import { describe, expect, it } from "vitest";
import { bookingErrors, hoursLabel, INSTRUMENTS, quoteFor, TOP_FLOOR } from "./price";

describe("quoteFor", () => {
  it("uses the door, then the stairs, then the window for heavy instruments", () => {
    expect(quoteFor("grand", 0).route).toBe("door");
    expect(quoteFor("grand", 2).route).toBe("stairs");
    expect(quoteFor("grand", 3).route).toBe("window");
    expect(quoteFor("harp", 7).route).toBe("stairs");
  });
  it("never gets cheaper as the floor goes up", () => {
    for (const { id } of INSTRUMENTS)
      for (let f = 1; f <= TOP_FLOOR; f++) expect(quoteFor(id, f).price).toBeGreaterThan(quoteFor(id, f - 1).price);
  });
  it("clamps floors we don't serve", () => {
    expect(quoteFor("upright", 99)).toEqual(quoteFor("upright", TOP_FLOOR));
    expect(quoteFor("upright", -3)).toEqual(quoteFor("upright", 0));
  });
  it("prints half hours", () => {
    expect(hoursLabel(1)).toBe("1 hour");
    expect(hoursLabel(2.5)).toBe("2½ hours");
  });
});

describe("bookingErrors", () => {
  it("wants a future day and a real address", () => {
    expect(bookingErrors({ email: "", date: "" }, "2026-12-24")).toEqual({ date: "Pick a day.", email: "We need an email to reply to." });
    expect(bookingErrors({ email: "a@b.co", date: "2026-12-24" }, "2026-12-24")).toEqual({ date: "Pick a day after today." });
    expect(bookingErrors({ email: " a@b.co ", date: "2026-12-25" }, "2026-12-24")).toEqual({});
  });
});
