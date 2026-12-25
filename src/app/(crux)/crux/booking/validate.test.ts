import { describe, expect, it } from "vitest";
import { validateBooking } from "./validate";

describe("CRUX booking validation", () => {
  it("rejects empty and invalid emails", () => {
    expect(validateBooking({ slot: "evening", email: "" })).toEqual({
      ok: false,
      error: "Enter an email for your wall pass.",
    });
    expect(validateBooking({ slot: "morning", email: "bad-address" })).toEqual({
      ok: false,
      error: "Enter a valid email address.",
    });
  });

  it("generates deterministic demo pass codes for valid emails", () => {
    const a = validateBooking({ slot: "evening", email: "climber@crux.example" });
    const b = validateBooking({ slot: "evening", email: "climber@crux.example" });
    expect(a.ok).toBe(true);
    expect(a.passCode).toMatch(/^CX-PM-\d{4}$/);
    expect(a.passCode).toBe(b.passCode);
  });
});
