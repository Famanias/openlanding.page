import { describe, expect, it } from "vitest";
import {
  mergeLastDownloaded,
  sanitizeDownloadCounts,
  sanitizeLastDownloaded,
} from "./useGalleryDownloads";

describe("sanitizeDownloadCounts", () => {
  const known = new Set(["orrery", "koji"]);

  it("keeps non-negative finite integers for known slugs and drops invalid entries", () => {
    expect(
      sanitizeDownloadCounts(
        {
          orrery: 4.8,
          koji: 0,
          unknown: 12,
          negative: -1,
          nan: Number.NaN,
          text: "5",
        },
        known,
      ),
    ).toEqual({ orrery: 4, koji: 0 });
  });

  it("returns an empty map for non-object payloads", () => {
    expect(sanitizeDownloadCounts(null, known)).toEqual({});
    expect(sanitizeDownloadCounts([], known)).toEqual({});
    expect(sanitizeDownloadCounts("bad", known)).toEqual({});
  });
});

describe("sanitizeLastDownloaded", () => {
  const known = new Set(["orrery", "koji"]);

  it("keeps valid ISO strings normalized to UTC for known slugs and drops invalid entries", () => {
    expect(
      sanitizeLastDownloaded(
        {
          orrery: "2026-12-22T10:15:30Z",
          koji: " 2026-12-22T08:00:00.250+00:00 ",
          unknown: "2026-12-22T12:00:00Z",
          empty: "",
          bad: "not-a-date",
          num: 1700000000000,
        },
        known,
      ),
    ).toEqual({
      orrery: "2026-12-22T10:15:30.000Z",
      koji: "2026-12-22T08:00:00.250Z",
    });
  });

  it("returns an empty map for null, arrays, and primitives", () => {
    expect(sanitizeLastDownloaded(null, known)).toEqual({});
    expect(sanitizeLastDownloaded([], known)).toEqual({});
    expect(sanitizeLastDownloaded("bad", known)).toEqual({});
  });
});

describe("mergeLastDownloaded", () => {
  it("preserves server timestamps, adds optimistic-only slugs, and keeps the later timestamp", () => {
    expect(
      mergeLastDownloaded(
        {
          orrery: "2026-12-22T10:00:00.000Z",
          koji: "2026-12-22T12:00:00.000Z",
        },
        {
          orrery: "2026-12-22T11:00:00.000Z",
          koji: "2026-12-22T09:00:00.000Z",
          keytu: "2026-12-22T13:00:00.000Z",
        },
      ),
    ).toEqual({
      orrery: "2026-12-22T11:00:00.000Z",
      koji: "2026-12-22T12:00:00.000Z",
      keytu: "2026-12-22T13:00:00.000Z",
    });
  });
});
