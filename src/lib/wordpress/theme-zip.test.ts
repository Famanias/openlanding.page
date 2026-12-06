import fs from "node:fs";
import path from "node:path";
import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import { TEMPLATES } from "../../app/(index)/data/templates";
import { loadOrBuildWebflowManifest } from "../mcp/openlanding-mcp";
import { buildWebflowManifest } from "../webflow/manifest";
import { buildWordPressManifest } from "./manifest";
import {
  MAX_SCREENSHOT_BYTES,
  buildWordPressThemeFiles,
  buildWordPressThemeZip,
  escapeDocblockValue,
  escapeHtmlText,
  escapePhpSingleQuoted,
  serializeWpBlockAttrs,
} from "./theme-zip";

describe("WordPress Block Theme zip builder", () => {
  it("escapes adversarial characters in PHP strings, docblocks, HTML, and Gutenberg block JSON", () => {
    const evil = `O'Brien */ <?php echo 'pwn'; ?> --> <script>alert(1)</script>\r\nnext`;
    const phpEscaped = escapePhpSingleQuoted(evil);
    expect(phpEscaped).toContain("\\'");
    expect(phpEscaped).not.toContain("?>");

    const docEscaped = escapeDocblockValue(evil);
    expect(docEscaped).not.toContain("*/");
    expect(docEscaped).not.toContain("<?");
    expect(docEscaped).not.toContain("?>");
    expect(docEscaped).not.toMatch(/[\r\n]/);

    const htmlEscaped = escapeHtmlText(evil);
    expect(htmlEscaped).not.toContain("<script>");
    expect(htmlEscaped).not.toContain("<?");
    expect(htmlEscaped).not.toContain("?>");

    const blockAttrs = serializeWpBlockAttrs({ className: "a-->b", note: "<?php" });
    expect(blockAttrs).not.toContain("--");
    expect(blockAttrs).not.toContain("<?");
    expect(JSON.parse(blockAttrs)).toEqual({ className: "a-->b", note: "<?php" });
  });

  it("builds a complete, unzippable WordPress Block Theme with bundled Elementor JSON and screenshot", async () => {
    const wp = buildWordPressManifest(
      buildWebflowManifest({
        template: {
          slug: "calder",
          title: "CALDER & ROWE's */ <?php ?>",
          industry: "Law & Advisory",
          description: "Firm's brief --> test",
          stack: "Next.js 16 · Lenis",
          hasDownload: true,
          promptMarkdown: "1. **Hero Brief** — Lead */ <?php --> <script> copy.\n2. **Pinned Track** — Pinned scroll-scrub stage.",
        },
        palette: ["#070C17", "#F5F0E4"],
        dependencies: ["lenis"],
        cssSources: [`:root { --color-ink: #070C17; } .hero { background: url("data:image/png;base64,AAAA"); }`],
        layoutSource: `import { Instrument_Serif } from "next/font/google";`,
      }),
    );

    const fakeScreenshot = new Uint8Array([0x52, 0x49, 0x46, 0x46]);
    const zipBytes = await buildWordPressThemeZip(wp, { screenshotBytes: fakeScreenshot });
    expect(zipBytes.byteLength).toBeGreaterThan(500);
    expect(zipBytes.byteLength).toBeLessThan(500 * 1024);

    const zip = await JSZip.loadAsync(zipBytes);
    const names = Object.keys(zip.files);
    const root = "openlanding-calder/";
    expect(names.every((name) => name.startsWith(root))).toBe(true);
    for (const required of [
      `${root}style.css`,
      `${root}theme.json`,
      `${root}functions.php`,
      `${root}templates/index.html`,
      `${root}templates/front-page.html`,
      `${root}parts/header.html`,
      `${root}parts/footer.html`,
      `${root}patterns/section-1.php`,
      `${root}patterns/section-2.php`,
      `${root}assets/template.css`,
      `${root}assets/runtime.js`,
      `${root}elementor/calder-elementor.json`,
      `${root}screenshot.webp`,
      `${root}README.md`,
    ]) {
      expect(zip.file(required), required).not.toBeNull();
    }

    const themeJson = JSON.parse(await zip.file(`${root}theme.json`)!.async("string"));
    expect(themeJson.version).toBe(3);

    const elementor = JSON.parse(await zip.file(`${root}elementor/calder-elementor.json`)!.async("string"));
    expect(elementor.version).toBe("0.4");

    const pattern1 = await zip.file(`${root}patterns/section-1.php`)!.async("string");
    expect(pattern1.startsWith("<?php")).toBe(true);
    expect(pattern1.indexOf("<?php", 5)).toBe(-1);
    expect(pattern1).toContain("Slug: openlanding-calder/section-1");
    expect((pattern1.slice(0, pattern1.indexOf("?>")).match(/\*\//g) ?? []).length).toBe(1);
    expect(pattern1).toContain('class="wp-block-group');
    expect(pattern1).toContain('class="wp-block-heading"');
    expect(pattern1).toContain('class="wp-block-buttons"');

    const indexHtml = await zip.file(`${root}templates/index.html`)!.async("string");
    expect(indexHtml).toContain('<!-- wp:group {"anchor":"content","tagName":"main","layout":{"type":"default"}} -->');
    expect(indexHtml).toContain('<main class="wp-block-group" id="content">');

    const customTargetWp = {
      ...wp,
      sections: wp.sections.map((s, idx) => (idx === 1 ? { ...s, id: "custom-next-section" } : s)),
    };
    const customFiles = buildWordPressThemeFiles(customTargetWp);
    expect(customFiles["openlanding-calder/patterns/section-1.php"]).toContain('href="#custom-next-section"');

    const pattern2 = await zip.file(`${root}patterns/section-2.php`)!.async("string");
    expect(pattern2).toContain("<!-- wp:html -->");
    expect(pattern2).toContain('class="olp-embed-stage"');

    const css = await zip.file(`${root}assets/template.css`)!.async("string");
    expect(css).not.toContain("data:image/png;base64");

    const functionsPhp = await zip.file(`${root}functions.php`)!.async("string");
    expect(functionsPhp).toContain("add_action( 'init'");
    expect(functionsPhp).toContain("add_action( 'wp_enqueue_scripts'");
    expect(functionsPhp).toContain("wp_enqueue_style");
    expect(functionsPhp).toContain("wp_enqueue_script");
    expect(functionsPhp).toContain("script_loader_tag");
  });

  it("omits screenshot.webp when missing or > 250 KB, and keeps all 122 real zips (with screenshots) under 500 KB with zero data: URLs", async () => {
    const sampleWp = buildWordPressManifest(loadOrBuildWebflowManifest("calder")!);
    expect(buildWordPressThemeFiles(sampleWp)["openlanding-calder/screenshot.webp"]).toBeUndefined();
    expect(
      buildWordPressThemeFiles(sampleWp, { screenshotBytes: new Uint8Array(0) })[
        "openlanding-calder/screenshot.webp"
      ],
    ).toBeUndefined();
    expect(
      buildWordPressThemeFiles(sampleWp, { screenshotBytes: new Uint8Array(MAX_SCREENSHOT_BYTES + 1) })[
        "openlanding-calder/screenshot.webp"
      ],
    ).toBeUndefined();

    for (const t of TEMPLATES) {
      const webflow = loadOrBuildWebflowManifest(t.slug)!;
      const wp = buildWordPressManifest(webflow);
      const screenshotPath = path.join(process.cwd(), "public", "gallery", `${t.slug}.webp`);
      const screenshotBytes = fs.existsSync(screenshotPath) ? new Uint8Array(fs.readFileSync(screenshotPath)) : undefined;
      const files = buildWordPressThemeFiles(wp, { screenshotBytes });
      expect(files[`openlanding-${t.slug}/screenshot.webp`], t.slug).toBeDefined();
      for (const [filePath, content] of Object.entries(files)) {
        const str = typeof content === "string" ? content : "";
        expect(str, filePath).not.toContain("data:image/");
        expect(str, filePath).not.toContain("data:font/");
      }
      const zipBytes = await buildWordPressThemeZip(wp, { screenshotBytes });
      expect(zipBytes.byteLength, t.slug).toBeLessThan(500 * 1024);
    }
  }, 15_000);
});
