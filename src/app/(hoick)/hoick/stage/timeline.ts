/** The scroll story. One unit is one screen of scrolling. Everything on screen is a function of it. */
export const AT = {
  /** The camera leaves the front garden and climbs over the roof. */
  climb: 0.75,
  /** The cut goes down through the house and stops at the height where floor plans are drawn. */
  cut: 1.0,
  plan: 2.3,
  /** The rest of the house goes, and only the plan is left, as string on the lawn. */
  clear: 3.05,
  strings: 3.45,
  build: 3.95,
  choose: 7.0,
  evening: 8.7,
  walk: 9.9,
  out: 15.9,
  end: 17.3,
} as const;
export const LENGTH = 17.8;

/** Height of the cut for the plan, a little above the window sills. */
export const PLAN_CUT = 1.62;
export const FINISHED = 11;

export const clamp = (x: number, lo = 0, hi = 1) => Math.min(Math.max(x, lo), hi);
export const ramp = (u: number, a: number, b: number) => clamp((u - a) / (b - a));
export const smooth = (x: number) => x * x * (3 - 2 * x);
export const ease = (u: number, a: number, b: number) => smooth(ramp(u, a, b));
/** 0, then 1 between b and c, then 0 again. */
export const show = (u: number, a: number, b: number, c: number, d: number) => Math.min(ease(u, a, b), 1 - ease(u, c, d));

export type Moment = {
  clock: number;
  cut: number;
  strings: number;
  time: number;
  inside: number;
  door: number;
  balcony: number;
  title: number;
  plan: number;
  build: number;
  choose: number;
  evening: number;
  walk: number;
  finale: number;
  dock: number;
  handle: number;
  /** How much the visitor may turn the house here. */
  free: number;
};

export function momentAt(u: number): Moment {
  const clock = u < AT.clear ? FINISHED : u < AT.strings ? FINISHED - ramp(u, AT.clear, AT.strings) * 2.6 : u < AT.build ? ramp(u, AT.strings, AT.build) * 0.5 : u < AT.choose ? 0.5 + ramp(u, AT.build, AT.choose - 0.25) * 9.7 : FINISHED;
  const cut = u < AT.cut || u >= AT.strings ? 99 : u < AT.plan ? 10.6 - ease(u, AT.cut, AT.plan - 0.1) * (10.6 - PLAN_CUT) : PLAN_CUT - ease(u, AT.clear, AT.strings - 0.02) * (PLAN_CUT + 0.1);
  // Morning, one long afternoon, an evening indoors, and the next sunrise.
  const time = 9.4 + ease(u, AT.build, AT.choose) * 1.1 + ease(u, AT.evening, AT.walk - 0.15) * 9.6 + ease(u, AT.walk + 0.4, AT.out - 1.8) * 2.7 + ease(u, AT.out - 1.8, AT.out - 0.15) * 6.95 + ease(u, AT.out - 0.15, AT.end) * 1.5;
  return {
    clock,
    cut,
    strings: u >= AT.strings - 0.3 && u < AT.build + 2 ? 1 : 0,
    time,
    inside: ease(u, AT.walk + 0.8, AT.walk + 1.15) * (1 - ease(u, AT.out - 0.35, AT.out + 0.15)),
    door: ease(u, AT.walk + 0.3, AT.walk + 0.74) * (1 - ease(u, AT.walk + 1.9, AT.walk + 2.3)),
    balcony: ease(u, AT.out - 0.95, AT.out - 0.45),
    title: 1 - ease(u, 0.12, 0.8),
    plan: show(u, AT.plan - 0.2, AT.plan + 0.05, AT.clear - 0.1, AT.clear + 0.15),
    build: show(u, AT.strings - 0.1, AT.strings + 0.1, AT.choose - 0.35, AT.choose - 0.1),
    choose: show(u, AT.choose, AT.choose + 0.25, AT.evening - 0.25, AT.evening),
    evening: show(u, AT.evening + 0.1, AT.evening + 0.4, AT.walk - 0.1, AT.walk + 0.1),
    walk: show(u, AT.walk + 0.95, AT.walk + 1.15, AT.out - 0.6, AT.out - 0.4),
    finale: ease(u, AT.end - 0.4, AT.end - 0.1),
    dock: show(u, AT.choose + 0.05, AT.choose + 0.35, AT.walk - 0.15, AT.walk + 0.1),
    handle: Math.max(1 - ease(u, 0.3, 0.7), show(u, AT.choose, AT.choose + 0.2, AT.walk - 0.3, AT.walk - 0.05)),
    free: Math.max(1 - ease(u, 0.3, AT.climb), show(u, AT.choose - 0.2, AT.choose, AT.walk - 0.2, AT.walk + 0.1), ease(u, AT.end - 0.5, AT.end - 0.1)),
  };
}
