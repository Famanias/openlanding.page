import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { VENDOR_CHUNKS } from "./shopify-runtime/build-vendors";
import type { ShopifyRuntimeManifestFile } from "./build-shopify-runtimes";

const RUNTIME_DIR = path.join(process.cwd(), "public", "copy", "shopify-runtime");

describe("compiled shopify 1:1 runtimes", () => {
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
  });
});
