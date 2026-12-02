import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MCP_TOOLS } from "../../../lib/mcp/openlanding-mcp";
import McpPage, { generateMetadata } from "./page";

describe("/mcp page", () => {
  it("generates canonical metadata", async () => {
    const meta = await generateMetadata();
    expect(meta.alternates?.canonical).toBe("/mcp");
    expect(meta.title).toContain("OpenLanding MCP");
  });

  it("server-renders setup tabs, /api/mcp endpoint, all MCP tools, and shared header/footer", async () => {
    const html = renderToStaticMarkup(await McpPage());
    expect(html).toContain('class="site-header"');
    expect(html).toContain('class="site-footer"');
    expect(html).toContain('<h1 class="catalog-title">OpenLanding MCP server</h1>');
    expect(html).toContain("https://www.openlanding.page/api/mcp");
    expect(html).toContain("https://mcp.webflow.com/mcp");
    expect(html).toContain("Claude Code");
    expect(html).toContain("Cursor");
    expect(html).toContain("Codex");
    expect(html).toContain("WordPress");
    expect(html).toContain("Elementor");
    expect(html).toContain("WordPress MCP Adapter");
    expect(html).toContain("get_wordpress_manifest");
    for (const tool of MCP_TOOLS) {
      expect(html).toContain(tool.name);
    }
  });
});
