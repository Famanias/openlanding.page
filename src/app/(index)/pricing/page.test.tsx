import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { PUBLIC_TEMPLATES } from "../../../lib/seo";
import { GET as getPricingMd } from "../../pricing.md/route";
import PricingPage, { ensureStatic, generateMetadata } from "./page";

describe("/pricing page & /pricing.md", () => {
  it("exports ensureStatic navigation and canonical + markdown alternate metadata", async () => {
    expect(ensureStatic).toBe("navigation");
    const meta = await generateMetadata();
    expect(meta.alternates?.canonical).toBe("/pricing");
    expect(meta.alternates?.types?.["text/markdown"]).toBe("/pricing.md");
    expect(meta.title).toContain("$0");
  });

  it("renders $0 MIT tier, private commission details, competitor table, comparison links, checked date, and JSON-LD", async () => {
    const html = renderToStaticMarkup(await PricingPage());
    expect(html).toContain("$0");
    expect(html).toContain(`${PUBLIC_TEMPLATES.length}`);
    expect(html).toContain("Paid private commission");
    expect(html).toContain("Checked December 2026");
    expect(html).toContain("<table");
    expect(html).toContain('<p class="editorial-table-source">Source: OpenLandingPage live template registry &amp; MIT license terms, verified December 2026.</p>');
    expect(html).toContain('<p class="editorial-table-source">Source: OpenLandingPage catalog &amp; official vendor pricing pages, verified December 2026.</p>');
    expect(html).toContain("Magic UI Pro");
    expect(html).toContain("Tailark");
    expect(html).toContain('href="/pricing.md"');
    expect(html).toContain('href="/vs/cruip"');
    expect(html).toContain('href="/vs/magic-ui"');
    expect(html).toContain('href="/vs/tailark"');
    expect(html).toContain('href="/vs/shadcnblocks"');
    expect(html).toContain('href="/guides/free-html-to-figma"');
    expect(html).toContain('"FAQPage"');
    expect(html).toContain('"BreadcrumbList"');

    const mdRes = getPricingMd();
    expect(mdRes.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
    expect(mdRes.headers.get("x-content-type-options")).toBe("nosniff");
    const mdText = await mdRes.text();
    expect(mdText).toContain("$0");
    expect(mdText).toContain(`${PUBLIC_TEMPLATES.length}`);
  });
});
