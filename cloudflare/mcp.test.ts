import { describe, expect, it } from "vitest";
import { prebuiltCall } from "./mcp";

const call = (name: string, args: unknown, extra: object = {}) =>
  prebuiltCall({ jsonrpc: "2.0", id: 7, method: "tools/call", params: { name, arguments: args }, ...extra });

describe("prebuiltCall", () => {
  it("names one file per answer, reading the arguments like the handler does", () => {
    expect(call("get_shopify_manifest", { slug: " Calder " })).toEqual({ id: 7, file: "_mcp/get_shopify_manifest/calder.all.json" });
    expect(call("get_webflow_section", { slug: "calder", sectionId: " section-2 " })?.file).toBe("_mcp/get_webflow_section/calder.section-2.json");
    expect(call("get_wordpress_prompt", { slug: "calder" })?.file).toBe("_mcp/get_wordpress_prompt/calder.block-theme.json");
    expect(call("get_wordpress_prompt", { slug: "calder", builder: "elementor" })?.file).toBe("_mcp/get_wordpress_prompt/calder.elementor.json");
    expect(call("get_shopify_prompt", { slug: "calder" }, { id: undefined })?.id).toBeNull();
  });
  it("leaves everything else, and every mistake, to the normal handler", () => {
    for (const result of [
      call("list_templates", {}), call("get_shopify_manifest", {}), call("get_shopify_manifest", { slug: "../x" }),
      call("get_webflow_section", { slug: "calder" }), call("get_wordpress_prompt", { slug: "calder", builder: "a/b" }),
      call("get_shopify_manifest", { slug: "calder" }, { jsonrpc: "1.0" }), prebuiltCall([]), prebuiltCall(null), prebuiltCall("x"),
    ]) expect(result).toBeNull();
  });
});
