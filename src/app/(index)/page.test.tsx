import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { preload } from "react-dom";
import IndexPage from "./page";
import { TEMPLATES } from "./data/templates";
import { sortTemplates } from "./data/filters";
import { toGalleryTemplate } from "./data/categories";

vi.mock("react-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-dom")>();
  return { ...actual, preload: vi.fn(actual.preload) };
});

describe("IndexPage", () => {
  it("renders full landing page assembly with Header, Hero, Gallery, Category hubs, Contribute, and Footer", async () => {
    vi.mocked(preload).mockClear();
    const element = await IndexPage();
    const html = renderToStaticMarkup(element);
    const firstTemplate = sortTemplates(TEMPLATES.map(toGalleryTemplate), "date", "desc")[0];
    expect(preload).toHaveBeenCalledWith(`/gallery/${firstTemplate.slug}.webp`, {
      as: "image",
      fetchPriority: "high",
    });
    expect(html).toContain(`<link rel="preload" as="image" href="/gallery/${firstTemplate.slug}.webp"`);
    expect(html).toMatch(new RegExp(`<link rel="preload" as="image" href="/gallery/${firstTemplate.slug}\\.webp"[^>]*fetchpriority="high"`, "i"));

    expect(html).toContain("openlandingpage");
    expect(html).toContain("Landing Pages, from Header to Footer.");
    expect(html).toContain('id="gallery"');
    expect(html).toContain('<h2 class="sr-only">Landing page template gallery</h2>');
    expect(html).toContain('id="contact"');
    expect(html).toContain("Your site, templated.");
    expect(html).toContain("Alder &amp; Crumb");
    expect(html).toContain(`Show all ${TEMPLATES.length} templates`);
    expect(html).not.toContain("MORROW");
    expect(html).toContain("GitHub");
    expect(html).toContain("OpenLandingPage. MIT Licensed.");
  });

  it("server-renders category hub links, guides, comparisons, FAQ, and slim structured data", async () => {
    const html = renderToStaticMarkup(await IndexPage());
    expect(html).toContain('href="/landing-page-templates"');
    for (const cat of [
      "saas",
      "portfolio",
      "threejs",
      "gsap",
      "3d",
      "ai",
      "marketing",
      "commerce",
      "editorial",
      "hospitality",
      "minimalistic",
      "motion",
      "brutalist",
    ]) {
      expect(html).toContain(`href="/landing-page-templates/category/${cat}"`);
    }
    for (const guide of [
      "claude-code-landing-page-prompts",
      "threejs-gsap-nextjs-landing-pages",
      "free-html-to-figma",
    ]) {
      expect(html).toContain(`href="/guides/${guide}"`);
    }
    for (const vs of ["cruip", "magic-ui", "shadcnblocks", "tailark"]) {
      expect(html).toContain(`href="/vs/${vs}"`);
    }
    expect(html).toContain('id="faq"');
    expect(html).toContain("What is Open Landing Page?");
    expect(html).toContain('type="application/ld+json"');
    for (const type of ["Organization", "WebSite", "CollectionPage", "ItemList", "FAQPage"]) {
      expect(html).toContain(`"${type}"`);
    }
    expect(html).not.toContain('"SoftwareSourceCode"');
  });
});
