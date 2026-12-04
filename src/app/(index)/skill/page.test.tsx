import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import SkillPage, { generateMetadata } from "./page";

describe("/skill page", () => {
  it("generates canonical metadata with text/markdown alternate", async () => {
    const meta = await generateMetadata();
    expect(meta.alternates?.canonical).toBe("/skill");
    expect(meta.alternates?.types).toEqual({ "text/markdown": "/skill.md" });
    expect(meta.title).toContain("create-landing-template");
  });

  it("server-renders sparse checkout as step 01, skills CLI caveat, 8 phases, skill files, and markdown link", async () => {
    const html = renderToStaticMarkup(await SkillPage());
    expect(html).toContain('class="site-header"');
    expect(html).toContain('class="site-footer"');
    expect(html).toContain('<h1 class="catalog-title">create-landing-template Agent Skill</h1>');
    expect(html).toContain('href="/skill.md"');
    expect(html).toContain("git clone --depth 1 --filter=blob:none --sparse");
    expect(html).toContain("git sparse-checkout set skills/create-landing-template");
    expect(html).toContain(".claude/skills/");
    expect(html).toContain(".agents/skills/");
    expect(html).toContain("npx skills add Famanias/openlanding.page --skill create-landing-template -y");
    expect(html).toContain("2.88 GiB");
    expect(html.indexOf("git sparse-checkout set")).toBeLessThan(html.indexOf("npx skills add"));
    expect(html).toContain("skills/create-landing-template");
    expect(html).toContain("Brand board (hard gate)");
    expect(html).toContain("quality-bar.md");
    expect(html).toContain("motion-system.md");
    expect(html).toContain("repo-wiring.md");

    const skillDoc = fs.readFileSync("skills/create-landing-template/SKILL.md", "utf8");
    expect(skillDoc).toContain("Standalone / External Project Mode");
    expect(skillDoc).not.toContain("node .claude/skills/create-landing-template/");
    expect(skillDoc).toContain("node <skill-dir>/media/detect-keys.mjs");
    expect(skillDoc).toContain("node <skill-dir>/brand-board/serve.mjs");
  });
});
