import type Lenis from "lenis";

let lenis: Lenis | null = null;
let stopGlide = () => {};

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

/** Scrolls the page to `top` for the visitor. Any input of their own takes over at once. */
export function glideTo(top: number, seconds: number) {
  stopGlide();
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (calm.matches) {
    window.scrollTo({ top, behavior: "instant" });
    return;
  }
  const inputs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
  const from = window.scrollY;
  const began = performance.now();
  let frame = 0;
  stopGlide = () => {
    cancelAnimationFrame(frame);
    for (const input of inputs) window.removeEventListener(input, stopGlide);
    calm.removeEventListener("change", stopGlide);
    stopGlide = () => {};
  };
  const step = (now: number) => {
    const x = Math.min((now - began) / 1000 / seconds, 1);
    const y = from + (top - from) * ease(x);
    if (lenis) lenis.scrollTo(y, { immediate: true });
    else window.scrollTo({ top: y, behavior: "instant" });
    if (x < 1) frame = requestAnimationFrame(step);
    else stopGlide();
  };
  frame = requestAnimationFrame(step);
  calm.addEventListener("change", stopGlide);
  // After this event, so that the click that started it doesn't end it.
  setTimeout(() => {
    for (const input of inputs) window.addEventListener(input, stopGlide, { passive: true });
  });
}
