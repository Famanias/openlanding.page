import { TEMPLATES } from "../src/app/(index)/data/templates";
import { handleJsonRpcPayload } from "../src/lib/mcp/openlanding-mcp";

/**
 * Building an answer about a template on request can take many times the CPU time a Free Worker gets. So the export
 * writes each one to a file, and this picks the file for every call, alone or in a batch.
 */
export interface McpData {
  /** Section ids by template and tool. A template that is not in here does not exist. */
  sections: Record<string, Record<string, string[]>>;
  /** Each template's entry in the list_templates answer, as text inside a JSON string. */
  rows: Record<string, string>;
}
type Prebuilt = { file: string } | { result: string | Uint8Array };
type Part = string | Uint8Array | ReadableStream<Uint8Array>;

/**
 * The handler allows 20. Each call costs about 0.3 ms just to fetch its file, so 20 can pass the 10 ms a Free Worker gets.
 * shortcut: raise this to 20 on a paid Workers plan.
 */
export const MAX_BATCH = 15;
const TEMPLATE_TOOLS = new Set([
  "get_template_prompt", "get_webflow_manifest", "get_webflow_prompt", "get_wordpress_manifest", "get_elementor_template",
  "get_shopify_manifest", "get_shopify_prompt",
]);

/** The last list as bytes, so that repeating the call in a batch costs next to nothing. */
let lastList: { key: string; bytes: Uint8Array } | undefined;

/** Same filters as list_templates in openlanding-mcp.ts. */
function listTemplates(args: { category?: unknown; query?: unknown; limit?: unknown }, rows: McpData["rows"]): Uint8Array {
  const category = typeof args.category === "string" ? args.category.trim().toLowerCase() : "";
  const query = typeof args.query === "string" ? args.query.trim().toLowerCase() : "";
  const limit = Math.min(200, Math.max(1, Math.floor(Number.isFinite(args.limit) ? args.limit as number : 50)));
  const key = JSON.stringify([category, query, limit]);
  if (lastList?.key === key) return lastList.bytes;
  const found = TEMPLATES.filter(t =>
    (!category || category === "all" || t.categories.includes(category as never)) &&
    (!query || `${t.slug} ${t.title} ${t.industry} ${t.description}`.toLowerCase().includes(query)),
  ).slice(0, limit).map(t => rows[t.slug]);
  const text = found.length > 0 ? `[\\n${found.join(",\\n")}\\n]` : "[]";
  lastList = { key, bytes: Buffer.from(`{"content":[{"type":"text","text":"${text}"}]}`) };
  return lastList.bytes;
}

/** `null` means: let the normal handler answer. What is left for it needs no template file. */
export function prebuiltCall(message: unknown, { sections, rows }: McpData): Prebuilt | null {
  const rpc = message as { jsonrpc?: unknown; method?: unknown; params?: { name?: unknown; arguments?: unknown } } | null;
  if (rpc?.jsonrpc !== "2.0" || rpc.method !== "tools/call" || typeof rpc.params?.name !== "string") return null;
  const args = (rpc.params.arguments ?? {}) as Record<string, unknown>;
  const tool = rpc.params.name;
  if (tool === "list_templates") return { result: listTemplates(args, rows) };

  const slug = typeof args.slug === "string" ? args.slug.trim().toLowerCase() : "";
  if (!Object.hasOwn(sections, slug)) return null;
  const file = (variant: string) => ({ file: `_mcp/${tool}/${slug}.${variant}.json` });
  if (TEMPLATE_TOOLS.has(tool)) return file("all");
  if (tool === "get_wordpress_prompt") {
    const builder = args.builder === undefined ? "block-theme" : args.builder;
    return builder === "block-theme" || builder === "elementor" ? file(builder) : null;
  }
  const sectionId = typeof args.sectionId === "string" ? args.sectionId.trim() : "";
  if (!Object.hasOwn(sections[slug], tool) || !sectionId) return null;
  const ids = sections[slug][tool];
  if (ids.includes(sectionId)) return file(sectionId);
  // Same words as in openlanding-mcp.ts.
  const text = tool === "get_shopify_section"
    ? `Unknown sectionId '${sectionId}' for template '${slug}'. Available: ${ids.join(", ")}.`
    : `Unknown sectionId '${sectionId}' for template '${args.slug}'. Valid sectionIds: ${ids.join(", ")}`;
  return { result: JSON.stringify({ isError: true, content: [{ type: "text", text }] }) };
}

/** The answer with its body in pieces, or `null` when the normal handler must answer the whole request. */
export async function answerMcp(
  text: string, load: (file: string) => Promise<ReadableStream<Uint8Array>>, data: McpData,
): Promise<{ status: number; parts: Part[] } | null> {
  let payload: unknown;
  try { payload = JSON.parse(text); } catch { return null; }
  const messages: unknown[] = Array.isArray(payload) ? payload : [payload];
  if (messages.length > MAX_BATCH) {
    const error = { code: -32600, message: `Batch size exceeds maximum of ${MAX_BATCH}` };
    return { status: 400, parts: [JSON.stringify({ jsonrpc: "2.0", id: null, error })] };
  }

  const answers = (await Promise.all(messages.map(async (message): Promise<Part[] | null> => {
    const call = prebuiltCall(message, data);
    if (!call) {
      const { body } = await handleJsonRpcPayload(JSON.stringify([message]));
      return body ? [JSON.stringify((body as unknown[])[0])] : null;
    }
    const id = JSON.stringify((message as { id?: unknown }).id ?? null);
    return [`{"jsonrpc":"2.0","id":${id},"result":`, "file" in call ? await load(call.file) : call.result, "}"];
  }))).filter(answer => answer !== null);
  if (answers.length === 0) return null;
  const all = answers.flatMap((answer, index) => index > 0 ? [",", ...answer] : answer);
  // Neighbouring texts are joined, because each piece costs the Worker a separate write.
  const parts = (Array.isArray(payload) ? ["[", ...all, "]"] : all).reduce<Part[]>((joined, part) => {
    const last = joined.at(-1);
    if (typeof last === "string" && typeof part === "string") joined[joined.length - 1] = last + part;
    else joined.push(part);
    return joined;
  }, []);
  return { status: 200, parts };
}
