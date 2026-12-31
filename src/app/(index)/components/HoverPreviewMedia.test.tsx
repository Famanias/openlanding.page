import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { TEMPLATES } from "../data/templates";
import { PREVIEW_VIDEO_BASE_URL, getPreviewVideoUrl } from "../data/preview-videos";
import { CategoryHubContent } from "../landing-page-templates/category/[id]/hub-content";
import IndexPage from "../page";
import { TemplateCard } from "./TemplateCard";
import {
  HOVER_INTENT_MS,
  HoverPreviewMedia,
  canPlayHoverVideo,
  isPermanentVideoError,
} from "./HoverPreviewMedia";

function fakeWindow(matches: Record<string, boolean>): Pick<Window, "matchMedia"> {
  return {
    matchMedia: (query: string) =>
      ({
        matches: Boolean(matches[query]),
        media: query,
      }) as MediaQueryList,
  };
}

describe("HoverPreviewMedia", () => {
  it("exports HOVER_INTENT_MS = 180 and renders static img with exact attribute order and zero <video> on SSR", () => {
    expect(HOVER_INTENT_MS).toBe(180);
    const html = renderToStaticMarkup(
      <HoverPreviewMedia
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
    expect(html).toContain('class="hover-preview-media"');
    expect(html).toMatch(/<img[^>]*width="1600"[^>]*height="900"[^>]*class="hub-card-img"/);
    expect(html).toContain('loading="eager"');
    expect(html).toMatch(/fetchpriority="high"/i);
  });

  it("gates playback behind desktop fine-pointer hover and non-reduced motion", () => {
    expect(
      canPlayHoverVideo(
        fakeWindow({
          "(hover: hover) and (pointer: fine)": true,
          "(prefers-reduced-motion: reduce)": false,
        }),
      ),
    ).toBe(true);

    expect(
      canPlayHoverVideo(
        fakeWindow({
          "(hover: hover) and (pointer: fine)": true,
          "(prefers-reduced-motion: reduce)": true,
        }),
      ),
    ).toBe(false);

    expect(
      canPlayHoverVideo(
        fakeWindow({
          "(hover: hover) and (pointer: fine)": false,
          "(prefers-reduced-motion: reduce)": false,
        }),
      ),
    ).toBe(false);

    expect(canPlayHoverVideo({} as Pick<Window, "matchMedia">)).toBe(false);
  });

  it("treats AbortError and NotAllowedError as transient, and decode/unsupported errors as permanent", () => {
    expect(isPermanentVideoError(new DOMException("aborted", "AbortError"))).toBe(false);
    expect(isPermanentVideoError(new DOMException("autoplay blocked", "NotAllowedError"))).toBe(false);
    expect(isPermanentVideoError(new DOMException("unsupported", "NotSupportedError"))).toBe(true);
    expect(isPermanentVideoError(new Error("decode failure"))).toBe(true);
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
    expect(cardHtml).toContain('class="hover-preview-media"');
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
