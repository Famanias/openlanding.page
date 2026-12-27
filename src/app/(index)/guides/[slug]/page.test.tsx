import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { COMMERCIAL_TITLE_MAX } from "../../data/commercial-pages";
import GuidePage, {
  ensureStatic,
  generateMetadata,
  generateStaticParams,
  instant,
} from "./page";

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("/guides/[slug] buyer-word guides", () => {
  it("exports ensureStatic navigation, instant=false, and all 3 guide slugs", async () => {
    expect(ensureStatic).toBe("navigation");
    expect(instant).toBe(false);
    const staticParams = await generateStaticParams();
    expect(staticParams.map((p) => p.slug)).toEqual([
      "claude-code-landing-page-prompts",
      "free-html-to-figma",
      "threejs-gsap-nextjs-landing-pages",
    ]);
  });

  it("renders guide sections, sibling guide links, tool links, visible time, static og:image, and Article JSON-LD", async () => {
    const meta = await generateMetadata(params("claude-code-landing-page-prompts"));
    expect(meta.alternates?.canonical).toBe("/guides/claude-code-landing-page-prompts");
    expect(String(meta.title).length).toBeLessThanOrEqual(COMMERCIAL_TITLE_MAX);
    expect(meta.openGraph?.images).toEqual([
      expect.objectContaining({ url: "https://www.openlanding.page/gallery/meridian.webp" }),
    ]);
    expect(meta.twitter).toMatchObject({
      card: "summary_large_image",
      images: [expect.objectContaining({ url: "https://www.openlanding.page/gallery/meridian.webp" })],
    });

    const html = renderToStaticMarkup(await GuidePage(params("claude-code-landing-page-prompts")));
    expect(html).toContain("Checked December 2026");
    expect(html).toContain('<time dateTime="2026-12-03">December 3, 2026</time>');
    expect(html).toContain("By Famanias");
    expect(html).toContain('href="/mcp"');
    expect(html).toContain('href="/skill"');
    expect(html).toContain('href="/pricing"');
    expect(html).toContain('href="/guides/free-html-to-figma"');
    expect(html).toContain('href="/guides/threejs-gsap-nextjs-landing-pages"');
    expect(html).toContain('"@type":"WebPage"');
    expect(html).toContain('"@type":"Article"');
    expect(html).toContain('"image":"https://www.openlanding.page/gallery/meridian.webp"');
    expect(html).toContain('"@id":"https://www.openlanding.page/#author-famanias"');
    expect(html).toContain('"@type":"Organization"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toContain('<table class="editorial-table">');
    expect(html).toContain('<p class="editorial-table-source">Source: OpenLandingPage live template registry, verified December 2026.</p>');

    const figmaGuideHtml = renderToStaticMarkup(await GuidePage(params("free-html-to-figma")));
    expect(figmaGuideHtml).toContain('href="/figma-plugin"');

    const threeGuideHtml = renderToStaticMarkup(
      await GuidePage(params("threejs-gsap-nextjs-landing-pages")),
    );
    expect(threeGuideHtml).toContain('href="/landing-page-templates/category/threejs"');
    expect(threeGuideHtml).toContain('<table class="editorial-table">');
    expect(threeGuideHtml).toContain('<p class="editorial-table-source">Source: OpenLandingPage live template registry, verified December 2026.</p>');
  });

  it("404s for unknown guide slugs on generateMetadata and GuidePage", async () => {
    await expect(generateMetadata(params("unknown"))).rejects.toThrow(/404/);
    await expect(GuidePage(params("unknown"))).rejects.toThrow(/404/);
  });
});
