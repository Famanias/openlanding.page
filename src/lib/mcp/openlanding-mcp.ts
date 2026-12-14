import fs from "node:fs";
import path from "node:path";
import { TEMPLATES } from "../../app/(index)/data/templates";
import { findTemplate } from "../../app/(index)/components/detail/detail-content";
import { SITE_URL } from "../site";
import { loadOrBuildWebflowManifest } from "../webflow/loader";
import { buildWebflowPromptMarkdown } from "../webflow/manifest";
import { loadWordPressManifest } from "../wordpress/loader";
import { buildWordPressPromptMarkdown } from "../wordpress/manifest";
import { buildElementorPromptMarkdown, buildElementorTemplateJson } from "../wordpress/elementor";
import { loadShopifyManifest } from "../shopify/loader";
import { buildShopifyPromptMarkdown } from "../shopify/manifest";
import { buildShopifySectionLiquid } from "../shopify/bundle-zip";

export { loadOrBuildWebflowManifest };

export const MCP_PROTOCOL_VERSION = "2024-11-05";

export const MCP_SERVER_INFO = {
  name: "openlanding-mcp",
  version: "1.0.0",
} as const;

export const MCP_TOOLS = [
  {
    name: "list_templates",
    description:
      "List public OpenLandingPage templates with their categories, stack, live preview URL, Next.js code prompt URL, Webflow manifest/prompt URLs, WordPress/Elementor export URLs, and Shopify Online Store 2.0 export URLs.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "Optional category ID filter (e.g. '3d', 'saas', 'editorial', 'gsap', 'threejs').",
        },
        query: {
          type: "string",
          description: "Optional case-insensitive search substring matched against slug, title, industry, or description.",
        },
        limit: {
          type: "number",
          description: "Maximum number of templates to return (1-200, default 50).",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "get_template_prompt",
    description:
      "Retrieve the full Next.js / React / Tailwind CSS implementation prompt Markdown for a template slug.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Template slug (e.g. 'calder', 'snoot', 'tolvar').",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "get_webflow_manifest",
    description:
      "Retrieve the structured Webflow import manifest for a template slug: color/font/size variables, site assets, native vs. hybrid-embed section list, and custom-code blocks.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Template slug (e.g. 'snoot', 'tolvar', 'lumen').",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "get_webflow_section",
    description:
      "Retrieve a single section specification and its associated CSS rules and custom-code blocks for step-by-step Webflow page construction.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Template slug (e.g. 'snoot').",
        },
        sectionId: {
          type: "string",
          description: "Section identifier from get_webflow_manifest (e.g. 'section-1').",
        },
      },
      required: ["slug", "sectionId"],
      additionalProperties: false,
    },
  },
  {
    name: "get_webflow_prompt",
    description:
      "Retrieve the complete Webflow MCP Markdown playbook for importing a template into Webflow.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Template slug (e.g. 'snoot').",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "get_wordpress_manifest",
    description:
      "Retrieve the WordPress 6.6+ Block Theme manifest for a template slug: theme.json v3 design tokens, Google Fonts URL, assets, Gutenberg section pattern specs, and custom-code blocks.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Template slug (e.g. 'calder', 'snoot').",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "get_wordpress_section",
    description:
      "Retrieve a single WordPress Gutenberg section specification with its patternSlug, suggested core blocks, theme.json tokens, and relevant custom-code blocks.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Template slug (e.g. 'calder').",
        },
        sectionId: {
          type: "string",
          description: "Section identifier from get_wordpress_manifest (e.g. 'section-1').",
        },
      },
      required: ["slug", "sectionId"],
      additionalProperties: false,
    },
  },
  {
    name: "get_wordpress_prompt",
    description:
      "Retrieve the WordPress Block Theme or Elementor import Markdown playbook for a template slug.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Template slug (e.g. 'calder').",
        },
        builder: {
          type: "string",
          enum: ["block-theme", "elementor"],
          description: "Optional WordPress builder target: 'block-theme' (default) or 'elementor'.",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "get_elementor_template",
    description:
      "Retrieve the Elementor v0.4 Flexbox Container page template JSON for importing a template directly into Elementor Free or Pro.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Template slug (e.g. 'calder', 'snoot').",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "get_shopify_manifest",
    description:
      "Retrieve the Shopify Online Store 2.0 manifest for a template slug: scoped design tokens, fonts, assets, Liquid section specs, chrome policy, and page template JSON path.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Template slug (e.g. 'calder', 'snoot').",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "get_shopify_section",
    description:
      "Retrieve a single Shopify Online Store 2.0 section specification with its ready-to-upload Liquid file markup, palette, fonts, and relevant custom-code blocks.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Template slug (e.g. 'calder').",
        },
        sectionId: {
          type: "string",
          description: "Section identifier from get_shopify_manifest (e.g. 'section-1').",
        },
      },
      required: ["slug", "sectionId"],
      additionalProperties: false,
    },
  },
  {
    name: "get_shopify_prompt",
    description:
      "Retrieve the complete Shopify Online Store 2.0 & Admin MCP Markdown playbook for importing a template into a Shopify theme.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Template slug (e.g. 'calder').",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
] as const;

