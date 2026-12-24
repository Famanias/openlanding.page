/**
 * Building an MCP answer on request can take more than twice the CPU time a Free Worker gets, so the export writes
 * the answer to every call about one template ahead of time. This names the file for a call, on both sides.
 */
export interface PrebuiltCall { id: unknown; file: string }

const SECTION_TOOLS = new Set(["get_webflow_section", "get_wordpress_section", "get_shopify_section"]);
const TEMPLATE_TOOLS = new Set([
  "get_template_prompt", "get_webflow_manifest", "get_webflow_prompt", "get_wordpress_manifest", "get_elementor_template",
  "get_shopify_manifest", "get_shopify_prompt",
]);
const NAME = /^[A-Za-z0-9_-]{1,100}$/;

/** `null` means: let the normal handler answer, which also words every error. */
export function prebuiltCall(message: unknown): PrebuiltCall | null {
  const rpc = message as { jsonrpc?: unknown; id?: unknown; method?: unknown; params?: { name?: unknown; arguments?: unknown } } | null;
  if (rpc?.jsonrpc !== "2.0" || rpc.method !== "tools/call" || typeof rpc.params?.name !== "string") return null;
  const args = (rpc.params.arguments ?? {}) as { slug?: unknown; sectionId?: unknown; builder?: unknown };
  const tool = rpc.params.name;
  const slug = typeof args.slug === "string" ? args.slug.trim().toLowerCase() : "";
  let variant = "";
  if (SECTION_TOOLS.has(tool)) variant = typeof args.sectionId === "string" ? args.sectionId.trim() : "";
  else if (tool === "get_wordpress_prompt") variant = args.builder === undefined ? "block-theme" : String(args.builder);
  else if (!TEMPLATE_TOOLS.has(tool)) return null;
  else variant = "all";
  if (!NAME.test(slug) || !NAME.test(variant)) return null;
  return { id: rpc.id ?? null, file: `_mcp/${tool}/${slug}.${variant}.json` };
}
