import type { MetadataRoute } from "next";
import { absoluteUrl, SITE_URL } from "../lib/site";

/** AI crawlers are named explicitly so their access is a deliberate choice, not an accident of the wildcard. */
const AI_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "meta-webindexer",
];

/** Training only: they send no visitors or citations back. */
const TRAINING_CRAWLERS = ["GPTBot", "CCBot", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: ["/", "/api/mcp"], disallow: ["/api/", "/login", "/downloads/"] },
      { userAgent: AI_CRAWLERS, allow: ["/", "/api/mcp"], disallow: ["/api/", "/login", "/downloads/"] },
      { userAgent: TRAINING_CRAWLERS, disallow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
