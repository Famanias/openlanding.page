import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { TEMPLATES } from "../data/templates";
import { PREVIEW_VIDEO_BASE_URL, getPreviewVideoUrl } from "../data/preview-videos";
import { CategoryHubContent } from "../landing-page-templates/category/[id]/hub-content";
import IndexPage from "../page";
import { TemplateCard } from "./TemplateCard";
import { AutoplayPreviewMedia, canAutoplayPreview } from "./AutoplayPreviewMedia";

function fakeWindow(matches: Record<string, boolean>, saveData = false) {
  return {
    navigator: { connection: { saveData } },
    matchMedia: (query: string) =>
      ({
        matches: Boolean(matches[query]),
        media: query,
      }) as MediaQueryList,
  };
}

describe("AutoplayPreviewMedia", () => {
  it("renders static img with exact attribute order and zero <video> on SSR", () => {
    const html = renderToStaticMarkup(
      <AutoplayPreviewMedia
        videoUrl="https://previews.openlanding.page/videos/kivver.mp4?v=12345678"
        posterSrc="/gallery/kivver.webp"
        alt="Kivver preview"
        width={1600}
        height={900}
        loading="eager"
        fetchPriority="high"
        imgClassName="hub-card-img"
      />,
    );

    expect(html).not.toContain("<video");
    expect(html).toContain('class="autoplay-preview-media"');
    expect(html).toMatch(/<img[^>]*width="1600"[^>]*height="900"[^>]*class="hub-card-img"/);
    expect(html).toContain('loading="eager"');
    expect(html).toMatch(/fetchpriority="high"/i);
  });

  it("plays only on desktop fine pointers without reduced motion or data saver", () => {
    expect(
      canAutoplayPreview(
        fakeWindow({
          "(hover: hover) and (pointer: fine)": true,
          "(prefers-reduced-motion: reduce)": false,
        }),
      ),
    ).toBe(true);

    expect(
      canAutoplayPreview(
        fakeWindow({
          "(hover: hover) and (pointer: fine)": true,
          "(prefers-reduced-motion: reduce)": true,
        }),
      ),
    ).toBe(false);

    expect(
      canAutoplayPreview(
        fakeWindow({
          "(hover: hover) and (pointer: fine)": false,
          "(prefers-reduced-motion: reduce)": false,
        }),
      ),
    ).toBe(false);

    expect(
      canAutoplayPreview(
        fakeWindow(
          {
            "(hover: hover) and (pointer: fine)": true,
            "(prefers-reduced-motion: reduce)": false,
          },
          true,
        ),
      ),
    ).toBe(false);

    expect(canAutoplayPreview({} as Pick<Window, "matchMedia">)).toBe(false);
  });

  it("resolves preview video URLs safely and guards against prototype keys", async () => {
    expect(getPreviewVideoUrl("non-existent-slug")).toBeNull();
    expect(getPreviewVideoUrl("toString")).toBeNull();
    expect(getPreviewVideoUrl("constructor")).toBeNull();

    vi.resetModules();
    vi.doMock("../data/preview-videos.generated", () => ({
      PREVIEW_VIDEO_BASE_URL: "https://previews.openlanding.page",
      PREVIEW_VIDEOS: { kivver: "deadbeef" },
    }));
    const mod = await import("../data/preview-videos");
    expect(mod.getPreviewVideoUrl("kivver")).toBe(
      "https://previews.openlanding.page/videos/kivver.mp4?v=deadbeef",
    );
    expect(mod.getPreviewVideoUrl("toString")).toBeNull();
    vi.doUnmock("../data/preview-videos.generated");
    vi.resetModules();
  });

  it("keeps TemplateCard, CategoryHubContent, and IndexPage SSR free of <video> and emits dns-prefetch link", async () => {
    const kivver = TEMPLATES.find((t) => t.slug === "kivver")!;
    const cardHtml = renderToStaticMarkup(<TemplateCard template={kivver} isEager />);
    expect(cardHtml).not.toContain("<video");
    expect(cardHtml).toContain('class="autoplay-preview-media"');
    expect(cardHtml).toContain('class="template-image"');

    const hubHtml = renderToStaticMarkup(
      await CategoryHubContent({ params: Promise.resolve({ id: "3d" }) }),
    );
    expect(hubHtml).not.toContain("<video");
    expect(hubHtml).toMatch(/<img[^>]*width="1600"[^>]*height="900"[^>]*class="hub-card-img"/);
    expect(hubHtml).toContain(`<link rel="dns-prefetch" href="${PREVIEW_VIDEO_BASE_URL}"`);

    const indexHtml = renderToStaticMarkup(await IndexPage());
    expect(indexHtml).not.toContain("<video");
    expect(indexHtml).toContain(`<link rel="dns-prefetch" href="${PREVIEW_VIDEO_BASE_URL}"`);
  });
});
