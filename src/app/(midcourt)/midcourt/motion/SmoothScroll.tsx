"use client";

import { useEffect } from "react";
import { useReducedMotion } from "./useReducedMotion";

export function SmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId = 0;
    let cancelled = false;
    let lenisInstance: { raf: (t: number) => void; destroy: () => void } | null = null;

    import("lenis")
      .then(({ default: Lenis }) => {
        if (cancelled) return;
        lenisInstance = new Lenis({ duration: 1.05, smoothWheel: true });
        const loop = (time: number) => {
          if (cancelled || !lenisInstance) return;
          lenisInstance.raf(time);
          rafId = requestAnimationFrame(loop);
        };
        rafId = requestAnimationFrame(loop);
      })
      .catch(() => {
        // Lenis is progressive enhancement; native scroll remains active.
      });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (lenisInstance) lenisInstance.destroy();
    };
  }, [reduced]);

  return null;
}
