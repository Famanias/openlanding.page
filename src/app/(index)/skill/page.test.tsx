import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import SkillPage, { generateMetadata } from "./page";

describe("/skill page", () => {
  it("generates canonical metadata", async () => {
    const meta = await generateMetadata();
    expect(meta.alternates?.canonical).toBe("/skill");
    expect(meta.title).toContain("create-landing-template");
  });

  it("server-renders install steps, 8 workflow phases, skill files, and shared header/footer", async () => {
    const html = renderToStaticMarkup(await SkillPage());
    expect(html).toContain('class="site-header"');
    expect(html).toContain('class="site-footer"');
    expect(html).toContain('<h1 class="catalog-title">create-landing-template Agent Skill</h1>');
    expect(html).toContain("skills/create-landing-template");
    expect(html).toContain("Brand board (hard gate)");
    expect(html).toContain("quality-bar.md");
    expect(html).toContain("motion-system.md");
    expect(html).toContain("repo-wiring.md");
  });
});
