"use client";

import { useEffect } from "react";
import { useReducedMotion } from "./useReducedMotion";

/** Weighty wheel scrolling on desktop. Touch keeps its native scroll. */
export function SmoothScroll() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    let cancelled = false;
    let stop: (() => void) | undefined;
    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ lerp: 0.085, anchors: { duration: 2.2 } });
      const loop = (time: number) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      stop = () => lenis.destroy();
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      stop?.();
    };
  }, [reduced]);
  return null;
}
