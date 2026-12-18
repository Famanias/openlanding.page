import { describe, expect, it } from "vitest";
import { assetSrc } from "../assets";
import {
  TOURNAMENTS,
  ADD_ONS,
  INITIAL_BRACKET_TEAMS,
  COURT_SCHEDULE,
} from "./tournaments";
import {
  HERO_TICKER_ITEMS,
  CURRENT_SPONSORS,
  SPONSOR_TIERS,
  PAST_CHAMPIONS,
  MEDIA_ITEMS,
  ARCHIVE_RECORDS,
  ABOUT_STATS,
  COMMUNITY_PILLARS,
  LEADERSHIP_TEAM,
  VENDOR_TIERS,
  CONTACT_INFO,
} from "./content";

describe("Midcourt Circuit data integrity", () => {
  it("has unique tournament IDs, valid ISO deadlines, and positive entry fees", () => {
    const ids = new Set(TOURNAMENTS.map((t) => t.id));
    expect(ids.size).toBe(TOURNAMENTS.length);

    for (const t of TOURNAMENTS) {
      expect(t.entryFee).toBeGreaterThan(0);
      expect(t.guaranteedGames).toBeGreaterThanOrEqual(3);
      expect(/^\d{4}-\d{2}-\d{2}$/.test(t.deadline)).toBe(true);
      expect(t.spotsFilled).toBeLessThanOrEqual(t.spotsTotal);
    }
  });

  it("has 4 quarterfinal matchups (8 teams) per bracket division", () => {
    for (const [division, matchups] of Object.entries(INITIAL_BRACKET_TEAMS)) {
      expect(matchups.length, `division ${division}`).toBe(4);
      const teamIds = new Set(matchups.flat().map((t) => t.id));
      expect(teamIds.size).toBe(8);
    }
  });

  it("has zero hex-like # strings in copy", () => {
    const hexPattern = /#[0-9a-fA-F]{3,8}\b/;
    const allStrings = [
      ...TOURNAMENTS.flatMap((t) => [t.name, t.venue, t.venueAddress, ...t.highlights]),
      ...COURT_SCHEDULE.flatMap((g) => [g.id, g.stage, g.homeTeam, g.awayTeam, g.statusLabel]),
      ...CURRENT_SPONSORS.map((s) => s.name),
      ...SPONSOR_TIERS.flatMap((s) => [s.name, ...s.perks]),
      ...MEDIA_ITEMS.flatMap((m) => [m.title, m.caption]),
      ...ARCHIVE_RECORDS.flatMap((a) => [a.title, a.summary]),
      ...LEADERSHIP_TEAM.flatMap((l) => [l.name, l.bio]),
      ...VENDOR_TIERS.flatMap((v) => [v.name, ...v.perks]),
    ];

    for (const str of allStrings) {
      expect(hexPattern.test(str), `Found hex-like token in "${str}"`).toBe(false);
    }
  });

  it("contains zero real-client or Houston geography leaks", () => {
    const leakPattern =
      /(htown|h-town|houston|texas|bayou|space city|gulf coast|lone star|mi3|nrg|westpark|aldine|woodlands|campbell center|legends sports|third ward|alief|katy|pearland|spring branch|sugar land|cypress|humble|bellaire|clear lake|memorial|pasadena|galleria|astrodome|eado|westchase|gulfgate|baytown|713|281|832|770\d{2}|\buil\b|htj-)/i;

    const serialized = JSON.stringify({
      TOURNAMENTS,
      ADD_ONS,
      INITIAL_BRACKET_TEAMS,
      COURT_SCHEDULE,
      HERO_TICKER_ITEMS,
      CURRENT_SPONSORS,
      SPONSOR_TIERS,
      PAST_CHAMPIONS,
      MEDIA_ITEMS,
      ARCHIVE_RECORDS,
      ABOUT_STATS,
      COMMUNITY_PILLARS,
      LEADERSHIP_TEAM,
      VENDOR_TIERS,
      CONTACT_INFO,
    });

    expect(leakPattern.test(serialized)).toBe(false);
  });

  it("formats responsive image URLs matching scripts/process-images.ts", () => {
    expect(assetSrc("hero-arena", 800, "avif")).toBe("/templates/midcourt/hero-arena-800.avif");
    expect(assetSrc("hero-arena", 1600, "webp")).toBe("/templates/midcourt/hero-arena-1600.webp");
  });
});
