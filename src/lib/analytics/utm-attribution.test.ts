import { describe, expect, it } from "vitest";
import {
  extractAttributionForOAuthStart,
  extractDownloadRequestAttribution,
  extractTouchFromSearchAndPath,
  formatAttributionCookieValue,
  mergeAttributionSnapshots,
  OAUTH_ATTR_MAX_JSON_BYTES,
  parseAttributionCookieValue,
  readAttributionFromCookieHeader,
  serializeAttributionCookieValue,
  UTM_COOKIE_MAX_RAW_BYTES,
  UTM_COOKIE_NAME,
} from "./utm-attribution";

describe("utm-attribution", () => {
  it("extracts utm params, meta_campaign_id (with utm_id fallback), fbclid, landingPath, and aiSource", () => {
    const touch = extractTouchFromSearchAndPath(
      "?utm_source=chatgpt&utm_medium=referral&utm_campaign=launch&utm_id=998877&fbclid=fb_123",
      "/landing-page-templates/calder",
    );
    expect(touch).toEqual({
      utmSource: "chatgpt",
      utmMedium: "referral",
      utmCampaign: "launch",
      utmContent: null,
      utmTerm: null,
      metaCampaignId: "998877",
      fbclid: "fb_123",
      landingPath: "/landing-page-templates/calder",
      aiSource: "chatgpt",
    });

    const rejectedPath = extractTouchFromSearchAndPath("?utm_source=meta", "/api/downloads/calder");
    expect(rejectedPath?.landingPath).toBeNull();
    const protoRel = extractTouchFromSearchAndPath("?utm_source=meta", "//evil.example/foo");
    expect(protoRel?.landingPath).toBeNull();
  });

  it("preserves first-touch and replaces last-touch atomically without mixing or direct overwrite", () => {
    const first = extractTouchFromSearchAndPath(
      "?utm_source=meta&utm_campaign=spring&fbclid=fb_first",
      "/templates/a",
    );
    const second = extractTouchFromSearchAndPath(
      "?utm_source=google&utm_campaign=brand",
      "/templates/b",
    );
    const direct = extractTouchFromSearchAndPath("", "/pricing");

    const snap1 = mergeAttributionSnapshots(null, first);
    const snap2 = mergeAttributionSnapshots(snap1, second);
    const snap3 = mergeAttributionSnapshots(snap2, direct);

    expect(snap3?.first?.utmSource).toBe("meta");
    expect(snap3?.first?.fbclid).toBe("fb_first");
    expect(snap3?.last?.utmSource).toBe("google");
    expect(snap3?.last?.utmCampaign).toBe("brand");
    expect(snap3?.last?.fbclid).toBeNull();
  });

  it("round-trips single-layer encoded cookie preserving % characters and sparse s:1", () => {
    const touch = extractTouchFromSearchAndPath(
      "?utm_source=meta&utm_campaign=50%25_off_sale",
      "/landing-page-templates/calder",
    );
    const snapshot = mergeAttributionSnapshots(null, touch)!;
    const rawJson = serializeAttributionCookieValue(snapshot);
    expect(rawJson).toContain('"s":1');
    const formatted = formatAttributionCookieValue(snapshot)!;
    const header = `${UTM_COOKIE_NAME}=${formatted}`;
    const parsed = readAttributionFromCookieHeader(header);
    expect(parsed?.first?.utmCampaign).toBe("50%_off_sale");
    expect(parsed?.last?.utmCampaign).toBe("50%_off_sale");
  });

  it("rejects oversized or malformed untrusted cookie payloads and strips control chars", () => {
    expect(parseAttributionCookieValue("x".repeat(UTM_COOKIE_MAX_RAW_BYTES + 1))).toBeNull();
    expect(parseAttributionCookieValue("{not json")).toBeNull();
    const cleaned = parseAttributionCookieValue(
      JSON.stringify({ f: { us: "meta\u0000\u0007ads", __proto__: "ignored" }, s: 1 }),
    );
    expect(cleaned?.first?.utmSource).toBe("meta ads");
  });

  it("caps OAuthStatePayload.attr under budget even with adversarial 10KB query params", () => {
    const big = "a".repeat(5000);
    const req = new Request(
      `https://openlanding.page/api/auth/google?utm_source=${big}&utm_medium=${big}&utm_campaign=${big}&utm_content=${big}&utm_term=${big}&fbclid=${big}`,
    );
    const compact = extractAttributionForOAuthStart(req, `/templates/calder?utm_campaign=${big}`);
    if (compact !== null) {
      expect(JSON.stringify(compact).length).toBeLessThanOrEqual(OAUTH_ATTR_MAX_JSON_BYTES);
    }
  });

  it("never uses /api/* path as landingPath on download attribution", () => {
    const req = new Request("https://openlanding.page/api/downloads/calder?ai_source=claude", {
      headers: {
        referer: "https://openlanding.page/landing-page-templates/calder",
      },
    });
    const attr = extractDownloadRequestAttribution(req);
    expect(attr?.last?.aiSource).toBe("claude");
    expect(attr?.last?.landingPath).toBe("/landing-page-templates/calder");
  });
});
