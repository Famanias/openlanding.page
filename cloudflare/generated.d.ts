// Written by scripts/cloudflare/, so they are missing in a normal build and type check.
declare module "*/generated/redirects.json" {
  const rules: import("./redirect").RedirectRule[];
  export default rules;
}
declare module "*/generated/gated.json" {
  const gated: { folder: string };
  export default gated;
}
declare module "*/generated/mcp.json" {
  const mcp: import("./mcp").McpData;
  export default mcp;
}
declare module "*/generated/videos.json" {
  /** Size in bytes by address. */
  const videos: Record<string, number>;
  export default videos;
}
// Provided by the Workers runtime.
declare module "cloudflare:workers" {
  export function waitUntil(promise: Promise<unknown>): void;
}
