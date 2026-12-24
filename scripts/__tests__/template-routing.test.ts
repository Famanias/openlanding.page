import { existsSync, readdirSync } from "node:fs";
import { getPathMatch } from "next/dist/shared/lib/router/utils/path-match";
import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import { RAW_TEMPLATES } from "../../src/app/(index)/data/templates";
import { createTemplateRouting, templatePath } from "../../src/lib/template-routing";

/** Removed duplicates that kept their file name: [old folder, kept folder, files]. */
const MOVED_FOLDERS: [string, string, string[]][] = [
  ["/templates/lumen/glass", "/assets/glass", [
    "caustic-window.png",
    "frosted-fold.png",
    "glass-strata.png",
    "liquid-lens.png",
    "opal-ribbon.png",
    "refractive-halo.png",
  ]],
  ["/templates/poppypatch/cutouts", "/templates/poppypatch", [
    "cutout-coral-oysters.png",
    "cutout-cream-mushrooms.png",
    "cutout-gardener.png",
    "cutout-lilac-mushrooms.png",
    "cutout-lower-coral.png",
    "cutout-side-oysters.png",
    "hero-kit-main.png",
    "kit-kitchen-garden.png",
    "kit-oyster-party.png",
    "logo-mushroom.png",
    "stamp-grow-happy.png",
  ]],
  ["/templates/riff/chemistry", "/assets/riff/chemistry", [
    "riff-mc-01-favorite-records.webp",
    "riff-mc-02-concert-energy.webp",
    "riff-mc-03-late-night-playlist.webp",
  ]],
  ["/templates/riff/ephemera", "/assets/riff/ephemera", [
    "riff-sc-support-01-flyer-culture.webp",
    "riff-sc-support-02-ticket-ephemera.webp",
    "riff-sc-support-03-scene-photo.webp",
  ]],
  ["/templates/riff/gatefolds", "/assets/riff/gatefolds", [
    "riff-sc-open-01-midnight-static.webp",
    "riff-sc-open-02-after-the-encore.webp",
    "riff-sc-open-03-songs-to-walk-home-to.webp",
    "riff-sc-open-04-basement-show-memories.webp",
  ]],
  ["/templates/riff/phones", "/assets/riff/phones", [
    "riff-hm-00-music-identity.webp",
    "riff-hm-01-drop-favorites.webp",
    "riff-hm-02-find-overlap.webp",
    "riff-hm-03-start-conversation.webp",
    "riff-tm-01-high-overlap.webp",
    "riff-tm-02-medium-overlap.webp",
    "riff-tm-03-low-overlap.webp",
    "riff-tm-04-conversation-focus.webp",
  ]],
  ["/templates/riff/sleeves", "/assets/riff/sleeves", [
    "riff-sc-01-midnight-static.webp",
    "riff-sc-02-after-the-encore.webp",
    "riff-sc-03-songs-to-walk-home-to.webp",
    "riff-sc-04-basement-show-memories.webp",
    "riff-sc-05-cathode-ray-lullabies.webp",
    "riff-sc-06-rain-on-the-amp-case.webp",
  ]],
];
/** Removed duplicates whose kept copy has another name or folder. */
const MOVED_FILES: [string, string][] = [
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
];
const MOVED_MEDIA = [
  ...MOVED_FOLDERS.flatMap(([from, to, files]) => files.map((file): [string, string] => [`${from}/${file}`, `${to}/${file}`])),
  ...MOVED_FILES,
];