/**
 * Load the Next.js / React implementation prompt Markdown for an allowlisted template slug.
 */
export function loadTemplateCodePrompt(slug: string): string | null {
  const normalized = slug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(normalized)) return null;

  const template = findTemplate(TEMPLATES, normalized);
  if (!template) return null;

  const mdPath = path.join(process.cwd(), "public", "copy", `${normalized}-prompt.md`);
  if (fs.existsSync(mdPath)) {
    try {
      return fs.readFileSync(mdPath, "utf8");
    } catch {
      // Fall through to in-memory promptMarkdown
    }
  }

  return template.promptMarkdown;
}

export function loadOrBuildWebflowPrompt(slug: string): string | null {
  const normalized = slug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(normalized)) return null;

  const template = findTemplate(TEMPLATES, normalized);
  if (!template) return null;

  const mdPath = path.join(process.cwd(), "public", "copy", `${normalized}-webflow-prompt.md`);
  if (fs.existsSync(mdPath)) {
    try {
      return fs.readFileSync(mdPath, "utf8");
    } catch {
      // Fall through
    }
  }

  const manifest = loadOrBuildWebflowManifest(normalized);
  return manifest ? buildWebflowPromptMarkdown(manifest) : null;
}

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

interface McpToolResult {
  content: Array<{ type: "text"; text: string }>;
  isError?: boolean;
}

function toolSuccess(data: unknown): McpToolResult {
  const text = typeof data === "string" ? data : JSON.stringify(data, null, 2);
  return { content: [{ type: "text", text }] };
}

function toolError(message: string): McpToolResult {
  return {
    isError: true,
    content: [{ type: "text", text: message }],
  };
}

function unknownSlugError(slug: string): McpToolResult {
  return toolError(`Unknown template slug '${slug}'. Call list_templates to see available slugs.`);
}

