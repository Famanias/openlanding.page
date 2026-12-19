import { seededRandom } from '../utils/math';

let cachedPaperDataUrl: string | null = null;

/**
 * Generates a tileable 384x384 procedural cold-press watercolor paper grain
 * texture once on an offscreen canvas and returns it as a data URL so it can
 * be composited at zero per-frame Canvas 2D cost.
 */
export function getPaperGrainDataUrl(): string | null {
  if (cachedPaperDataUrl) return cachedPaperDataUrl;
  if (typeof document === 'undefined') return null;

  const size = 384;
  const offscreen = document.createElement('canvas');
  offscreen.width = size;
  offscreen.height = size;
  const octx = offscreen.getContext('2d');
  if (!octx) return null;

  octx.fillStyle = '#FAF4E8';
  octx.fillRect(0, 0, size, size);

  const imgData = octx.getImageData(0, 0, size, size);
  const data = imgData.data;
  const rand = seededRandom(42197);

  for (let y = 0; y < size; y++) {
    const rowWave = Math.sin((y / size) * Math.PI * 16) * 2.2;
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const colWave = Math.cos((x / size) * Math.PI * 12) * 1.8;
      const n = (rand() - 0.5) * 18 + rowWave + colWave;
      data[idx] = Math.min(255, Math.max(0, 248 + n));
      data[idx + 1] = Math.min(255, Math.max(0, 241 + n * 0.95));
      data[idx + 2] = Math.min(255, Math.max(0, 229 + n * 0.88));
      data[idx + 3] = 255;
    }
  }
  octx.putImageData(imgData, 0, 0);

  octx.lineCap = 'round';
  for (let i = 0; i < 160; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 4 + rand() * 14;
    const angle = rand() * Math.PI * 2;
    const dx = Math.cos(angle) * len;
    const dy = Math.sin(angle) * len;
    const isDark = rand() > 0.35;
    octx.strokeStyle = isDark
      ? 'rgba(138, 118, 96, 0.11)'
      : 'rgba(255, 252, 245, 0.24)';
    octx.lineWidth = 0.6 + rand() * 0.7;

    for (let ox = -1; ox <= 1; ox++) {
      for (let oy = -1; oy <= 1; oy++) {
        const sx = x + ox * size;
        const sy = y + oy * size;
        if (sx + len < 0 || sx - len > size || sy + len < 0 || sy - len > size) {
          continue;
        }
        octx.beginPath();
        octx.moveTo(sx, sy);
        octx.lineTo(sx + dx, sy + dy);
        octx.stroke();
      }
    }
  }

  cachedPaperDataUrl = offscreen.toDataURL('image/png');
  return cachedPaperDataUrl;
}
