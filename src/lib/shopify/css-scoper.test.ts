import { describe, expect, it } from "vitest";
import { hasUnscopedCssSelectors, sanitizeCssDataUrls, scopeShopifyCss } from "./css-scoper";

describe("shopify css-scoper", () => {
  it("unwraps Tailwind v4 @layer blocks in strict cascade order after the .grid neutralizer", () => {
    const raw = `
@layer properties, theme, base, components, utilities;
@layer utilities { .lg\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@layer base { * { box-sizing: border-box; } button { cursor: pointer; } }
@layer theme { :root { --color-ink: #f8fafc; } }
`;
    const out = scopeShopifyCss(raw, { slug: "synapxe" });
    expect(out).not.toMatch(/@layer\b/);
    expect(hasUnscopedCssSelectors(out, "synapxe")).toEqual([]);

    const neutralizerIdx = out.indexOf(".ol-synapxe .grid {");
    const themeIdx = out.indexOf(".ol-synapxe { --color-ink: #f8fafc; }");
    const baseIdx = out.indexOf(".ol-synapxe button { cursor: pointer; }");
    const utilIdx = out.indexOf(".ol-synapxe .lg\\:grid-cols-3");
    expect(neutralizerIdx).toBeGreaterThanOrEqual(0);
    expect(themeIdx).toBeGreaterThan(neutralizerIdx);
    expect(baseIdx).toBeGreaterThan(themeIdx);
    expect(utilIdx).toBeGreaterThan(baseIdx);
  });

  it("prefixes all unscoped selectors while preserving @keyframes unchanged", () => {
    const raw = `
*, *:before, *::after { box-sizing: border-box; }
::selection { background: #af765d; }
button, a, img { display: block; }
.nav, .footer, .dialog { z-index: 10; }
body.hero-entered .hero-circles { opacity: 1; }
@media (min-width: 900px) { .hero { height: 182svh; } }
@keyframes ringbreathe { 0% { opacity: 0.2; } 50% { opacity: 1; } 100% { opacity: 0.2; } }
`;
    const out = scopeShopifyCss(raw, { slug: "strata" });
    expect(hasUnscopedCssSelectors(out, "strata")).toEqual([]);
    expect(out).toContain(".ol-strata button, .ol-strata a, .ol-strata img");
    expect(out).toContain(".ol-strata ::selection");
    expect(out).toContain(".ol-strata.hero-entered .hero-circles");
    expect(out).toContain("@keyframes ringbreathe");
  });

  it("replaces SVG XML data URLs cleanly without leaving stray viewBox fragments", () => {
    const raw = `.grain { background-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 140 140'><filter id='n'/></svg>"); }`;
    const cleaned = sanitizeCssDataUrls(raw);
    expect(cleaned).not.toContain("data:image/");
    expect(cleaned).not.toContain("viewBox='0 0 140 140'");
    expect(cleaned).toContain("background-image: none");
  });

  it("rewrites overflow-x: hidden on root scope to overflow-x: clip and emits visibility floor + --p fallback", () => {
    const raw = `
body { overflow-x: hidden; color: #fff; }
.macro { opacity: clamp(0, calc((var(--p) - .36) * 3.4), 1); }
.reveal { opacity: 0; transform: translateY(34px); }
`;
    const out = scopeShopifyCss(raw, { slug: "strata" });
    expect(out).toContain(".ol-strata { overflow-x: clip; color: #fff; }");
    expect(out).toContain('.ol-strata:not([data-ol-live-ready="true"]) .reveal');
    expect(out).toContain("opacity: 1 !important;");
    expect(out).toContain('.ol-strata:not([data-ol-live-ready="true"]) section:not(.hero):not([id="top"]) {\n  --p: 0.85;\n}');
    expect(out).toContain('.ol-strata [data-ol-ssr-superseded="true"]');
    expect(out).toContain('.ol-strata .ol-strata-live-root[data-ol-hide-chrome="true"]');
    expect(out).toContain(".ol-strata .loader");
    expect(hasUnscopedCssSelectors(out, "strata")).toEqual([]);
  });

  it("strips relative ../media/*.woff2 @font-face rules and scopes staticOnlyCss under :not([data-ol-runtime-mounted=\"true\"])", () => {
    const raw = `
@font-face{font-family:DM Sans;src:url(../media/abc123.woff2)format("woff2")}
.ah-work-track{height:640svh}
`;
    const out = scopeShopifyCss(raw, {
      slug: "allhands",
      staticOnlyCss: ".ah-work-track{height:auto!important}.ah-project{pointer-events:auto!important}",
    });
    expect(out).not.toContain("../media/");
    expect(out).not.toContain(".woff2");
    expect(out).toContain(".ol-allhands .ah-work-track { height:640svh }");
    expect(out).toContain('.ol-allhands:not([data-ol-runtime-mounted="true"]) .ah-work-track { height:auto!important }');
    expect(out).toContain('.ol-allhands:not([data-ol-runtime-mounted="true"]) .ah-project { pointer-events:auto!important }');
    expect(out).toContain('.ol-allhands:not([data-ol-live-ready="true"]) .reveal-item');
    expect(out).toContain('.ol-allhands:not([data-ol-live-ready="true"]) [data-reveal] .reveal-line');
    expect(out).toContain('.ol-allhands:not([data-ol-live-ready="true"]) [data-reveal] .photo-wipe-inner');
    expect(out).toContain('.ol-allhands:not([data-ol-live-ready="true"]) [data-ol-static-reveal]');
    expect(out).toContain('.ol-allhands:not([data-ol-live-ready="true"]) .ol-static-canvas-fallback');
    expect(hasUnscopedCssSelectors(out, "allhands")).toEqual([]);
  });
});