function executeToolCall(name: string, args: Record<string, unknown> = {}): McpToolResult {
  switch (name) {
    case "list_templates": {
      const category = typeof args.category === "string" ? args.category.trim().toLowerCase() : "";
      const query = typeof args.query === "string" ? args.query.trim().toLowerCase() : "";
      const rawLimit = typeof args.limit === "number" && Number.isFinite(args.limit) ? args.limit : 50;
      const limit = Math.min(200, Math.max(1, Math.floor(rawLimit)));

      const items = TEMPLATES.filter((t) => {
        if (category && category !== "all" && !t.categories.includes(category as never)) {
          return false;
        }
        if (query) {
          const haystack = `${t.slug} ${t.title} ${t.industry} ${t.description}`.toLowerCase();
          if (!haystack.includes(query)) return false;
        }
        return true;
      })
        .slice(0, limit)
        .map((t) => ({
          slug: t.slug,
          title: t.title,
          industry: t.industry,
          category: t.category,
          categories: t.categories,
          stack: t.stack,
          hasDownload: Boolean(t.hasDownload),
          liveUrl: `${SITE_URL}/templates/${t.slug}`,
          codePromptUrl: `${SITE_URL}/copy/${t.slug}-prompt.md`,
          manifestUrl: `${SITE_URL}/copy/${t.slug}-webflow.json`,
          webflowPromptUrl: `${SITE_URL}/copy/${t.slug}-webflow-prompt.md`,
          wordpressPromptUrl: `${SITE_URL}/api/wordpress/${t.slug}/prompt`,
          wordpressThemeZipUrl: `${SITE_URL}/api/wordpress/${t.slug}/theme`,
          elementorJsonUrl: `${SITE_URL}/api/wordpress/${t.slug}/elementor`,
          shopifyPromptUrl: `${SITE_URL}/api/shopify/${t.slug}/prompt`,
          shopifyBundleUrl: `${SITE_URL}/api/shopify/${t.slug}/bundle`,
        }));

      return toolSuccess(items);
    }

    case "get_template_prompt": {
      const slug = typeof args.slug === "string" ? args.slug : "";
      if (!slug.trim()) {
        return toolError("Missing required parameter 'slug'.");
      }
      const prompt = loadTemplateCodePrompt(slug);
      if (prompt === null) {
        return unknownSlugError(slug);
      }
      return toolSuccess(prompt);
    }

    case "get_webflow_manifest": {
      const slug = typeof args.slug === "string" ? args.slug : "";
      if (!slug.trim()) {
        return toolError("Missing required parameter 'slug'.");
      }
      const manifest = loadOrBuildWebflowManifest(slug);
      if (!manifest) {
        return unknownSlugError(slug);
      }
      return toolSuccess(manifest);
    }

    case "get_webflow_section": {
      const slug = typeof args.slug === "string" ? args.slug : "";
      const sectionId = typeof args.sectionId === "string" ? args.sectionId.trim() : "";
      if (!slug.trim() || !sectionId) {
        return toolError("Missing required parameters 'slug' and 'sectionId'.");
      }
      const manifest = loadOrBuildWebflowManifest(slug);
      if (!manifest) {
        return unknownSlugError(slug);
      }
      const section = manifest.sections.find((s) => s.id === sectionId);
      if (!section) {
        const validIds = manifest.sections.map((s) => s.id).join(", ");
        return toolError(`Unknown sectionId '${sectionId}' for template '${slug}'. Valid sectionIds: ${validIds}`);
      }
      return toolSuccess({
        slug: manifest.slug,
        title: manifest.title,
        section,
        variables: manifest.variables,
        customCodeBlocks:
          section.deliveryMode === "hybrid-embed"
            ? manifest.customCodeBlocks
            : manifest.customCodeBlocks.filter((b) => b.location === "head"),
      });
    }

    case "get_webflow_prompt": {
      const slug = typeof args.slug === "string" ? args.slug : "";
      if (!slug.trim()) {
        return toolError("Missing required parameter 'slug'.");
      }
      const prompt = loadOrBuildWebflowPrompt(slug);
      if (!prompt) {
        return unknownSlugError(slug);
      }
      return toolSuccess(prompt);
    }

    case "get_wordpress_manifest": {
      const slug = typeof args.slug === "string" ? args.slug : "";
      if (!slug.trim()) {
        return toolError("Missing required parameter 'slug'.");
      }
      const manifest = loadWordPressManifest(slug);
      if (!manifest) {
        return unknownSlugError(slug);
      }
      return toolSuccess(manifest);
    }

    case "get_wordpress_section": {
      const slug = typeof args.slug === "string" ? args.slug : "";
      const sectionId = typeof args.sectionId === "string" ? args.sectionId.trim() : "";
      if (!slug.trim() || !sectionId) {
        return toolError("Missing required parameters 'slug' and 'sectionId'.");
      }
      const manifest = loadWordPressManifest(slug);
      if (!manifest) {
        return unknownSlugError(slug);
      }
      const section = manifest.sections.find((s) => s.id === sectionId);
      if (!section) {
        const validIds = manifest.sections.map((s) => s.id).join(", ");
        return toolError(`Unknown sectionId '${sectionId}' for template '${slug}'. Valid sectionIds: ${validIds}`);
      }
      return toolSuccess({
        slug: manifest.slug,
        themeSlug: manifest.themeSlug,
        title: manifest.title,
        section,
        themeJson: manifest.themeJson,
        customCodeBlocks:
          section.deliveryMode === "hybrid-html-block"
            ? manifest.customCodeBlocks
            : manifest.customCodeBlocks.filter((b) => b.location === "head"),
      });
    }

    case "get_wordpress_prompt": {
      const slug = typeof args.slug === "string" ? args.slug : "";
      if (!slug.trim()) {
        return toolError("Missing required parameter 'slug'.");
      }
      const builder = args.builder === undefined ? "block-theme" : args.builder;
      if (builder !== "block-theme" && builder !== "elementor") {
        return toolError(
          `Invalid builder '${String(args.builder)}'. Expected 'block-theme' or 'elementor'.`
        );
      }
      const manifest = loadWordPressManifest(slug);
      if (!manifest) {
        return unknownSlugError(slug);
      }
      const prompt =
        builder === "elementor"
          ? buildElementorPromptMarkdown(manifest)
          : buildWordPressPromptMarkdown(manifest);
      return toolSuccess(prompt);
    }

    case "get_elementor_template": {
      const slug = typeof args.slug === "string" ? args.slug : "";
      if (!slug.trim()) {
        return toolError("Missing required parameter 'slug'.");
      }
      const manifest = loadWordPressManifest(slug);
      if (!manifest) {
        return unknownSlugError(slug);
      }
      return toolSuccess(buildElementorTemplateJson(manifest));
    }

    case "get_shopify_manifest": {
      const slug = typeof args.slug === "string" ? args.slug : "";
      if (!slug.trim()) {
        return toolError("Missing required parameter 'slug'.");
      }
      const manifest = loadShopifyManifest(slug);
      if (!manifest) {
        return unknownSlugError(slug);
      }
      return toolSuccess(manifest);
    }

    case "get_shopify_section": {
      const slug = typeof args.slug === "string" ? args.slug : "";
      const sectionId = typeof args.sectionId === "string" ? args.sectionId.trim() : "";
      if (!slug.trim()) {
        return toolError("Missing required parameter 'slug'.");
      }
      if (!sectionId) {
        return toolError("Missing required parameter 'sectionId'.");
      }
      const manifest = loadShopifyManifest(slug);
      if (!manifest) {
        return unknownSlugError(slug);
      }
      const section = manifest.sections.find((s) => s.id === sectionId);
      if (!section) {
        return toolError(
          `Unknown sectionId '${sectionId}' for template '${manifest.slug}'. Available: ${manifest.sections.map((s) => s.id).join(", ")}.`
        );
      }
      return toolSuccess({
        slug: manifest.slug,
        assetPrefix: manifest.assetPrefix,
        title: manifest.title,
        section,
        sectionLiquid: buildShopifySectionLiquid(manifest, section, {
          isFirstPageSection: manifest.pageTemplateSectionIds[0] === section.id,
        }),
        runtimeAssets: manifest.runtime
          ? [manifest.runtime.entryAsset, ...manifest.runtime.vendorAssets]
          : manifest.scriptAsset
            ? [manifest.scriptAsset]
            : [],
        palette: manifest.palette,
        fonts: manifest.fonts,
        customCodeBlocks:
          section.deliveryMode === "hybrid-liquid-island"
            ? manifest.customCodeBlocks
            : manifest.customCodeBlocks.filter((b) => b.location === "head"),
      });
    }

    case "get_shopify_prompt": {
      const slug = typeof args.slug === "string" ? args.slug : "";
      if (!slug.trim()) {
        return toolError("Missing required parameter 'slug'.");
      }
      const manifest = loadShopifyManifest(slug);
      if (!manifest) {
        return unknownSlugError(slug);
      }
      return toolSuccess(buildShopifyPromptMarkdown(manifest));
    }

    default:
      return toolError(`Unknown tool '${name}'. Available tools: ${MCP_TOOLS.map((t) => t.name).join(", ")}.`);
  }
}

