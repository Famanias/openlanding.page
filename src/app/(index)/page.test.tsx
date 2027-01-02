import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { templatePath } from "../../lib/template-routing";
import { TEMPLATES } from "./data/templates";
import IndexPage from "./page";

describe("IndexPage (local zero-backend runner)", () => {
  it("renders all 156 templates with direct templatePath links and zero hosting routes", () => {
    const html = renderToStaticMarkup(IndexPage());

    expect(html).toContain(`${TEMPLATES.length} MIT Templates`);
    expect(html).toContain("https://www.openlanding.page");
    expect(html).toContain("https://github.com/Famanias/openlanding.page");

    for (const template of TEMPLATES) {
      expect(html, template.slug).toContain(`href="${templatePath(template.slug)}"`);
    }

    expect(html).toContain('href="/templates/orrery"');
    expect(html).toContain('href="/templates/velora"');
    expect(html).toContain('href="/loyly-and-alder"');
    expect(html).toContain('href="/mega-city"');

    expect(html).not.toContain("/api/");
    expect(html).not.toContain("/landing-page-templates");
    expect(html).not.toContain("/login");
    expect(html).not.toContain("/downloads/");
    expect(html).not.toContain("/olp-template-bar.js");
  });
});
