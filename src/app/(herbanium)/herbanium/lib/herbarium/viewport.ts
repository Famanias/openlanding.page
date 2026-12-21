import { LOGICAL_HEIGHT, LOGICAL_WIDTH, ViewportTransform } from './types';

/**
 * Computes responsive uniform-scale cover transform mapping the 1600x900
 * logical cyanotype composition to any viewport without distorting plants
 * or exposing empty margins during stem sway.
 */
export function computeViewportTransform(
  viewportWidth: number,
  viewportHeight: number
): ViewportTransform {
  const safeW = Math.max(1, viewportWidth);
  const safeH = Math.max(1, viewportHeight);

  const logicalAspect = LOGICAL_WIDTH / LOGICAL_HEIGHT;
  const viewAspect = safeW / safeH;

  // Slight overscan ensures subtle sway near borders never exposes empty canvas edges
  const overscan = 1.015;
  const coverScale = Math.max(safeW / LOGICAL_WIDTH, safeH / LOGICAL_HEIGHT) * overscan;

  const drawnW = LOGICAL_WIDTH * coverScale;
  const drawnH = LOGICAL_HEIGHT * coverScale;

  // On widescreen/desktop, preserve upper-left negative space faithfully (centered horizontally).
  // On portrait/narrow screens, center gracefully over the Queen Anne's Lace & right hero ferns.
  const narrowBlend = Math.max(0, Math.min(1, (logicalAspect - viewAspect) / 1.1));
  const anchorX = 0.5 + narrowBlend * 0.15;

  // Keep bottom flora anchored slightly past the lower frame edge.
  const anchorY = 0.88;

  const offsetX = (safeW - drawnW) * anchorX;
  const offsetY = (safeH - drawnH) * anchorY;

  return {
    scale: coverScale,
    offsetX,
    offsetY,
    viewportWidth: safeW,
    viewportHeight: safeH,
  };
}
