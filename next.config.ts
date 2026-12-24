import { existsSync } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";
import { RAW_TEMPLATES } from "./src/app/(index)/data/templates";
import { createTemplateRouting } from "./src/lib/template-routing";
import { hintCookieHeaders } from "./src/lib/auth/hint-cookies";
import { templateCanonicalHeaders } from "./src/lib/seo";
import { SITE_URL } from "./src/lib/site";

const APEX_HOST_REGEX = new URL(SITE_URL).hostname.replace(/^www\./, "").replace(/\./g, "\\.");

const templateRouting = createTemplateRouting(RAW_TEMPLATES.map(template => template.slug));

const nextConfig: NextConfig = {
  cacheComponents: true,
  enablePrerenderSourceMaps: false,
  productionBrowserSourceMaps: false,
  // Cap static-generation workers: the default (one per core) ran out of memory on shared dev machines.
  // Skip persistent Turbopack build cache on Vercel (~2m cold build avoids legacy cache compaction hangs on shutdown).
  experimental: {
    cpus: 1,
    serverSourceMaps: false,
    turbopackFileSystemCacheForBuild: !process.env.VERCEL,
    agentUpgrade: "security",
  },
  partialPrefetching: true,
  // Pages using "use cache" read only repo files, so a deploy refreshes them (the built-in default is 15 minutes).
  // Any future "use cache" that reads live data must set its own cacheLife, as /api/github-stars does.
  cacheLife: { default: { stale: 300, revalidate: 2592000, expire: 31536000 } },
  outputFileTracingExcludes: {
    "/api/**": ["./public/downloads/**", "./.local-downloads/**", "./.openlanding-page/**"],
    "/mcp": ["./public/downloads/**", "./.local-downloads/**", "./.openlanding-page/**", "./public/copy/**", "./public/gallery/**"],
    "/about.md": ["./public/**"],
    "/pricing.md": ["./public/**"],
    "/figma-plugin.md": ["./public/**"],
    "/mcp.md": ["./public/**"],
    "/skill.md": ["./public/**"],
  },
  turbopack: {
    // Allow resolving dependencies when run from a worktree without scanning parent checkouts.
    root: existsSync(path.join(__dirname, "node_modules")) ? __dirname : path.resolve(__dirname, ".."),
    rules: {
      "*.css": {
        // Utilities come from application components, not generated copy bundles or QA artifacts.
        loaders: [
          {
            loader: "@tailwindcss/turbopack",
            options: { base: `${process.cwd()}/src` },
          },
        ],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      ...hintCookieHeaders,
      ...templateCanonicalHeaders(RAW_TEMPLATES.filter(template => !template.archived).map(template => template.slug)),
      {
        source: "/downloads/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
      {
        source: "/gallery/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
      {
        source: "/:prefix+/:og(opengraph-image.*|twitter-image.*)",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/api/downloads/:slug",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: APEX_HOST_REGEX }], destination: `${SITE_URL}/:path*`, permanent: true },
      { source: "/templates", destination: "/landing-page-templates", permanent: true },
      // Duplicate folders removed from public/; live pages and copied prompts still link to them.
      { source: "/templates/forum/forum/:file", destination: "/templates/forum/:file", permanent: true },
      { source: "/templates/orbitbeyond/orbit-beyond/:file", destination: "/templates/orbitbeyond/:file", permanent: true },
      ...templateRouting.redirects,
    ];
  },
  async rewrites() {
    // Existing public/templates media must resolve before the page mounts.
    return { beforeFiles: [], afterFiles: templateRouting.rewrites, fallback: [] };
  },
};

export default nextConfig;
