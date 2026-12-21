import fs from 'node:fs';
import path from 'node:path';

const ALLOWED_EXTENSIONS = ['.webp', '.jpg', '.jpeg', '.png'];

/**
 * Discovers user-uploaded generated images inside public/templates/caleratileworks/images/
 * at render time on the server so missing images cleanly fall back to
 * inline SVG/canvas plates with zero 404 console errors.
 */
export function discoverUploadedMedia(): Record<string, string> {
  const imagesDir = path.join(process.cwd(), 'public', 'templates', 'caleratileworks', 'images');
  const map: Record<string, string> = {};

  if (!fs.existsSync(imagesDir)) {
    return map;
  }

  let entries: string[] = [];
  try {
    entries = fs.readdirSync(imagesDir);
  } catch {
    return map;
  }

  for (const file of entries) {
    const ext = path.extname(file).toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) continue;
    const baseId = path.basename(file, path.extname(file));
    if (!baseId) continue;

    // Prefer webp > jpg > jpeg > png if duplicates exist
    const existing = map[baseId];
    if (!existing) {
      map[baseId] = `/templates/caleratileworks/images/${file}`;
    } else {
      const existingExt = path.extname(existing).toLowerCase();
      if (ALLOWED_EXTENSIONS.indexOf(ext) < ALLOWED_EXTENSIONS.indexOf(existingExt)) {
        map[baseId] = `/templates/caleratileworks/images/${file}`;
      }
    }
  }

  return map;
}
