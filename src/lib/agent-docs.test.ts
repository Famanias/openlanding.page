import { describe, expect, it } from "vitest";
import { GET as getAboutMd } from "../app/about.md/route";
import { GET as getFigmaPluginMd } from "../app/figma-plugin.md/route";
import { GET as getMcpMd } from "../app/mcp.md/route";
import { GET as getSkillMd } from "../app/skill.md/route";
import {
  buildAboutMarkdown,
  buildFigmaPluginMarkdown,
  buildMcpMarkdown,
  buildSkillMarkdown,
  markdownResponse,
} from "./agent-docs";
import { MCP_TOOLS } from "./mcp/openlanding-mcp";
import { PUBLIC_TEMPLATES } from "./seo";

describe("agent markdown docs", () => {
  it("markdownResponse sets text/markdown and nosniff headers", async () => {
    const res = markdownResponse("# Hello");
    expect(res.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(await res.text()).toBe("# Hello");
  });

  it("buildMcpMarkdown includes all 12 MCP tools, 5 clients, 4 pairings, and curl check", async () => {
    const md = buildMcpMarkdown();
    expect(md).toContain("https://www.openlanding.page/api/mcp");
    expect(md).toContain("claude mcp add --transport http openlanding");
    expect(md).toContain(".cursor/mcp.json");
    expect(md).toContain("codex mcp add openlanding --url");
    expect(md).toContain("Antigravity / Other");
    expect(md).toContain("https://mcp.webflow.com/mcp");
    expect(md).toContain("mcp-adapter");
    expect(md).toContain("@automattic/mcp-wordpress-remote@latest");
    expect(md).toContain("shopify-store-tools@latest");
    expect(md).toContain("SHOPIFY_STORE_DOMAIN");
    expect(md).toContain("SHOPIFY_ADMIN_ACCESS_TOKEN");
    expect(md).toContain("/api/downloads/<slug>");
    expect(md).toContain("olp_session");
    expect(md).toContain("returns `200 OK` with the HTML file itself");
    expect(md).toContain("Google or GitHub sign-in");
    expect(md).toContain("/api/shopify/<slug>/bundle");
    expect(md).toContain("/api/shopify/<slug>/prompt");
    expect(md).toContain("Public Markdown");
    expect(md).toContain('"method":"tools/list"');
    for (const tool of MCP_TOOLS) {
      expect(md).toContain(tool.name);
    }

    const res = getMcpMd();
    expect(res.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
    expect(await res.text()).toBe(md);
  });

  it("buildSkillMarkdown, buildFigmaPluginMarkdown, and buildAboutMarkdown include canonical facts", async () => {
    const skillMd = buildSkillMarkdown();
    expect(skillMd).toContain("--filter=blob:none --sparse");
    expect(skillMd).toContain("git sparse-checkout set skills/create-landing-template");
    expect(skillMd).toContain(".claude/skills/");
    expect(skillMd).toContain(".agents/skills/");
    expect(skillMd).toContain("2.88 GiB");
    expect(skillMd).toContain("MIT");

    const figmaMd = buildFigmaPluginMarkdown();
    expect(figmaMd).toContain("--filter=blob:none --sparse");
    expect(figmaMd).toContain("git sparse-checkout set figma-plugin package.json bun.lock");
    expect(figmaMd).toContain("Auto Layout");
    expect(figmaMd).toContain("MIT");

    const aboutMd = buildAboutMarkdown();
    expect(aboutMd).toContain(`${PUBLIC_TEMPLATES.length}`);
    expect(aboutMd).toContain("MIT");
    expect(aboutMd).toContain("Shopify OS 2.0");
    expect(aboutMd).toContain("https://www.openlanding.page/mcp.md");
    expect(aboutMd).not.toContain("with no login");
    expect(aboutMd).toContain("free Google or GitHub sign-in");
    expect(aboutMd).toContain("https://www.openlanding.page/privacy");
    expect(aboutMd).toContain("https://www.openlanding.page/terms");

    for (const handler of [getSkillMd, getFigmaPluginMd, getAboutMd]) {
      const res = handler();
      expect(res.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
      expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    }
  });
});
