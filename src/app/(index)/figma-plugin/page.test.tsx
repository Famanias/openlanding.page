import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import FigmaPluginPage, { generateMetadata } from "./page";

describe("/figma-plugin page", () => {
  it("generates canonical metadata", async () => {
    const meta = await generateMetadata();
    expect(meta.alternates?.canonical).toBe("/figma-plugin");
    expect(meta.alternates?.types).toEqual({ "text/markdown": "/figma-plugin.md" });
    expect(meta.title).toContain("HTML to Figma Plugin");
  });

  it("server-renders build steps, manifest import instructions, capabilities, and shared header/footer", async () => {
    const html = renderToStaticMarkup(await FigmaPluginPage());
    expect(html).toContain('class="site-header"');
    expect(html).toContain('class="site-footer"');
    expect(html).toContain('<h1 class="catalog-title">HTML to Figma Plugin</h1>');
    expect(html).toContain("node figma-plugin/build.mjs");
    expect(html).toContain("--filter=blob:none --sparse");
    expect(html).toContain("git sparse-checkout set figma-plugin package.json bun.lock");
    expect(html).toContain('href="/figma-plugin.md"');
    expect(html).toContain("figma-plugin/manifest.json");
    expect(html).toContain("Auto Layout");
    expect(html).toContain("1920px");
    expect(html).not.toContain("public/downloads/");
    expect(html).toContain("Google or GitHub");
  });
});
