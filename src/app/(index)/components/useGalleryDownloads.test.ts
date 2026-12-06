import { describe, expect, it } from "vitest";
import { sanitizeDownloadCounts } from "./useGalleryDownloads";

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
