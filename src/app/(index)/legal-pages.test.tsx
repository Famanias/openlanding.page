import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import sitemap from "../sitemap";
import CommunityPrivacyPage from "./community-privacy/page";
import PrivacyPage, { metadata as privacyMetadata } from "./privacy/page";
import TermsPage, { metadata as termsMetadata } from "./terms/page";

describe("site-wide legal pages", () => {
  it("PrivacyPage exports canonical metadata and renders full OAuth, storage, cookie, and ROAS disclosures", () => {
    expect(privacyMetadata.alternates?.canonical).toBe("/privacy");
    expect(privacyMetadata.title).toContain("Privacy policy");

    const html = renderToStaticMarkup(<PrivacyPage />);
    expect(html).toContain("<h1");
    expect(html).toContain("Privacy policy");
    for (const token of [
      "Google",
      "GitHub",
      "download_events",
      "template_slug",
      "utm_source",
      "meta_campaign_id",
      "fbclid",
      "landing_path",
      "ai_source",
      "first_",
      "last_",
      "whop-roas-tracker",
      "ROAS_INGEST_URL",
      "olp_session",
      "olp_utm",
      "Neon Serverless Postgres",
      "Cloudflare R2",
      "Upstash Redis",
      "famianas.dev@gmail.com",
      'href="/community-privacy"',
      'href="/terms"',
    ]) {
      expect(html, `missing ${token}`).toContain(token);
    }
  });

  it("TermsPage exports canonical metadata and renders license, rate limit, suspension, and cross-links", () => {
    expect(termsMetadata.alternates?.canonical).toBe("/terms");
    expect(termsMetadata.title).toContain("Terms of use");

    const html = renderToStaticMarkup(<TermsPage />);
    expect(html).toContain("<h1");
    expect(html).toContain("Terms of use");
    for (const token of [
      "Google",
      "GitHub",
      "MIT License",
      "/api/downloads/[slug]",
      "30 requests per minute",
      "suspension",
      "famianas.dev@gmail.com",
      'href="/privacy"',
      'href="/community-terms"',
      'href="/community-privacy"',
    ]) {
      expect(html, `missing ${token}`).toContain(token);
    }
  });

  it("TermsPage Section 3 prohibits sharing session cookies or temporary download links without presigned R2 wording", () => {
    const html = renderToStaticMarkup(<TermsPage />);
    expect(html).toContain(
      "You must not bypass authentication gates, share authenticated session cookies or temporary download links, bulk-scrape download endpoints, or interfere with service availability.",
    );
    expect(html).not.toContain("presigned Cloudflare R2 URLs");
  });

  it("CommunityPrivacyPage Section 4 aligns with site-wide /privacy disclosures", () => {
    const html = renderToStaticMarkup(<CommunityPrivacyPage />);
    for (const token of [
      'href="/privacy"',
      "Neon Serverless Postgres",
      "Cloudflare R2",
      "Upstash Redis",
      "olp_session",
      "olp_utm",
      "whop-roas-tracker",
    ]) {
      expect(html, `missing ${token}`).toContain(token);
    }
  });

  it("sitemap includes /privacy and /terms with priority 0.2 and no duplicates", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);

    for (const path of ["/privacy", "/terms", "/community-privacy", "/community-terms"]) {
      const entry = entries.find((e) => e.url === `https://www.openlanding.page${path}`);
      expect(entry, path).toMatchObject({ priority: 0.2, changeFrequency: "yearly" });
    }
  });
});
