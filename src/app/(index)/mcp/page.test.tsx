import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MCP_TOOLS } from "../../../lib/mcp/openlanding-mcp";
import McpPage, { generateMetadata } from "./page";
import { MCP_PAIRING_GUIDES } from "./McpToolPicker";

describe("/mcp page", () => {
  it("generates canonical metadata covering Next.js, Webflow, WordPress, and Elementor", async () => {
    const meta = await generateMetadata();
    expect(meta.alternates?.canonical).toBe("/mcp");
    expect(meta.alternates?.types).toEqual({ "text/markdown": "/mcp.md" });
    expect(meta.title).toContain("OpenLanding MCP");
    expect(meta.description).toContain("WordPress");
    expect(meta.description).toContain("Elementor");
    expect(meta.description).toContain("Shopify");
  });

  it("server-renders setup tabs, platform pairing tabs, direct WordPress/Elementor/Shopify exports, and all 12 MCP tools", async () => {
    const html = renderToStaticMarkup(await McpPage());
    expect(html).toContain('class="site-header"');
    expect(html).toContain('class="site-footer"');
    expect(html).toContain('<h1 class="catalog-title">OpenLanding MCP server</h1>');
    expect(html).toContain("https://www.openlanding.page/api/mcp");
    expect(html).toContain("https://mcp.webflow.com/mcp");
    expect(html).toContain("Claude Code");
    expect(html).toContain("Cursor");
    expect(html).toContain("Codex");
    expect(html).toContain("WordPress (WP-CLI)");
    expect(html).toContain("WordPress (Remote HTTP)");
    expect(html).toContain("WordPress MCP Adapter");
    expect(html).toContain("Elementor");
    expect(html).toContain("get_wordpress_manifest");
    expect(html).toContain('href="/api/wordpress/calder/theme"');
    expect(html).toContain('href="/api/wordpress/calder/elementor?download=1"');
    expect(html).toContain('rel="nofollow"');
    expect(html).toContain('href="/api/wordpress/calder/prompt"');
    expect(html).toContain("Shopify (Admin MCP)");
    expect(html).toContain("shopify-store-tools@latest");
    expect(html).toContain("SHOPIFY_STORE_DOMAIN");
    expect(html).toContain("SHOPIFY_ADMIN_ACCESS_TOKEN");
    expect(html).toContain("get_shopify_manifest");
    expect(html).toContain("get_shopify_section");
    expect(html).toContain("get_shopify_prompt");
    expect(html).toContain('href="/api/shopify/calder/bundle"');
    expect(html).toContain('href="/api/shopify/calder/prompt"');
    expect(html).toContain('href="/mcp.md"');
    expect(html).toContain("claude mcp add --transport http openlanding");
    expect(html).toContain(".cursor/mcp.json");
    expect(html).toContain("codex mcp add openlanding --url");
    expect(html).toContain("mcp-adapter");
    expect(html).toContain("@automattic/mcp-wordpress-remote@latest");
    expect(html).toContain("tools/list");
    expect(html).toContain('<details class="tool-details">');
    expect(html).not.toContain("<details open");
    for (const tool of MCP_TOOLS) {
      expect(html).toContain(tool.name);
    }

    const wpLocal = MCP_PAIRING_GUIDES.find((g) => g.id === "wordpress-local");
    const wpRemote = MCP_PAIRING_GUIDES.find((g) => g.id === "wordpress-remote");
    expect(wpLocal?.snippet).toContain("mcp-adapter");
    expect(wpRemote?.snippet).toContain("@automattic/mcp-wordpress-remote@latest");
    expect(wpRemote?.snippet).toContain("/wp-json/mcp/mcp-adapter-default-server");
  });
});
