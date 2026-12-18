import { describe, expect, it } from "vitest";
import { TOURNAMENTS } from "../data/tournaments";
import { calculateRegistrationSummary } from "./pricing";
import {
  buildRegistrationReceiptText,
  buildTournamentFlyerText,
  safeDownloadFilename,
} from "./documents";

describe("documents builder", () => {
  it("formats flyer text, receipt text, and safe filenames", () => {
    const event = TOURNAMENTS[0];
    const flyer = buildTournamentFlyerText(event);
    expect(flyer).toContain(event.name.toUpperCase());
    expect(flyer).toContain(event.venue);

    const summary = calculateRegistrationSummary({
      entryFee: event.entryFee,
      teamCount: 2,
      selectedAddOnIds: ["media-pack"],
    });

    const receipt = buildRegistrationReceiptText({
      code: "HTJ-2026-ABCD",
      event,
      teamName: "Third Ward Flight",
      coachName: "Marcus Bell",
      coachEmail: "coach@example.com",
      ageGroup: "17U Boys",
      divisionTier: "Gold Elite",
      summary,
    });
    expect(receipt).toContain("HTJ-2026-ABCD");
    expect(receipt).toContain("$810");
    expect(safeDownloadFilename("Bayou City Spring Classic!")).toBe("bayou-city-spring-classic.txt");
  });
});