const MAX_JSON_RPC_BATCH = 20;

function handleSingleJsonRpc(req: unknown): Record<string, unknown> | null {
  if (!req || typeof req !== "object" || Array.isArray(req)) {
    return {
      jsonrpc: "2.0",
      id: null,
      error: { code: -32600, message: "Invalid Request" },
    };
  }

  const rpc = req as JsonRpcRequest;
  const isNotification = rpc.id === undefined;
  const id = rpc.id ?? null;

  if (rpc.jsonrpc !== "2.0" || typeof rpc.method !== "string") {
    return {
      jsonrpc: "2.0",
      id,
      error: { code: -32600, message: "Invalid Request" },
    };
  }

  switch (rpc.method) {
    case "notifications/initialized":
    case "notifications/cancelled":
      return null;

    case "initialize":
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: MCP_PROTOCOL_VERSION,
          capabilities: { tools: {} },
          serverInfo: MCP_SERVER_INFO,
          instructions:
            "Use list_templates to discover OpenLandingPage templates. Pull full Next.js/React implementation briefs with get_template_prompt(slug); import into Webflow with get_webflow_manifest(slug), get_webflow_section(slug, sectionId), and get_webflow_prompt(slug); build WordPress 6.6+ Block Themes with get_wordpress_manifest(slug), get_wordpress_section(slug, sectionId), and get_wordpress_prompt(slug, builder); export Elementor Flexbox Container pages with get_elementor_template(slug); or import Shopify Online Store 2.0 overlays with get_shopify_manifest(slug), get_shopify_section(slug, sectionId), and get_shopify_prompt(slug).",
        },
      };

    case "ping":
      return {
        jsonrpc: "2.0",
        id,
        result: {},
      };

    case "tools/list":
      return {
        jsonrpc: "2.0",
        id,
        result: {
          tools: MCP_TOOLS,
        },
      };

    case "tools/call": {
      const params =
        rpc.params && typeof rpc.params === "object" && !Array.isArray(rpc.params)
          ? rpc.params
          : {};
      const toolName = typeof params.name === "string" ? params.name : "";
      const toolArgs =
        params.arguments && typeof params.arguments === "object" && !Array.isArray(params.arguments)
          ? (params.arguments as Record<string, unknown>)
          : {};
      const result = executeToolCall(toolName, toolArgs);
      return {
        jsonrpc: "2.0",
        id,
        result,
      };
    }

    default:
      if (isNotification) return null;
      return {
        jsonrpc: "2.0",
        id,
        error: { code: -32601, message: `Method not found: ${rpc.method}` },
      };
  }
}

export async function handleJsonRpcPayload(
  rawText: string
): Promise<{ status: number; body: unknown | null }> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      status: 400,
      body: {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" },
      },
    };
  }

  if (Array.isArray(parsed)) {
    if (parsed.length === 0 || parsed.length > MAX_JSON_RPC_BATCH) {
      return {
        status: 400,
        body: {
          jsonrpc: "2.0",
          id: null,
          error: {
            code: -32600,
            message:
              parsed.length === 0
                ? "Invalid Request"
                : `Batch size exceeds maximum of ${MAX_JSON_RPC_BATCH}`,
          },
        },
      };
    }
    const responses = parsed
      .map((item) => handleSingleJsonRpc(item))
      .filter((item): item is Record<string, unknown> => item !== null);
    if (responses.length === 0) {
      return { status: 202, body: null };
    }
    return { status: 200, body: responses };
  }

  const response = handleSingleJsonRpc(parsed);
  if (response === null) {
    return { status: 202, body: null };
  }
  return { status: 200, body: response };
}
