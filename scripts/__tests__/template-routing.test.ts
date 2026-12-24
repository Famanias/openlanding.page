import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import { RAW_TEMPLATES } from "../../src/app/(index)/data/templates";
import { createTemplateRouting, templatePath } from "../../src/lib/template-routing";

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
      ...rules.redirects,
    ]);
    expect(await nextConfig.rewrites!()).toEqual({ beforeFiles: [], afterFiles: rules.rewrites, fallback: [] });
    expect(rules.redirects.some(rule => ["/:slug", "/:path*"].includes(rule.source))).toBe(false);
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
