import { describe, expect, it } from "vitest";
import { validateReservation } from "./reserve";

const today = "2026-12-01";
const valid = { name: "Ada Okafor", email: "ada@example.com", date: "2026-12-12", seats: [3, 4] };

describe("validateReservation", () => {
  it("accepts a complete reservation", () => {
    expect(validateReservation(valid, today)).toEqual({ ok: true, errors: {} });
  });

  it("requires a trimmed name of sensible length", () => {
    expect(validateReservation({ ...valid, name: "   " }, today).errors.name).toBeTruthy();
    expect(validateReservation({ ...valid, name: "x".repeat(81) }, today).errors.name).toBeTruthy();
  });

  it("requires a plausible email", () => {
    expect(validateReservation({ ...valid, email: "ada@" }, today).errors.email).toBeTruthy();
    expect(validateReservation({ ...valid, email: "" }, today).errors.email).toBeTruthy();
  });

  it("rejects missing, malformed and past dates but accepts today", () => {
    expect(validateReservation({ ...valid, date: "" }, today).errors.date).toBeTruthy();
    expect(validateReservation({ ...valid, date: "12/12/2026" }, today).errors.date).toBeTruthy();
    expect(validateReservation({ ...valid, date: "2026-11-30" }, today).errors.date).toBeTruthy();
    expect(validateReservation({ ...valid, date: today }, today).ok).toBe(true);
  });

  it("requires one to four seats", () => {
    expect(validateReservation({ ...valid, seats: [] }, today).errors.seats).toBeTruthy();
    expect(validateReservation({ ...valid, seats: [1, 2, 3, 4, 5] }, today).errors.seats).toBeTruthy();
  });
});
