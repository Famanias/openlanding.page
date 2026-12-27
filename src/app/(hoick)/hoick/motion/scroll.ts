import type Lenis from "lenis";

let lenis: Lenis | null = null;
let stop = () => {};

/** Smooths the mouse wheel on desktop. Touch keeps its native scroll. Returns the way to end it. */
export function smoothWheel() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  let raf = 0;
  let cancelled = false;
  void import("lenis").then(({ default: Lenis }) => {
    if (cancelled) return;
    lenis = new Lenis({ lerp: 0.1 });
    const loop = (time: number) => {
      lenis?.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  });
  return () => {
    cancelled = true;
    cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
  };
}

/** Ends a scroll that was started for the visitor. */
export const endGlide = () => stop();

export function jumpTo(top: number) {
  stop();
  if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
  else window.scrollTo({ top, behavior: "instant" });
}

/** Scrolls for the visitor at a steady pace. Any input of their own takes over at once. */
export function glideTo(top: number, seconds: number) {
  stop();
  const inputs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
  const from = window.scrollY;
  const began = performance.now();
  let raf = 0;
  stop = () => {
    cancelAnimationFrame(raf);
    for (const i of inputs) window.removeEventListener(i, stop);
    stop = () => {};
  };
  const step = (now: number) => {
    const x = Math.min((now - began) / 1000 / seconds, 1);
    // Eases in and out over a tenth of the way and is steady in between.
    const e = 0.1;
    const k = x < e ? (x * x) / (2 * e) : x > 1 - e ? 1 - e - (1 - x) ** 2 / (2 * e) + 0 : x - e / 2;
    const y = from + (top - from) * Math.min(1, k / (1 - e));
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo({ top: y, behavior: "instant" });
    if (x < 1) raf = requestAnimationFrame(step);
    else stop();
  };
  raf = requestAnimationFrame(step);
  // After this event, so that the click that started it doesn't end it.
  setTimeout(() => {
    for (const i of inputs) window.addEventListener(i, stop, { passive: true });
  });
}
