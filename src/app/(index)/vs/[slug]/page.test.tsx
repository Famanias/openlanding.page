import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { COMMERCIAL_TITLE_MAX } from "../../data/commercial-pages";
import ComparisonPage, {
  ensureStatic,
  generateMetadata,
  generateStaticParams,
  instant,
} from "./page";

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("/vs/[slug] comparison pages", () => {
  it("exports ensureStatic navigation, instant=false, and all 4 comparison slugs", async () => {
    expect(ensureStatic).toBe("navigation");
    expect(instant).toBe(false);
    const staticParams = await generateStaticParams();
    expect(staticParams.map((p) => p.slug)).toEqual([
      "cruip",
      "magic-ui",
      "tailark",
      "shadcnblocks",
    ]);
  });

  it("builds length-safe canonical metadata and renders comparison table, balanced pros, sibling links, and valid Article JSON-LD", async () => {
    const meta = await generateMetadata(params("cruip"));
    expect(meta.alternates?.canonical).toBe("/vs/cruip");
    expect(String(meta.title).length).toBeLessThanOrEqual(COMMERCIAL_TITLE_MAX);

    const html = renderToStaticMarkup(await ComparisonPage(params("cruip")));
    expect(html).toContain('<h1 class="catalog-title">OpenLandingPage vs Cruip</h1>');
    expect(html).toContain("Checked December 2026");
    expect(html).toContain("By Famanias");
    expect(html).toContain("<table");
    expect(html).toContain("When Cruip is the better choice");
    expect(html).toContain("When OpenLandingPage is the better choice");
    expect(html).toContain("Looking for a free MIT alternative to Cruip?");
    expect(html).toContain("More comparisons");
    expect(html).toContain('href="/vs/magic-ui"');
    expect(html).toContain('href="/vs/tailark"');
    expect(html).toContain('href="/vs/shadcnblocks"');
    expect(html).toContain('"@type":"WebPage"');
    expect(html).toContain('"@type":"Article"');
    expect(html).toContain('"@type":"Organization"');
    expect(html).toContain('"@type":"FAQPage"');

    const jsonLdMatch = html.match(
      /<script type="application\/ld\+json">([^<]+)<\/script>/,
    );
    expect(jsonLdMatch).not.toBeNull();
    const parsed = JSON.parse(jsonLdMatch![1]);
    const article = parsed["@graph"].find(
      (node: { "@type": string }) => node["@type"] === "Article",
    );
    expect(article).toMatchObject({
      headline: "OpenLandingPage vs Cruip",
      dateModified: "2026-12-03",
      author: { "@type": "Person", name: "Famanias" },
    });
    expect(article).not.toHaveProperty("breadcrumb");
  });

  it("404s for unknown comparison slugs on generateMetadata and ComparisonPage", async () => {
    await expect(generateMetadata(params("unknown"))).rejects.toThrow(/404/);
    await expect(ComparisonPage(params("unknown"))).rejects.toThrow(/404/);
  });
});
