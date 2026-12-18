import { describe, expect, it } from "vitest";
import { TOURNAMENTS, INITIAL_BRACKET_TEAMS, COURT_SCHEDULE } from "./tournaments";
import {
  CURRENT_SPONSORS,
  SPONSOR_TIERS,
  MEDIA_ITEMS,
  ARCHIVE_RECORDS,
  LEADERSHIP_TEAM,
  VENDOR_TIERS,
} from "./content";

describe("H-Town Jam data integrity", () => {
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
});
