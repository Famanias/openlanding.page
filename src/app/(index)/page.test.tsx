import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import IndexPage from "./page";
import { TEMPLATES } from "./data/templates";

describe("IndexPage", () => {
  it("renders full landing page assembly with Header, Hero, Gallery, Category hubs, Contribute, and Footer", async () => {
    const element = await IndexPage();
    const html = renderToStaticMarkup(element);
    expect(html).toContain("openlandingpage");
    expect(html).toContain("Landing Pages, from Header to Footer.");
    expect(html).toContain('id="gallery"');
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
