import fs from 'node:fs';
import path from 'node:path';
import {
  STUDIO_IMAGE_LIST,
  type StudioImageSlotId,
} from '../data/studioImages';

const SUPPORTED_EXTENSIONS = ['.webp', '.avif', '.jpg', '.jpeg', '.png'] as const;

export type LocalStudioImageOverrides = Partial<Record<StudioImageSlotId, string>>;

/**
 * Scans `public/templates/elevate/studio/` on the server and returns a map of any image
 * slots that have been dropped in locally. Supports numbered canonical file
 * stems (e.g. `01-hero-daylight-meadow.jpg` / `.png` / `.webp`) as well as
 * unnumbered slot-ID stems for backwards compatibility.
 */
export function getLocalStudioImageOverrides(
  studioAssetsDir: string = path.join(process.cwd(), 'public', 'assets', 'studio'),
): LocalStudioImageOverrides {
  const overrides: LocalStudioImageOverrides = {};

  if (!fs.existsSync(studioAssetsDir)) {
    return overrides;
  }

  let files: string[];
  try {
    files = fs.readdirSync(studioAssetsDir);
  } catch {
    return overrides;
  }

  const lowerToActual = new Map<string, string>();
  for (const file of files) {
    lowerToActual.set(file.toLowerCase(), file);
  }

  for (const asset of STUDIO_IMAGE_LIST) {
    const candidateStems = [asset.fileStem, asset.id];
    let matchedFile: string | undefined;

    for (const stem of candidateStems) {
      for (const ext of SUPPORTED_EXTENSIONS) {
        const hit = lowerToActual.get(`${stem}${ext}`.toLowerCase());
        if (hit) {
          matchedFile = hit;
          break;
        }
      }
      if (matchedFile) break;
    }

    if (matchedFile) {
      overrides[asset.id] = `/templates/elevate/studio/${matchedFile}`;
    }
  }

  return overrides;
}
