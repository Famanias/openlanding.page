import { PREVIEW_VIDEO_BASE_URL, PREVIEW_VIDEOS } from "./preview-videos.generated";

export { PREVIEW_VIDEO_BASE_URL, PREVIEW_VIDEOS };

export function getPreviewVideoUrl(slug: string): string | null {
  const version = Object.hasOwn(PREVIEW_VIDEOS, slug) ? PREVIEW_VIDEOS[slug] : undefined;
  if (!version) return null;
  return `${PREVIEW_VIDEO_BASE_URL}/videos/${slug}.mp4?v=${version}`;
}
