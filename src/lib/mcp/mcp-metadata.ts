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
          description: "Optional category ID filter (e.g. '3d', 'saas', 'editorial', 'hospitality', 'gsap', 'threejs').",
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
