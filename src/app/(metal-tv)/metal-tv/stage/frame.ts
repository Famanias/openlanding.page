/** The screenshot of the player and the picture inside it, in pixels of the file. */
export const SHOT = { w: 1728, h: 1026 };
export const PICTURE = { x: 43.2, y: 64.8, w: 1231.2, h: 692.55 };

export type Box = { x: number; y: number; w: number; h: number };

/** Where the app window comes to rest on this screen. */
export function appBox(vw: number, vh: number): Box {
  const tall = vw / vh < 0.9;
  // On a phone the picture fills the width and the rest of the window runs off both sides.
  const w = tall ? ((vw * 0.945) / PICTURE.w) * SHOT.w : Math.min(1360, vw * 0.88, ((vh * 0.7) / SHOT.h) * SHOT.w);
  const h = (w / SHOT.w) * SHOT.h;
  return { x: tall ? vw / 2 - ((PICTURE.x + PICTURE.w / 2) * w) / SHOT.w : (vw - w) / 2, y: tall ? vh * 0.56 - h * 0.45 : vh * 0.95 - h, w, h };
}

/** The picture of the player inside a window that was drawn at `app`. */
export function pictureIn(app: Box): Box {
  const scale = app.w / SHOT.w;
  return { x: app.x + PICTURE.x * scale, y: app.y + PICTURE.y * scale, w: PICTURE.w * scale, h: PICTURE.h * scale };
}

/** The live picture while it shrinks from the whole screen (0) into the player (1). */
export function frameAt(k: number, vw: number, vh: number): Box {
  const end = pictureIn(appBox(vw, vh));
  const mix = (a: number, b: number) => a + (b - a) * k;
  return { x: mix(0, end.x), y: mix(0, end.y), w: mix(vw, end.w), h: mix(vh, end.h) };
}

/** How to move the resting app window so that its picture covers `frame`. */
export function appTransform(frame: Box, vw: number, vh: number): { x: number; y: number; scale: number } {
  const app = appBox(vw, vh);
  const hole = pictureIn(app);
  const scale = Math.max(frame.w / hole.w, frame.h / hole.h);
  return {
    x: frame.x + frame.w / 2 - (hole.x + hole.w / 2 - app.x) * scale,
    y: frame.y + frame.h / 2 - (hole.y + hole.h / 2 - app.y) * scale,
    scale,
  };
}
