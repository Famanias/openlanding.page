/** The whole ride as a pure function of scroll. One unit is one screen height. */
export const RIDE_LENGTH = 7.6;

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const span = (u: number, from: number, to: number) => clamp01((u - from) / (to - from));
export const smooth = (t: number) => t * t * (3 - 2 * t);
/** Multiplies instead of adding, so a zoom feels like constant speed. */
export const travel = (from: number, to: number, t: number) => from * (to / from) ** t;

/** The brushes close, scrub in the middle, then part and take the foam with them. */
const CLOSE: [number, number] = [3.35, 4.0];
const PART: [number, number] = [4.35, 5.2];
/** The view outside only ever changes while foam or glare hides it. */
export const CUT_TO_TUNNEL = 3.05;
export const CUT_TO_ROAD = 6.55;

export type Ride = {
  world: 0 | 1 | 2;
  zoom: number;
  /** 0 bone dry dust, 1 rinsed off */
  soak: number;
  /** 0 none, 1 the whole glass */
  foam: number;
  /** Distance of each brush from the middle, in half screens. 0 is touching. */
  gap: number;
  brushes: boolean;
  /** 0 or 1: foam between the brushes has been wiped */
  wiped: number;
  rinse: number;
  drops: number;
  dry: number;
  flash: number;
  /** Colour of the light inside the car */
  cabin: [number, number, number];
  busy: boolean;
};

export function rideAt(u: number): Ride {
  const world = u < CUT_TO_TUNNEL ? 0 : u < CUT_TO_ROAD ? 1 : 2;
  const zoom =
    world === 0 ? travel(1.08, 2.5, smooth(span(u, 0, 2.9))) : world === 1 ? travel(1.04, 3.1, span(u, 3.9, CUT_TO_ROAD)) : travel(1.16, 1.02, smooth(span(u, CUT_TO_ROAD, RIDE_LENGTH)));
  const closing = smooth(span(u, ...CLOSE));
  const parting = smooth(span(u, ...PART));
  const foam = u < PART[1] + 0.9 ? span(u, 1.75, 2.85) : 0;
  const inside = smooth(span(u, 1.7, 2.7)) * (1 - smooth(span(u, 5.6, CUT_TO_ROAD)));
  const pink = smooth(span(u, 2, 2.8)) * (1 - parting);
  const flash = u < CUT_TO_ROAD ? smooth(span(u, 6.1, CUT_TO_ROAD - 0.02)) : 1 - smooth(span(u, CUT_TO_ROAD + 0.02, 7.05));
  return {
    world,
    zoom,
    soak: span(u, 0.75, 2.1),
    foam,
    gap: parting > 0 ? lerp(0.12, 1.9, parting) : lerp(1.9, 0.12, closing),
    brushes: u > CLOSE[0] && u < PART[1],
    wiped: u >= PART[0] ? 1 : 0,
    rinse: smooth(span(u, 4.7, 5.2)) * (1 - smooth(span(u, 5.7, 6.2))) + smooth(span(u, 0.8, 1.2)) * (1 - smooth(span(u, 2.2, 2.8))) * 0.55,
    drops: Math.max(smooth(span(u, 0.75, 1.3)) * (u < CUT_TO_TUNNEL ? 1 : 0), u >= CUT_TO_TUNNEL ? 1 - smooth(span(u, 6.0, 7.0)) : 0),
    dry: smooth(span(u, 5.8, 6.3)),
    flash,
    cabin: [lerp(lerp(1.14, 0.62, inside), 0.98, pink), lerp(lerp(1.12, 0.68, inside), 0.66, pink), lerp(lerp(1.08, 0.72, inside), 0.74, pink)],
    busy: u > 0.7 && u < 7.1,
  };
}

/** How the photograph outside is laid over the glass: uv = p * [sx, sy] + [ox, oy]. */
export function cover(imageAspect: number, stageAspect: number, zoom: number, focus: [number, number], anchor: [number, number]): [number, number, number, number] {
  const sx = (stageAspect > imageAspect ? 1 : stageAspect / imageAspect) / zoom;
  const sy = (stageAspect > imageAspect ? imageAspect / stageAspect : 1) / zoom;
  const place = (f: number, a: number, s: number) => Math.min(1 - s, Math.max(0, f - a * s));
  return [sx, sy, place(focus[0], anchor[0], sx), place(focus[1], anchor[1], sy)];
}

export type Caption = "windows" | "neutral" | "breathe" | "squeaky";
export function captionAt(u: number): Caption | null {
  if (u > 0.85 && u < 1.75) return "windows";
  if (u > 2.6 && u < 3.75) return "neutral";
  if (u > 5.0 && u < 5.95) return "breathe";
  if (u > 6.85) return "squeaky";
  return null;
}
