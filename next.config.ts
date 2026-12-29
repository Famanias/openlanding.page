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

// Duplicate media removed from public/, still listed in Webflow prompts people may have copied: [old, identical kept file].
const MOVED_MEDIA = [
  ["/assets/glyphwork/02-application-poster.webp", "/templates/glyphwork/glyphwork/02-application-poster.webp"],
  ["/assets/glyphwork/03-application-packaging.webp", "/templates/glyphwork/glyphwork/03-application-packaging.webp"],
  ["/templates/arcsignal/ambient-01-hero.png", "/templates/arcsignal/preview-1600.webp"],
  ["/templates/arcsignal/media_1793701855503_897a7c4f.jpg", "/templates/arcsignal/media_1793701842012_d3e30153.jpg"],
  ["/templates/arcsignal/media_1793705789875_4c2f5781.jpg", "/templates/arcsignal/media_1793705776413_dc7ba697.jpg"],
  ["/templates/arcsignal/media_1793897864615_28380280.jpg", "/templates/arcsignal/scene03-platform-desktop.png"],
  ["/templates/arcsignal/media_1793897866265_6ec43bf4.jpg", "/templates/arcsignal/scene04-reactor-desktop.png"],
  ["/templates/arcsignal/media_1793899140411_36bce402.jpg", "/templates/arcsignal/preview-1600.webp"],
  ["/templates/arcsignal/media_1793899143621_216e09fd.jpg", "/templates/arcsignal/ambient-02-capabilities.png"],
  ["/templates/arcsignal/media_1793899145111_77875128.jpg", "/templates/arcsignal/ambient-03-platform.png"],
  ["/templates/arcsignal/media_1793899147288_e1f89eb3.jpg", "/templates/arcsignal/ambient-04-reactor.png"],
  ["/templates/arcsignal/scene02-capabilities-desktop.png", "/templates/arcsignal/media_1793897863475_c6e12855.jpg"],
  ["/templates/aurel/aurel-hero-reference.png", "/templates/aurel/preview-1600.webp"],
  ["/templates/aurel/media_1793742903182_8e1cad45.png", "/templates/aurel/aurel-hero-watch.png"],
  ["/templates/glyphwork/distilled-hero.png", "/templates/glyphwork/preview-1600.webp"],
  ["/templates/holloway/media_1794194592847_a9b4e794.jpg", "/templates/holloway/holloway/hero-reference.webp"],
  ["/templates/holloway/media_1794194594829_37ab8701.jpg", "/templates/holloway/holloway/footer-reference.webp"],
  ["/templates/holloway/media_1794195490262_2df90160.jpg", "/templates/holloway/holloway/13-collection-room-scene.jpg"],
  ["/templates/holloway/r1-hero.png", "/templates/holloway/preview-1600.webp"],
  ["/templates/kairok/media_1794110247512_3ce38ad0.webp", "/templates/kairok/sequence/frame-001.webp"],
  ["/templates/kairok/media_1794110343566_d96dcbb3.webp", "/templates/kairok/sequence/frame-120.webp"],
  ["/templates/nexus/preview-source.png", "/templates/nexus/image_a2e09f4a.png"],
  ["/templates/poppypatch/cutouts/kit-first-sprout.png", "/templates/poppypatch/hero-kit-main.png"],
  ["/templates/postmark/r1-hero-desktop.png", "/templates/postmark/preview-1600.webp"],
  ["/templates/xibalba/seam1.png", "/templates/xibalba/seam1.jpg"],
  ["/templates/xibalba/seam2.png", "/templates/xibalba/seam2.jpg"],
  ["/templates/xibalba/seam3.png", "/templates/xibalba/seam3.jpg"],
  ["/templates/xibalba/seam4.png", "/templates/xibalba/seam4.jpg"],
  ["/templates/zeno/media_1793698689526_e72365b5.jpg", "/templates/zeno/media_1793698526601_2138b5cd.jpg"],
  ["/templates/zeno/media_1793703243518_32e2898d.webp", "/templates/zeno/media_1793692808207_e964e35f.webp"],
  ["/templates/zeno/media_1793703243721_833a9f2e.webp", "/templates/zeno/media_1793692806198_7bae21fb.webp"],
  ["/templates/zeno/media_1793703244232_0ad36bba.webp", "/templates/zeno/media_1793692808891_68a2a0b0.webp"],
  ["/templates/zeno/media_1793703245036_4e45632d.webp", "/templates/zeno/media_1793692822562_3f742711.webp"],
  ["/templates/zeno/media_1793703268938_9eb639fa.webp", "/templates/zeno/media_1793692842513_9f7848c9.webp"],
  ["/templates/zeno/media_1793703270339_eda3d8bf.webp", "/templates/zeno/media_1793692847344_7e383ab8.webp"],
  ["/templates/zeno/media_1793703272785_31e28966.webp", "/templates/zeno/media_1793692844916_f5a7ba41.webp"],
  ["/templates/zeno/media_1793705474834_ad42ee0d.jpg", "/templates/zeno/media_1793692744032_8dd53415.jpg"],
  ["/templates/zeno/media_1793705544728_86f41e14.jpg", "/templates/zeno/media_1793692736536_faa4a568.jpg"],
  ["/templates/zeno/media_1793705546892_ee8b564a.jpg", "/templates/zeno/media_1793692741870_9995cbe0.jpg"],
  ["/templates/zeno/media_1793706594412_22afca84.png", "/templates/zeno/auren-world.png"],
] as const;

const nextConfig: NextConfig = {
  // Static hosting has no image optimiser.
  ...(process.env.DEPLOY_PLATFORM === "cloudflare" && { images: { unoptimized: true } }),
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
        source: "/templates/:slug/:path+",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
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
      // Exact pairs first: one renamed cutout must win over the cutouts folder rule below.
      ...MOVED_MEDIA.map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: "/templates/lumen/glass/:file", destination: "/assets/glass/:file", permanent: true },
      { source: "/templates/poppypatch/cutouts/:file", destination: "/templates/poppypatch/:file", permanent: true },
      { source: "/templates/riff/:folder(chemistry|ephemera|gatefolds|phones|sleeves)/:file", destination: "/assets/riff/:folder/:file", permanent: true },
      ...templateRouting.redirects,
    ];
  },
  async rewrites() {
    // Existing public/templates media must resolve before the page mounts.
    return { beforeFiles: [], afterFiles: templateRouting.rewrites, fallback: [] };
  },
};

export default nextConfig;
