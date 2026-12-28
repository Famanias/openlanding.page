import { describe, it, expect } from "vitest";
import { GET, POST, OPTIONS } from "./route";

describe("/api/mcp route", () => {
  it("returns server metadata and CORS headers on GET and OPTIONS", async () => {
    const optRes = await OPTIONS();
    expect(optRes.status).toBe(204);
    expect(optRes.headers.get("access-control-allow-origin")).toBe("*");

    const getRes = await GET();
    expect(getRes.status).toBe(200);
    const info = await getRes.json();
    expect(info.name).toBe("openlanding-mcp");
    expect(info.tools).toEqual(
      expect.arrayContaining([
        "list_templates",
        "get_template_prompt",
        "get_webflow_manifest",
        "get_webflow_section",
        "get_webflow_prompt",
        "get_wordpress_manifest",
        "get_wordpress_section",
        "get_wordpress_prompt",
        "get_elementor_template",
        "get_shopify_manifest",
        "get_shopify_section",
        "get_shopify_prompt",
      ])
    );
  });

  it("handles initialize and tools/list JSON-RPC requests", async () => {
    const initRes = await POST(
      new Request("http://localhost/api/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
      })
    );
    expect(initRes.status).toBe(200);
    const initJson = await initRes.json();
    expect(initJson.result.serverInfo.name).toBe("openlanding-mcp");

    const listRes = await POST(
      new Request("http://localhost/api/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }),
      })
    );
    const listJson = await listRes.json();
    expect(listJson.result.tools).toHaveLength(12);
  });

  it("returns HTTP 202 with empty body for JSON-RPC notifications without an id", async () => {
    const res = await POST(
      new Request("http://localhost/api/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
      })
    );
    expect(res.status).toBe(202);
    expect(await res.text()).toBe("");
  });

  it("executes list_templates, get_webflow_manifest, get_webflow_section, and get_webflow_prompt", async () => {
    const callTool = async (name: string, args: Record<string, unknown>) => {
      const res = await POST(
        new Request("http://localhost/api/mcp", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ jsonrpc: "2.0", id: 10, method: "tools/call", params: { name, arguments: args } }),
        })
      );
      return res.json();
    };

    const listOut = await callTool("list_templates", { query: "snoot", limit: 5 });
    expect(listOut.result.isError).toBeFalsy();
    expect(JSON.parse(listOut.result.content[0].text)).toEqual(
      expect.arrayContaining([expect.objectContaining({ slug: "snoot" })])
    );

    const hospitalityOut = await callTool("list_templates", { category: "hospitality", limit: 50 });
    expect(hospitalityOut.result.isError).toBeFalsy();
    const hospitalitySlugs = (JSON.parse(hospitalityOut.result.content[0].text) as Array<{ slug: string }>).map((t) => t.slug);
    expect(hospitalitySlugs).toEqual(
      expect.arrayContaining([
        "laalamosa",
        "solway",
        "stillwater",
        "koji",
        "aldercrumb",
        "lylyalder",
        "khora",
        "larkmoor",
        "aubade",
        "nightline",
        "cinder",
        "elsewhere",
      ]),
    );
    expect(hospitalitySlugs).toHaveLength(12);

    const manifestOut = await callTool("get_webflow_manifest", { slug: "snoot" });
    const manifest = JSON.parse(manifestOut.result.content[0].text);
    expect(manifest.slug).toBe("snoot");
    expect(manifest.sections.length).toBeGreaterThan(0);

    const sectionOut = await callTool("get_webflow_section", {
      slug: "snoot",
      sectionId: manifest.sections[0].id,
    });
    expect(sectionOut.result.isError).toBeFalsy();
    expect(JSON.parse(sectionOut.result.content[0].text).section.id).toBe(manifest.sections[0].id);

    const promptOut = await callTool("get_webflow_prompt", { slug: "snoot" });
    expect(promptOut.result.content[0].text).toContain("data_variable_tool");
  });

  it("executes get_template_prompt, get_wordpress_manifest, get_wordpress_section, get_wordpress_prompt, and get_elementor_template", async () => {
    const callTool = async (name: string, args: Record<string, unknown>) => {
      const res = await POST(
        new Request("http://localhost/api/mcp", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ jsonrpc: "2.0", id: 20, method: "tools/call", params: { name, arguments: args } }),
        }),
      );
      return res.json();
    };

    const listOut = await callTool("list_templates", { query: "calder", limit: 5 });
    expect(JSON.parse(listOut.result.content[0].text)).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          slug: "calder",
          codePromptUrl: "https://www.openlanding.page/copy/calder-prompt.md",
          wordpressPromptUrl: "https://www.openlanding.page/api/wordpress/calder/prompt",
          wordpressThemeZipUrl: "https://www.openlanding.page/api/wordpress/calder/theme",
          elementorJsonUrl: "https://www.openlanding.page/api/wordpress/calder/elementor",
          shopifyPromptUrl: "https://www.openlanding.page/api/shopify/calder/prompt",
          shopifyBundleUrl: "https://www.openlanding.page/api/shopify/calder/bundle",
        }),
      ]),
    );

    const codePrompt = await callTool("get_template_prompt", { slug: "calder" });
    expect(codePrompt.result.isError).toBeFalsy();
    expect(codePrompt.result.content[0].text.length).toBeGreaterThan(100);

    const wpManifestOut = await callTool("get_wordpress_manifest", { slug: "calder" });
    const wpManifest = JSON.parse(wpManifestOut.result.content[0].text);
    expect(wpManifest.themeJson.version).toBe(3);
    expect(wpManifest.wordpressPromptUrl).toBe("https://www.openlanding.page/api/wordpress/calder/prompt");

    const wpSectionOut = await callTool("get_wordpress_section", {
      slug: "calder",
      sectionId: wpManifest.sections[0].id,
    });
    expect(wpSectionOut.result.isError).toBeFalsy();
    expect(JSON.parse(wpSectionOut.result.content[0].text).section.patternSlug).toBe("openlanding-calder/section-1");

    const wpPrompt = await callTool("get_wordpress_prompt", { slug: "calder" });
    expect(wpPrompt.result.content[0].text).toContain("theme.json");

    const elPrompt = await callTool("get_wordpress_prompt", { slug: "calder", builder: "elementor" });
    expect(elPrompt.result.content[0].text).toContain("Import Templates");

    const elTemplate = JSON.parse((await callTool("get_elementor_template", { slug: "calder" })).result.content[0].text);
    expect(elTemplate.version).toBe("0.4");
    expect(elTemplate.type).toBe("page");

    const badSlug = await callTool("get_wordpress_manifest", { slug: "../bad" });
    expect(badSlug.result.isError).toBe(true);
    const badSection = await callTool("get_wordpress_section", { slug: "calder", sectionId: "section-999" });
    expect(badSection.result.isError).toBe(true);
    const badBuilder = await callTool("get_wordpress_prompt", { slug: "calder", builder: "divi" });
    expect(badBuilder.result.isError).toBe(true);

    const shopifyManifestOut = await callTool("get_shopify_manifest", { slug: "calder" });
    expect(shopifyManifestOut.result.isError).toBeFalsy();
    const shopifyManifest = JSON.parse(shopifyManifestOut.result.content[0].text);
    expect(shopifyManifest.pageTemplatePath).toBe("templates/page.calder.json");
    expect(shopifyManifest.stylesheetAsset).toBe("ol-calder.css");
    expect(shopifyManifest.pageTemplateSectionIds.length).toBeGreaterThan(0);

    const shopifySectionOut = await callTool("get_shopify_section", {
      slug: "calder",
      sectionId: shopifyManifest.sections[0].id,
    });
    expect(shopifySectionOut.result.isError).toBeFalsy();
    const shopifySection = JSON.parse(shopifySectionOut.result.content[0].text);
    expect(shopifySection.section.filePath).toMatch(/^sections\/ol-calder-.*\.liquid$/);
    expect(shopifySection.sectionLiquid).toContain("{% schema %}");
    expect(shopifySection.sectionLiquid).toContain("ol-calder.css");

    const shopifyPrompt = await callTool("get_shopify_prompt", { slug: "calder" });
    expect(shopifyPrompt.result.isError).toBeFalsy();
    expect(shopifyPrompt.result.content[0].text).toContain("shopify-store-tools");
    expect(shopifyPrompt.result.content[0].text).toContain("SHOPIFY_ADMIN_ACCESS_TOKEN");

    const badShopifySlug = await callTool("get_shopify_manifest", { slug: "../bad" });
    expect(badShopifySlug.result.isError).toBe(true);
    const badShopifySection = await callTool("get_shopify_section", {
      slug: "calder",
      sectionId: "section-999",
    });
    expect(badShopifySection.result.isError).toBe(true);

    const synapxeManifestOut = await callTool("get_shopify_manifest", { slug: "synapxe" });
    const synapxeManifest = JSON.parse(synapxeManifestOut.result.content[0].text);
    expect(synapxeManifest.runtime.kind).toBe("react-esm");
    expect(synapxeManifest.runtime.capabilities.three).toBe(true);
    expect(synapxeManifest.runtime.vendorAssets).toContain("ol-vendor-three-186.js");

    const synapxeSectionOut = await callTool("get_shopify_section", {
      slug: "synapxe",
      sectionId: "section-1",
    });
    const synapxeSection = JSON.parse(synapxeSectionOut.result.content[0].text);
    expect(synapxeSection.runtimeAssets).toContain("ol-synapxe.js");
    expect(synapxeSection.runtimeAssets).toContain("ol-vendor-three-186.js");
    expect(synapxeSection.sectionLiquid).toContain("enable_live_runtime");
  });

  it("returns structured JSON-RPC and tool errors for invalid JSON, unknown methods, and unknown slugs", async () => {
    const badJsonRes = await POST(
      new Request("http://localhost/api/mcp", {
        method: "POST",
        body: "{bad-json",
      })
    );
    expect(badJsonRes.status).toBe(400);
    expect((await badJsonRes.json()).error.code).toBe(-32700);

    const badMethodRes = await POST(
      new Request("http://localhost/api/mcp", {
        method: "POST",
        body: JSON.stringify({ jsonrpc: "2.0", id: 3, method: "unknown/method" }),
      })
    );
    expect((await badMethodRes.json()).error.code).toBe(-32601);

    const badSlugRes = await POST(
      new Request("http://localhost/api/mcp", {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 4,
          method: "tools/call",
          params: { name: "get_webflow_manifest", arguments: { slug: "nonexistent-slug" } },
        }),
      })
    );
    const badSlugJson = await badSlugRes.json();
    expect(badSlugJson.result.isError).toBe(true);
    expect(badSlugJson.result.content[0].text).toContain("Unknown template slug");
  });

  it("rejects null payloads, oversized batches, and oversized bodies without crashing", async () => {
    const nullRes = await POST(
      new Request("http://localhost/api/mcp", {
        method: "POST",
        body: "null",
      })
    );
    expect(nullRes.status).toBe(200);
    expect(await nullRes.json()).toEqual({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32600, message: "Invalid Request" },
    });

    const nullBatchRes = await POST(
      new Request("http://localhost/api/mcp", {
        method: "POST",
        body: "[null]",
      })
    );
    expect(nullBatchRes.status).toBe(200);
    expect(await nullBatchRes.json()).toEqual([
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32600, message: "Invalid Request" },
      },
    ]);

    const hugeBatch = Array.from({ length: 21 }, (_, i) => ({
      jsonrpc: "2.0",
      id: i,
      method: "ping",
    }));
    const batchRes = await POST(
      new Request("http://localhost/api/mcp", {
        method: "POST",
        body: JSON.stringify(hugeBatch),
      })
    );
    expect(batchRes.status).toBe(400);
    expect((await batchRes.json()).error.code).toBe(-32600);

    const hugeBodyRes = await POST(
      new Request("http://localhost/api/mcp", {
        method: "POST",
        body: "x".repeat(65 * 1024),
      })
    );
    expect(hugeBodyRes.status).toBe(413);
    expect((await hugeBodyRes.json()).error.code).toBe(-32600);
  });
});
