import { describe, expect, it } from "vitest";
import { extractInlineStyleBlocks, resolveExtractionTargets } from "./extract-shopify-ssr";

describe("extract-shopify-ssr", () => {
  it("rejects unknown requested slugs instead of silently skipping them", () => {
    expect(() => resolveExtractionTargets(["definitely-not-a-template"])).toThrow(
      /Unknown template slug\(s\): definitely-not-a-template/
    );
    expect(() => resolveExtractionTargets(["baro", "unknown-slug"])).toThrow(
      /Unknown template slug\(s\): unknown-slug/
    );

    const valid = resolveExtractionTargets(["baro"]);
    expect(valid.targets.map((t) => t.slug)).toEqual(["baro"]);
  });

  it("separates <noscript><style> overrides from unconditional inline <style> blocks", () => {
    const html = `
      <html>
        <head><style>.live { color: red; }</style></head>
        <body>
          <noscript><style>.ah-track{height:auto!important}.ah-project{pointer-events:auto!important}</style></noscript>
          <main><section><h1>Hi</h1></section></main>
        </body>
      </html>
    `;
    const { unconditionalCss, noscriptCss } = extractInlineStyleBlocks(html);
    expect(unconditionalCss).toEqual([".live { color: red; }"]);
    expect(noscriptCss).toEqual([".ah-track{height:auto!important}.ah-project{pointer-events:auto!important}"]);
  });
});
