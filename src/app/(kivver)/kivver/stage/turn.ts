/** Angles of a patch in the hand. It never faces the reader quite squarely, so the house keeps its depth. */
export const FRONT = -0.42;
export const BACK = Math.PI;

export const showsBack = (angle: number) => Math.cos(angle) < 0;

/** The nearest angle at which one of the two sides can be read. With `back` given, the nearest for that side. */
export function settle(angle: number, back?: boolean) {
  const full = Math.PI * 2;
  const near = (side: number) => side + Math.round((angle - side) / full) * full;
  const f = near(FRONT), b = near(BACK);
  if (back !== undefined) return back ? b : f;
  return Math.abs(angle - f) < Math.abs(angle - b) ? f : b;
}