describe("template URL routing", () => {
  it("constructs the public path", () => {
    expect(templatePath("volume-zero")).toBe("/templates/volume-zero");
  });

  it("mounts registered and future templates without duplicate rules", () => {
    const rules = createTemplateRouting(["orrery", "future-widget", "orrery"]);
    expect(rules.redirects).toContainEqual({ source: "/orrery/:path*", destination: "/templates/orrery/:path*", permanent: true });
    expect(rules.rewrites).toEqual([
      { source: "/templates/orrery/:path*", destination: "/orrery/:path*" },
      { source: "/templates/future-widget/:path*", destination: "/future-widget/:path*" },
    ]);
    expect(rules.redirects.filter(rule => rule.source === "/orrery/:path*")).toHaveLength(1);
  });

  it("retains unavailable registrations without enabling their content", () => {
    expect(createTemplateRouting(["retired-template"]).rewrites).toContainEqual({
      source: "/templates/retired-template/:path*", destination: "/retired-template/:path*",
    });
  });

  it.each([
    ["kinetix", "synapxe"], ["cyberpunk", "synapxe"], ["cairn", "keytu"],
  ])("redirects %s aliases directly to %s", (alias, slug) => {
    const { redirects } = createTemplateRouting(["synapxe", "keytu"]);
    for (const prefix of ["", "/templates"]) {
      expect(redirects).toContainEqual({
        source: `${prefix}/${alias}/:path*`, destination: `/templates/${slug}/:path*`, permanent: true,
      });
    }
  });

  it("derives config routes from raw registrations after public files", async () => {
    const rules = createTemplateRouting(RAW_TEMPLATES.map(template => template.slug));
    const redirects = await nextConfig.redirects!();
    expect(redirects[0]).toEqual({
      source: "/:path*",
      has: [{ type: "host", value: "openlanding\\.page" }],
      destination: "https://www.openlanding.page/:path*",
      permanent: true,
    });
    expect(redirects.slice(1)).toEqual([
      { source: "/templates", destination: "/landing-page-templates", permanent: true },
      { source: "/templates/forum/forum/:file", destination: "/templates/forum/:file", permanent: true },
      { source: "/templates/orbitbeyond/orbit-beyond/:file", destination: "/templates/orbitbeyond/:file", permanent: true },
      ...MOVED_FILES.map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: "/templates/lumen/glass/:file", destination: "/assets/glass/:file", permanent: true },
      { source: "/templates/poppypatch/cutouts/:file", destination: "/templates/poppypatch/:file", permanent: true },
      { source: "/templates/riff/:folder(chemistry|ephemera|gatefolds|phones|sleeves)/:file", destination: "/assets/riff/:folder/:file", permanent: true },
      ...rules.redirects,
    ]);
    expect(await nextConfig.rewrites!()).toEqual({ beforeFiles: [], afterFiles: rules.rewrites, fallback: [] });
    expect(rules.redirects.some(rule => ["/:slug", "/:path*"].includes(rule.source))).toBe(false);
  });

  it("sends all 81 removed media addresses straight to their kept files, and catches no existing file", async () => {
    // Everything but the www host rule, first match wins, as Next applies them.
    const rules = (await nextConfig.redirects!()).slice(1).map(({ source, destination }) => ({ match: getPathMatch(source, { strict: true }), destination }));
    const redirect = (url: string) => {
      for (const rule of rules) {
        const params = rule.match(url);
        if (params) return rule.destination.replace(/:(\w+)/g, (_, name: string) => params[name]);
      }
      return null;
    };
    expect(new Set(MOVED_MEDIA.map(([from]) => from)).size).toBe(81);
    expect(MOVED_MEDIA.map(([from]) => [from, redirect(from)])).toEqual(MOVED_MEDIA);
    expect(MOVED_MEDIA.filter(([, to]) => !existsSync(`public${to}`) || redirect(to) !== null)).toEqual([]);

    const media = ["assets", "templates"].flatMap(dir => readdirSync(`public/${dir}`, { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile())
      .map(entry => `${entry.parentPath}/${entry.name}`.replaceAll("\\", "/").replace(/^public/, "")));
    expect(media.length).toBeGreaterThan(1000);
    expect(media.filter(url => redirect(url) !== null)).toEqual([]);
  });

  it("configures apex host regex, download private headers, and OG noindex headers", async () => {
    const redirects = await nextConfig.redirects!();
    const apexRule = redirects[0] as { has?: Array<{ type: string; value: string }> };
    const hostRegex = new RegExp(`^${apexRule.has![0].value}$`);
    expect(hostRegex.test("openlanding.page")).toBe(true);
    expect(hostRegex.test("openlandingXpage")).toBe(false);
    expect(hostRegex.test("www.openlanding.page")).toBe(false);

    const headers = await nextConfig.headers!();
    const downloadsRule = headers.find(h => h.source === "/downloads/:path*");
    expect(downloadsRule?.headers).toContainEqual({ key: "x-robots-tag", value: "noindex, nofollow" });

    const ogRule = headers.find(h => h.source === "/:prefix+/:og(opengraph-image.*|twitter-image.*)");
    expect(ogRule).toEqual({
      source: "/:prefix+/:og(opengraph-image.*|twitter-image.*)",
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    });
    const ogRegex = /^\/.+\/(opengraph-image.*|twitter-image.*)$/;
    expect(ogRegex.test("/verane/opengraph-image-fk59ti")).toBe(true);
    expect(ogRegex.test("/templates/verane/opengraph-image-fk59ti")).toBe(true);
    expect(ogRegex.test("/opengraph-image")).toBe(false);
    expect(ogRegex.test("/templates/calder/preview-1600.webp")).toBe(false);
  });
});
