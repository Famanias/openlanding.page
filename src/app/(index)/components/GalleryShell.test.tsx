import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { GalleryShell } from "./GalleryShell";
import { INITIAL_VISIBLE_TEMPLATES } from "./TemplateGallery";
import { TEMPLATES, toGalleryTemplate } from "../data/templates";
import { templatePath } from "../../../lib/template-routing";

const galleryTemplates = TEMPLATES.map(toGalleryTemplate);

describe("GalleryShell", () => {
  it("renders gallery section with id='gallery', screen-reader h2 heading, and accessibility label", () => {
    const html = renderToStaticMarkup(<GalleryShell templates={galleryTemplates} />);
    expect(html).toContain('id="gallery"');
    expect(html).toContain('aria-label="Template gallery"');
    expect(html).toContain('<h2 class="sr-only">Landing page template gallery</h2>');
  });

  it("renders FilterBar with category tabs and initial counts", () => {
    const html = renderToStaticMarkup(<GalleryShell templates={galleryTemplates} />);
    expect(html).toContain('role="tablist"');
    expect(html).toContain("All");
    expect(html).toContain("Studio");
    expect(html).toContain("3D");
    expect(html).toContain("Editorial");
    expect(html).toContain("Commerce");
    expect(html).toContain("Deck");
    expect(html).toContain(`Showing ${INITIAL_VISIBLE_TEMPLATES} of ${TEMPLATES.length} templates`);
  });

  it("renders the first 24 active template cards initially with Show all and directory links, excluding archived templates", () => {
    const html = renderToStaticMarkup(<GalleryShell templates={galleryTemplates} />);
    for (const template of TEMPLATES.slice(0, INITIAL_VISIBLE_TEMPLATES)) {
      expect(html, template.slug).toContain(`href="${templatePath(template.slug)}"`);
    }
    expect(html).toContain(`Show all ${TEMPLATES.length} templates`);
    expect(html).toContain('href="/landing-page-templates"');

    // Excluded / non-existent templates are not rendered in the gallery
    expect(html).not.toContain('href="/templates/morrow"');
    expect(html).not.toContain('href="/templates/sundial"');
    expect(html).not.toContain('href="/templates/lucentra"');
    expect(html).not.toContain('href="/templates/spaceedu"');
    expect(html).not.toContain('href="/templates/starlight"');
  });

  it("renders the first template card eagerly and the remaining initial 23 lazily", () => {
    const html = renderToStaticMarkup(<GalleryShell templates={galleryTemplates} />);
    const eagerCount = (html.match(/loading="eager"/g) || []).length;
    const lazyCount = (html.match(/loading="lazy"/g) || []).length;
    expect(eagerCount).toBe(1);
    expect(lazyCount).toBe(INITIAL_VISIBLE_TEMPLATES - 1);
  });

  it("renders responsive grid container with 5 columns on desktop", () => {
    const html = renderToStaticMarkup(<GalleryShell templates={galleryTemplates} />);
    expect(html).toContain("grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5");
  });

  it("strips promptMarkdown and editorial details from client props and keeps templates.ts out of homepage client imports", () => {
    expect("promptMarkdown" in galleryTemplates[0]).toBe(false);
    expect(galleryTemplates.every((t) => !("details" in t))).toBe(true);
    const clientFiles = [
      "Header.tsx",
      "GalleryShell.tsx",
      "TemplateGallery.tsx",
      "TemplateCard.tsx",
      "AutoplayPreviewMedia.tsx",
      "FilterBar.tsx",
      "McpSetupDialog.tsx",
      "useGalleryDownloads.ts",
      "useGalleryVotes.ts",
      "../data/filters.ts",
      "../data/preview-videos.ts",
      "detail/detail-content.ts",
    ];
    for (const rel of clientFiles) {
      const src = fs.readFileSync(path.resolve(import.meta.dirname, rel), "utf8");
      // Type-only imports are erased at build time; runtime imports of data/templates would bundle 468KB of promptMarkdown.
      expect(src).not.toMatch(/import\s+(?!type\b)[^;\n]*from\s+["'][^"']*\/data\/templates["']/);
    }
  });
});
