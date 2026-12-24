// Written by scripts/cloudflare/export-static.ts, so it is missing in a normal build and type check.
declare module "*/generated/redirects.json" {
  const rules: import("./redirect").RedirectRule[];
  export default rules;
}
