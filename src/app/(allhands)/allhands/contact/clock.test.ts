import { expect, it } from "vitest";
import { timeIn } from "./clock";

it("shows local time there, winter and summer", () => {
  expect(timeIn("Europe/Lisbon", new Date("2026-12-24T08:05:00Z"))).toBe("08:05");
  expect(timeIn("Europe/Lisbon", new Date("2026-07-01T17:30:00Z"))).toBe("18:30");
});
