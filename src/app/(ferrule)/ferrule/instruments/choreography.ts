export type StageBeat = "sealed" | "uncap" | "inked" | "settled";

export interface ChapterFrame {
  /** Normalized progress within this single chapter [0, 1]. */
  local: number;
  /** Visible weight of the whole chapter [0, 1] for seamless cross-vertical transitions. */
  opacity: number;
  /** Vertical slide offset of the whole chapter in vh units. */
  layerShiftVh: number;
  /** Pen barrel horizontal translation (% of stage box width). */
  penX: number;
  /** Pen barrel vertical translation (% of stage box height). */
  penY: number;
  /** Pen barrel rotation in degrees (0 level → slight writing angle). */
  penRotateDeg: number;
  /** Subtle scale pulse during the uncap detent. */
  penScale: number;
  /** Cap horizontal slide rightwards (% of stage box width). */
  capSlideX: number;
  /** Cap vertical drop / park offset (% of stage box height). */
  capDropY: number;
  /** Cap fade after separating cleanly off the writing axis. */
  capOpacity: number;
  /** Drafting caliper line opacity [0, 1]. */
  caliperOpacity: number;
  /** Calligraphic ink stroke reveal progress [0, 1]. */
  inkProgress: number;
  /** Copy block reveal progress [0, 1]. */
  copyOpacity: number;
  /** Copy vertical lift in px. */
  copyLiftPx: number;
  /** Specular brass gleam sweep across the pen [0, 1]. */
  sheenX: number;
  /** Discrete state label published to the header pill. */
  beat: StageBeat;
}

export interface StageState {
  progress: number;
  chapterIndex: number;
  chapterFloat: number;
  beat: StageBeat;
  chapters: [ChapterFrame, ChapterFrame, ChapterFrame];
}

const CHAPTER_COUNT = 3;

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

function segment(value: number, start: number, end: number): number {
  if (end <= start) return value >= end ? 1 : 0;
  return clamp01((value - start) / (end - start));
}

function easeOutCubic(t: number): number {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Converts window scroll position into normalized [0, 1] progress across a pinned track. */
export function trackProgress(scrollY: number, trackTop: number, trackHeight: number, viewportHeight: number): number {
  const span = trackHeight - viewportHeight;
  if (span <= 0) return 0;
  return clamp01((scrollY - trackTop) / span);
}

/** Target scroll progress that lands cleanly inside a chapter's settled copy-visible beat. */
export function chapterAnchorProgress(chapterIndex: number): number {
  const clamped = Math.max(0, Math.min(CHAPTER_COUNT - 1, Math.round(chapterIndex)));
  const start = clamped / CHAPTER_COUNT;
  const span = 1 / CHAPTER_COUNT;
  return Number((start + span * 0.72).toFixed(4));
}

function computeChapter(globalProgress: number, index: number): ChapterFrame {
  const span = 1 / CHAPTER_COUNT;
  const start = index * span;
  const local = (globalProgress - start) / span;

  // Outside chapter window
  if (local < -0.18 || local > 1.18) {
    return {
      local: local < 0 ? 0 : 1,
      opacity: 0,
      layerShiftVh: local < 0 ? 18 : -18,
      penX: 0,
      penY: 0,
      penRotateDeg: 0,
      penScale: 0.96,
      capSlideX: 0,
      capDropY: 0,
      capOpacity: 0,
      caliperOpacity: 0,
      inkProgress: local > 1 ? 1 : 0,
      copyOpacity: 0,
      copyLiftPx: 20,
      sheenX: -40,
      beat: local < 0 ? "sealed" : "settled",
    };
  }

  // Incoming & outgoing vertical wipe transitions (chapters 0 starts open, 2 holds cleanly at bottom)
  const enterT = index === 0 ? 1 : easeInOutCubic(segment(local, -0.06, 0.1));
  const exitT = index === CHAPTER_COUNT - 1 ? 0 : easeInOutCubic(segment(local, 0.88, 1.06));
  const opacity = enterT * (1 - exitT);
  const layerShiftVh = lerp(index === 0 ? 0 : 16, 0, enterT) + lerp(0, -18, exitT);

  const clampedLocal = clamp01(local);

  // Beat 1 -> 2: Cap slides straight right off the nib along the horizontal barrel axis
  const uncapT = easeInOutCubic(segment(clampedLocal, 0.1, 0.4));
  // Beat 2 -> 3: Cap drops down gently as pen settles into a crisp poised writing pitch
  const parkT = easeInOutCubic(segment(clampedLocal, 0.34, 0.56));
  // Beat 3 -> 4: Live calligraphic ink ribbon flows out from the nib tip
  const inkT = easeOutCubic(segment(clampedLocal, 0.42, 0.78));
  // Beat 4: Copy & purchase controls settle smoothly at full AA legibility
  // Chapter 0 opens with copy already crisp at landing (opacity 1) so first paint is never empty
  const copyT =
    index === 0
      ? Math.max(1 - segment(clampedLocal, 0.0, 0.1) * 0.0, easeOutCubic(segment(clampedLocal, 0.0, 0.01)))
      : easeOutCubic(segment(clampedLocal, 0.18, 0.42));

  const sheenT = segment(clampedLocal, 0.14, 0.56);
  const sheenBell = Math.sin(sheenT * Math.PI);
  const caliperIn = easeOutCubic(segment(clampedLocal, 0.06, 0.22));
  const caliperOut = easeOutCubic(segment(clampedLocal, 0.44, 0.62));
  const caliperOpacity = caliperIn * (1 - caliperOut);

  const penX = lerp(2, 0, uncapT) + lerp(0, -3, inkT);
  const penY = lerp(0, -2.5, parkT) + lerp(0, -1.5, inkT);
  const penRotateDeg = lerp(0, -8.5, parkT) + lerp(0, 1.5, inkT);
  const penScale = lerp(0.98, 1.03, uncapT) - lerp(0, 0.02, parkT);

  const capSlideX = lerp(0, 32, uncapT) + lerp(0, 10, parkT);
  const capDropY = lerp(0, 26, parkT);
  const capOpacity = clamp01(1 - segment(clampedLocal, 0.42, 0.66));

  let beat: StageBeat = "sealed";
  if (clampedLocal >= 0.68) beat = "settled";
  else if (clampedLocal >= 0.4) beat = "inked";
  else if (clampedLocal >= 0.12) beat = "uncap";

  return {
    local: clampedLocal,
    opacity,
    layerShiftVh,
    penX,
    penY,
    penRotateDeg,
    penScale,
    capSlideX,
    capDropY,
    capOpacity,
    caliperOpacity,
    inkProgress: inkT,
    copyOpacity: copyT,
    copyLiftPx: lerp(18, 0, copyT),
    sheenX: sheenBell,
    beat,
  };
}

/** Master pure mapping from scroll progress [0, 1] to all three instrument stage layers. */
export function stageAt(progress: number): StageState {
  const p = clamp01(progress);
  const chapterFloat = p * (CHAPTER_COUNT - 0.0001);
  const chapterIndex = Math.min(CHAPTER_COUNT - 1, Math.floor(chapterFloat));
  const c0 = computeChapter(p, 0);
  const c1 = computeChapter(p, 1);
  const c2 = computeChapter(p, 2);
  const active = chapterIndex === 0 ? c0 : chapterIndex === 1 ? c1 : c2;
  return {
    progress: p,
    chapterIndex,
    chapterFloat,
    beat: active.beat,
    chapters: [c0, c1, c2],
  };
}
