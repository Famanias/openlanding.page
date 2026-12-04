import { SITE_URL } from "../../../lib/site";

export type McpClientId = "claude" | "claude-code" | "cursor" | "codex" | "other";
export type McpPairingId = "webflow" | "wordpress-local" | "wordpress-remote";

export interface McpClientGuide {
  id: McpClientId;
  label: string;
  stepTitle: string;
  summary: string;
  snippetLabel: string;
  snippet: string;
  compact?: boolean;
  note?: string;
}

export interface McpPairingGuide {
  id: McpPairingId;
  label: string;
  summary: string;
  snippetLabel: string;
  snippet: string;
  note?: string;
}

export const MCP_URL = `${SITE_URL}/api/mcp`;

export const MCP_CURL_CHECK = `curl -sS -X POST ${MCP_URL} \\
  -H "Content-Type: application/json" \\
  -H "Accept: application/json, text/event-stream" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'`;

const CURSOR_JSON = JSON.stringify(
  {
    mcpServers: {
      openlanding: {
        url: MCP_URL,
      },
    },
  },
  null,
  2,
);

const UNIVERSAL_PAIR_JSON = JSON.stringify(
  {
    mcpServers: {
      openlanding: {
        url: MCP_URL,
      },
      webflow: {
        url: "https://mcp.webflow.com/mcp",
      },
    },
  },
  null,
  2,
);

const WORDPRESS_LOCAL_PAIR_JSON = JSON.stringify(
  {
    mcpServers: {
      openlanding: {
        url: MCP_URL,
      },
      wordpress: {
        command: "wp",
        args: ["mcp-adapter", "serve"],
        cwd: "/path/to/your/wordpress/root",
      },
    },
  },
  null,
  2,
);

const WORDPRESS_REMOTE_PAIR_JSON = JSON.stringify(
  {
    mcpServers: {
      openlanding: {
        url: MCP_URL,
      },
      wordpress: {
        command: "npx",
        args: ["-y", "@automattic/mcp-wordpress-remote@latest"],
        env: {
          WP_MCP_SERVER_URL: "https://your-site.example/wp-json/mcp/mcp-adapter-default-server",
          WP_MCP_USERNAME: "your_wp_username",
          WP_MCP_APPLICATION_PASSWORD: "xxxx xxxx xxxx xxxx",
        },
      },
    },
  },
  null,
  2,
);

export const MCP_CLIENT_GUIDES: readonly McpClientGuide[] = [
  {
    id: "claude",
    label: "Claude",
    stepTitle: "Add OpenLandingPage as a custom connector",
    summary:
      "In Claude on the web or desktop, open Settings → Connectors → Add custom connector. Name it OpenLandingPage and paste the server URL below — no OAuth or API key needed.",
    snippetLabel: "MCP Server URL",
    snippet: MCP_URL,
    compact: true,
    note: "Pair with Webflow MCP (https://mcp.webflow.com/mcp) or the official WordPress MCP Adapter in Step 03 below.",
  },
  {
    id: "claude-code",
    label: "Claude Code",
    stepTitle: "Register the HTTP MCP server from your terminal",
    summary:
      "Run this command once to connect Claude Code to the stateless Streamable HTTP MCP server:",
    snippetLabel: "Terminal",
    snippet: `claude mcp add --transport http openlanding ${MCP_URL}`,
    note: "Also works directly against a local wp-content/themes/ folder (LocalWP / Studio) or paired with Webflow MCP / WordPress MCP Adapter below.",
  },
  {
    id: "cursor",
    label: "Cursor",
    stepTitle: "Add OpenLandingPage to your MCP configuration",
    summary:
      "Add the server entry to ~/.cursor/mcp.json (global) or .cursor/mcp.json (per project), then reload Cursor:",
    snippetLabel: ".cursor/mcp.json",
    snippet: CURSOR_JSON,
    note: "Need Webflow or WordPress live-site imports too? Copy one of the paired configs in Step 03 below.",
  },
  {
    id: "codex",
    label: "Codex",
    stepTitle: "Add the HTTP MCP server in Codex CLI",
    summary:
      "Register the endpoint with Codex so it can list templates and pull Next.js prompts, Webflow manifests, WordPress Block Themes, or Elementor JSON on demand:",
    snippetLabel: "Terminal",
    snippet: `codex mcp add openlanding --url ${MCP_URL}`,
  },
  {
    id: "other",
    label: "Antigravity / Other",
    stepTitle: "Paste the standard Streamable HTTP MCP config",
    summary:
      "Works with Antigravity, Windsurf, Cline, or any MCP client that supports Streamable HTTP (JSON-RPC 2.0):",
    snippetLabel: "mcpServers JSON",
    snippet: CURSOR_JSON,
    note: "To push straight into Webflow or WordPress, pick a paired config in Step 03 below.",
  },
];

export const MCP_PAIRING_GUIDES: readonly McpPairingGuide[] = [
  {
    id: "webflow",
    label: "Webflow MCP",
    summary:
      "Pair OpenLanding MCP with the official Webflow MCP server to create native Webflow variables, assets, styles, and sections straight inside your Webflow project:",
    snippetLabel: "OpenLanding + Webflow MCP JSON",
    snippet: UNIVERSAL_PAIR_JSON,
  },
  {
    id: "wordpress-local",
    label: "WordPress (WP-CLI)",
    summary:
      "For LocalWP, WordPress Studio, or DDEV sites running the official WordPress/mcp-adapter plugin (Abilities API), pair OpenLanding MCP with WP-CLI over STDIO:",
    snippetLabel: "OpenLanding + WordPress MCP Adapter (Local STDIO)",
    snippet: WORDPRESS_LOCAL_PAIR_JSON,
    note: "Using Claude Code or Cursor directly inside wp-content/themes/? You don't even need a WordPress MCP server — OpenLanding MCP alone supplies theme.json, patterns, and CSS/JS.",
  },
  {
    id: "wordpress-remote",
    label: "WordPress (Remote HTTP)",
    summary:
      "Connect to a staging or live WordPress site running WordPress/mcp-adapter via @automattic/mcp-wordpress-remote and a WordPress Application Password:",
    snippetLabel: "OpenLanding + WordPress MCP Adapter (Remote HTTP)",
    snippet: WORDPRESS_REMOTE_PAIR_JSON,
    note: "Generate the Application Password under WordPress Admin → Users → Profile using a dedicated Editor or Author account.",
  },
];

export const EXAMPLE_PROMPTS: readonly { label: string; prompt: string }[] = [
  {
    label: "Discover & rebuild in Next.js",
    prompt:
      "Use the openlanding MCP list_templates and get_template_prompt to find an editorial or 3D template for a robotics hardware startup and rebuild it in Next.js with Tailwind CSS.",
  },
  {
    label: "Import into Webflow",
    prompt:
      "Use openlanding get_webflow_manifest('snoot') and get_webflow_section to recreate Snoot in my Webflow site using the Webflow MCP tools, section by section.",
  },
  {
    label: "Build a WordPress Block Theme",
    prompt:
      "Use openlanding get_wordpress_manifest('calder') and get_wordpress_section to scaffold a WordPress 6.6+ Block Theme (theme.json v3 + Gutenberg patterns) in wp-content/themes/ or via the WordPress MCP Adapter.",
  },
  {
    label: "Import into Elementor",
    prompt:
      "Use openlanding get_elementor_template('calder') and get_wordpress_prompt('calder', { builder: 'elementor' }) to generate and customize an Elementor v0.4 Flexbox Container page.",
  },
];
