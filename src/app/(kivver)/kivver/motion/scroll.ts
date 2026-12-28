import Lenis from "lenis";

let lenis: Lenis | null = null;
let gliding = false;

/** Smooths the wheel. Touch and keyboard keep the browser's own scrolling. */
export function startScroll() {
  lenis = new Lenis({ autoRaf: true, lerp: 0.11, wheelMultiplier: 0.95 });
  const stop = () => {
    if (!gliding) return;
    gliding = false;
    lenis?.scrollTo(window.scrollY, { immediate: true });
  };
  const inputs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
  inputs.forEach((name) => window.addEventListener(name, stop, { passive: true, capture: true }));
  return () => {
    inputs.forEach((name) => window.removeEventListener(name, stop, { capture: true }));
    lenis?.destroy();
    lenis = null;
    gliding = false;
  };
}

/** Scrolls for the visitor and lets go at their first input. */
export function glideTo(top: number, seconds = 1.6) {
  if (!lenis) return window.scrollTo({ top, behavior: "instant" });
  // The click that asked for this must not end it.
  requestAnimationFrame(() => {
    gliding = true;
    lenis?.scrollTo(top, { duration: seconds, easing: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2), onComplete: () => { gliding = false; } });
  });
}
