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
      code: "MCT-2026-ABCD",
      event,
      teamName: "Foundry Flight",
      coachName: "Jordan Ellis",
      coachEmail: "coach@example.com",
      ageGroup: "17U Boys",
      divisionTier: "Gold Elite",
      summary,
    });
    expect(receipt).toContain("MCT-2026-ABCD");
    expect(receipt).toContain("$810");
    expect(safeDownloadFilename("Foundry Spring Classic!")).toBe("foundry-spring-classic.txt");
  });
});
