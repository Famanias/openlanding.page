"use client";

import { useEffect } from "react";
import { useReducedMotion } from "./useReducedMotion";

/** Smooth weighted wheel scroll on fine-pointer desktops; touch stays native. */
export function SmoothScroll() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    let cancelled = false;
    let stop: (() => void) | undefined;
    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ lerp: 0.09, anchors: { duration: 1.5 } });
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
