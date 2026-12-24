import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { TEMPLATES } from "../../src/app/(index)/data/templates";
import { prebuiltCall } from "../../cloudflare/mcp";
import { handleJsonRpcPayload } from "../../src/lib/mcp/openlanding-mcp";
import { loadOrBuildWebflowManifest } from "../../src/lib/webflow/loader";
import { buildShopifyBundleZip } from "../../src/lib/shopify/bundle-zip";
import { loadShopifyManifest } from "../../src/lib/shopify/loader";
import { buildShopifyPromptMarkdown } from "../../src/lib/shopify/manifest";
import { buildElementorPromptMarkdown, buildElementorTemplateJson } from "../../src/lib/wordpress/elementor";
import { loadGalleryScreenshotBytes, loadWordPressManifest } from "../../src/lib/wordpress/loader";
import { buildWordPressPromptMarkdown } from "../../src/lib/wordpress/manifest";
import { buildWordPressThemeZip } from "../../src/lib/wordpress/theme-zip";

type Sections = { sections: readonly { id: string }[] };

function mcpCalls(slug: string, webflow: Sections, wordpress: Sections, shopify: Sections): [string, Record<string, string>][] {
  return [
    ...["get_template_prompt", "get_webflow_manifest", "get_webflow_prompt", "get_wordpress_manifest",
      "get_elementor_template", "get_shopify_manifest", "get_shopify_prompt"].map((name): [string, Record<string, string>] => [name, { slug }]),
    ...["block-theme", "elementor"].map((builder): [string, Record<string, string>] => ["get_wordpress_prompt", { slug, builder }]),
    ...Object.entries({ get_webflow_section: webflow, get_wordpress_section: wordpress, get_shopify_section: shopify })
      .flatMap(([name, manifest]) => manifest.sections.map((section): [string, Record<string, string>] => [name, { slug, sectionId: section.id }])),
  ];
}

/**
 * Builds the export files ahead of time: zipping one on request can take far more than the 10 ms a Free Worker gets.
 * Signed-in files go in a folder with a random name, so an address that slips past the Worker cannot be guessed.
 */
export async function exportGated(
  { outDir, generatedDir, slugs = TEMPLATES.map(template => template.slug) }:
  { outDir: string; generatedDir: string; slugs?: readonly string[] },
): Promise<number> {
  const folder = randomBytes(16).toString("hex");
  let files = 0;
  const write = (file: string, content: string | Uint8Array) => {
    const target = path.join(outDir, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
    files += 1;
  };

  for (const slug of slugs) {
    const shopify = loadShopifyManifest(slug);
    const wordpress = loadWordPressManifest(slug);
    const screenshotBytes = loadGalleryScreenshotBytes(slug);
    if (!shopify || !wordpress || !screenshotBytes) throw new Error(`Cannot build the export files for "${slug}".`);

    write(`_gated/${folder}/shopify/${slug}.zip`, await buildShopifyBundleZip(shopify));
    write(`_gated/${folder}/wordpress/${slug}.zip`, await buildWordPressThemeZip(wordpress, { screenshotBytes }));
    write(`_gated/${folder}/elementor/${slug}.json`, JSON.stringify(buildElementorTemplateJson(wordpress), null, 2));
    for (const [name, args] of mcpCalls(slug, loadOrBuildWebflowManifest(slug)!, wordpress, shopify)) {
      const message = { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } };
      const { result } = (await handleJsonRpcPayload(JSON.stringify(message))).body as { result: { isError?: boolean } };
      if (result.isError) throw new Error(`MCP cannot answer ${name} for "${slug}".`);
      write(prebuiltCall(message)!.file, JSON.stringify(result));
    }
    write(`api/shopify/${slug}/prompt`, buildShopifyPromptMarkdown(shopify));
    write(`api/wordpress/${slug}/prompt`, buildWordPressPromptMarkdown(wordpress));
    // The Worker serves this one for `prompt?format=elementor`, because static files ignore the query.
    write(`api/wordpress/${slug}/prompt-elementor`, buildElementorPromptMarkdown(wordpress));
  }
  fs.mkdirSync(generatedDir, { recursive: true });
  fs.writeFileSync(path.join(generatedDir, "gated.json"), JSON.stringify({ folder }));
  return files;
}
