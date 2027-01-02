import { PREVIEW_VIDEO_BASE_URL, PREVIEW_VIDEOS } from "./preview-videos.generated";

export { PREVIEW_VIDEO_BASE_URL, PREVIEW_VIDEOS };

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VERSION_RE = /^[a-f0-9]{8}$/;

/** The one place that names a video, for uploads, checks and card URLs. New content gets a new name. */
export function buildPreviewObjectKey(slug: string, version: string): string {
  if (!SLUG_RE.test(slug)) throw new Error(`Invalid preview video slug: "${slug}".`);
  if (!VERSION_RE.test(version)) throw new Error(`Invalid preview video version: "${version}".`);
  return `videos/${slug}.${version}.mp4`;
}

export function getPreviewVideoUrl(slug: string): string | null {
  const version = Object.hasOwn(PREVIEW_VIDEOS, slug) ? PREVIEW_VIDEOS[slug] : undefined;
  if (!version) return null;
  return `${PREVIEW_VIDEO_BASE_URL}/${buildPreviewObjectKey(slug, version)}`;
}
