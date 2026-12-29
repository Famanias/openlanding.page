import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { VENDOR_CHUNKS } from "./shopify-runtime/build-vendors";
import { rewriteStaticAssetPaths, type ShopifyRuntimeManifestFile } from "./build-shopify-runtimes";

const RUNTIME_DIR = path.join(process.cwd(), "public", "copy", "shopify-runtime");

describe("compiled shopify 1:1 runtimes", () => {
  it("rewrites both quoted asset paths and CSS url(/templates/...) references to canonical URLs", () => {
    expect(rewriteStaticAssetPaths('const a="/templates/panchro/a.webp";')).toBe(
      'const a="https://www.openlanding.page/templates/panchro/a.webp";'
    );
    expect(rewriteStaticAssetPaths("backgroundImage:`url(/templates/panchro/${id}-1600.webp)`")).toBe(
      "backgroundImage:`url(https://www.openlanding.page/templates/panchro/${id}-1600.webp)`"
    );
  });

  it("compiles manifest.json and representative 3D, GSAP, R3F, SPA, and vanilla HTML runtimes cleanly", () => {
    const manifestPath = path.join(RUNTIME_DIR, "manifest.json");
    expect(fs.existsSync(manifestPath)).toBe(true);
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as ShopifyRuntimeManifestFile;

    expect(Object.keys(manifest.templates).length).toBeGreaterThanOrEqual(120);

    // synapxe: React + Three.js
    const synapxeCode = fs.readFileSync(path.join(RUNTIME_DIR, "synapxe.js"), "utf8");
    expect(synapxeCode).toContain(`./${VENDOR_CHUNKS.react}`);
    expect(synapxeCode).toContain(`./${VENDOR_CHUNKS.three}`);
    expect(synapxeCode).not.toContain("/_next/");
    expect(synapxeCode).not.toContain("data:image/");

    // lumen: Three.js + GSAP + Lenis + canonical asset URLs
    const lumenCode = fs.readFileSync(path.join(RUNTIME_DIR, "lumen.js"), "utf8");
    expect(lumenCode).toContain(`./${VENDOR_CHUNKS.three}`);
    expect(lumenCode).toContain(`./${VENDOR_CHUNKS.gsap}`);
    expect(lumenCode).toContain(`./${VENDOR_CHUNKS.lenis}`);
    expect(lumenCode).toContain("https://www.openlanding.page/templates/lumen/");

    // celestial-horizon: R3F + Three.js + Motion
    const chCode = fs.readFileSync(path.join(RUNTIME_DIR, "celestial-horizon.js"), "utf8");
    expect(chCode).toContain(`./${VENDOR_CHUNKS.r3f}`);
    expect(chCode).toContain(`./${VENDOR_CHUNKS.motion}`);

    // strata, khora, echolog: vanilla HTML wrapped in runShopifyVanillaExperience with zero data:image/
    for (const slug of ["strata", "khora", "echolog"]) {
      const code = fs.readFileSync(path.join(RUNTIME_DIR, `${slug}.js`), "utf8");
      expect(code).toContain("runShopifyVanillaExperience");
      expect(code).not.toContain("data:image/");
    }
    const echologCode = fs.readFileSync(path.join(RUNTIME_DIR, "echolog.js"), "utf8");
    expect(echologCode).toContain(`./${VENDOR_CHUNKS.gsap}`);
    expect(echologCode).not.toContain("cdnjs.cloudflare.com");

    // Regression checks for runtime fixes across templates
    const aldercrumbCode = fs.readFileSync(path.join(RUNTIME_DIR, "aldercrumb.js"), "utf8");
    expect(aldercrumbCode).not.toContain("/api/catering");

    const caleraCode = fs.readFileSync(path.join(RUNTIME_DIR, "caleratileworks.js"), "utf8");
    expect(manifest.templates.caleratileworks?.kind).toBe("react-esm");
    expect(caleraCode).toContain("https://www.openlanding.page/templates/caleratileworks/images/");

    const marvoCode = fs.readFileSync(path.join(RUNTIME_DIR, "marvo.js"), "utf8");
    expect(marvoCode).toContain('crossOrigin="anonymous"');

    const panchroCode = fs.readFileSync(path.join(RUNTIME_DIR, "panchro.js"), "utf8");
    expect(panchroCode).not.toContain("url(/templates/");
    expect(panchroCode).toContain("https://www.openlanding.page/templates/panchro/");

    for (const slug of ["ferrule", "crux", "fleck"] as const) {
      const code = fs.readFileSync(path.join(RUNTIME_DIR, `${slug}.js`), "utf8");
      expect(code, `${slug} host scroller`).toContain(".page-wrapper");
    }

    const fleckCode = fs.readFileSync(path.join(RUNTIME_DIR, "fleck.js"), "utf8");
    expect(fleckCode).toContain(".ol-fleck");

    const latahCode = fs.readFileSync(path.join(RUNTIME_DIR, "latahbootworks.js"), "utf8");
    expect(latahCode).toContain("latah-main");
    expect(latahCode).toContain("ol-latahbootworks-portal");

    const baroCode = fs.readFileSync(path.join(RUNTIME_DIR, "baro.js"), "utf8");
    expect(baroCode).toContain(".ol-baro");

    const voxvaultCode = fs.readFileSync(path.join(RUNTIME_DIR, "voxvault.js"), "utf8");
    expect(voxvaultCode).toContain("Copy failed");
    expect(voxvaultCode).toContain(".vv-body");
  });
});
