import { describe, expect, it } from "vitest";
import { validateConnect } from "./validate";

describe("Breaker connect form validation", () => {
  it("rejects empty and malformed emails with clear messages", () => {
    expect(validateConnect({ host: "github", email: "" })).toEqual({
      ok: false,
      error: "Enter a work email.",
    });
    expect(validateConnect({ host: "gitlab", email: "not-an-email" })).toEqual({
      ok: false,
      error: "That doesn't look like an email address.",
    });
  });

  it("issues deterministic local demo serial tickets for valid inputs", () => {
    const a = validateConnect({ host: "github", email: "oncall@acme.example" });
    const b = validateConnect({ host: "github", email: "oncall@acme.example" });
    expect(a.ok).toBe(true);
    expect(a.ticketCode).toMatch(/^BK-GH-\d{4}$/);
    expect(a.ticketCode).toBe(b.ticketCode);
  });
});
