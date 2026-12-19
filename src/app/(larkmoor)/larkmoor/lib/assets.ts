import fs from 'node:fs';
import path from 'node:path';

export interface AssetAvailability {
  images: Record<string, string>;
  videos: Record<string, string>;
}

const IMAGE_FILES = [
  'hero-fairway.png',
  'format-tournament.png',
  'format-private.png',
  'format-casual.png',
  'hole-04-cliff.png',
  'hole-11-dune.png',
  'hole-18-green.png',
  'amenity-clubhouse.png',
  'amenity-caddie.png',
  'amenity-range.png',
  'amenity-terrace.png',
  'gallery-dawn-mist.png',
  'gallery-bunker-detail.png',
  'gallery-tee-shot.png',
  'gallery-clubhouse-dusk.png',
  'inquire-gate.png',
] as const;

const AISTUDIO_ASSET_PATHS: Partial<Record<(typeof IMAGE_FILES)[number], string>> = {
  'hero-fairway.png': '/templates/larkmoor/aistudio/hero-fairway_2fb2bea0.png',
  'format-tournament.png': '/templates/larkmoor/aistudio/format-tournament_5b21acde.png',
  'format-private.png': '/templates/larkmoor/aistudio/format-private_3e397b8d.png',
  'format-casual.png': '/templates/larkmoor/aistudio/format-casual_77e38a7c.png',
  'hole-04-cliff.png': '/templates/larkmoor/aistudio/hole-04-cliff_e82cfa61.png',
  'hole-11-dune.png': '/templates/larkmoor/aistudio/hole-11-dune_c16b581d.png',
  'hole-18-green.png': '/templates/larkmoor/aistudio/hole-18-green_636d80fb.png',
  'amenity-clubhouse.png': '/templates/larkmoor/aistudio/amenity-clubhouse_7e983a8f.png',
  'amenity-caddie.png': '/templates/larkmoor/aistudio/amenity-caddie_1e4143ea.png',
  'amenity-range.png': '/templates/larkmoor/aistudio/amenity-range_86f26313.png',
  'amenity-terrace.png': '/templates/larkmoor/aistudio/amenity-terrace_c9d7aab5.png',
  'gallery-dawn-mist.png': '/templates/larkmoor/aistudio/gallery-dawn-mist_beed4378.png',
  'gallery-bunker-detail.png': '/templates/larkmoor/aistudio/gallery-bunker-detail_ada1fd01.png',
  'gallery-tee-shot.png': '/templates/larkmoor/aistudio/gallery-tee-shot_68a27b5d.png',
  'gallery-clubhouse-dusk.png': '/templates/larkmoor/aistudio/gallery-clubhouse-dusk_c0cdf6a4.png',
  'inquire-gate.png': '/templates/larkmoor/aistudio/inquire-gate_1333c989.png',
};

const VIDEO_FILES = [
  'clips/hero-dawn-loop.mp4',
  'clips/course-flyover.mp4',
  'clips/social-reel-vertical.mp4',
] as const;

/**
 * Inspects public/assets on the server so that:
 * - Any asset dropped into public/templates/larkmoor/<filename> (or mapped in public/templates/larkmoor/aistudio/)
 *   automatically renders as a real image/video.
 * - Missing assets render styled architectural placeholders without triggering browser 404 console errors.
 */
export function resolveAvailableAssets(): AssetAvailability {
  const publicDir = path.join(process.cwd(), 'public');
  const images: Record<string, string> = {};
  const videos: Record<string, string> = {};

  for (const filename of IMAGE_FILES) {
    const primaryDisk = path.join(publicDir, 'assets', filename);
    const incomingDisk = path.join(publicDir, 'assets', 'incoming', 'larkmoor', filename);
    const studioRel = AISTUDIO_ASSET_PATHS[filename];
    const studioDisk = studioRel ? path.join(publicDir, studioRel.replace(/^\//, '')) : null;

    if (fs.existsSync(primaryDisk)) {
      images[filename] = `/templates/larkmoor/${filename}`;
    } else if (studioRel && studioDisk && fs.existsSync(studioDisk)) {
      images[filename] = studioRel;
    } else if (fs.existsSync(incomingDisk)) {
      images[filename] = `/templates/larkmoor/incoming/larkmoor/${filename}`;
    }
  }

  for (const relPath of VIDEO_FILES) {
    const primaryDisk = path.join(publicDir, 'assets', relPath);
    const rootDisk = path.join(publicDir, relPath);
    if (fs.existsSync(primaryDisk)) {
      videos[relPath] = `/templates/larkmoor/${relPath}`;
    } else if (fs.existsSync(rootDisk)) {
      videos[relPath] = `/${relPath}`;
    }
  }

  return { images, videos };
}
