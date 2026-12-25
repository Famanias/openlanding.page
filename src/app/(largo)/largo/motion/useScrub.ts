"use client";

import { useEffect, type RefObject } from "react";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Calls `draw(progress)` while the element is near the screen. Progress runs from 0, when its top edge
 * reaches `from` (a fraction of the viewport height), to 1 at `to`.
 */
export function useScrub(ref: RefObject<HTMLElement | null>, from: number, to: number, draw: (progress: number) => void) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      draw(1);
      return;
    }
    let raf = 0;
    let last = -1;
    const tick = () => {
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top / vh;
      const p = Math.min(1, Math.max(0, (from - top) / (from - to)));
      if (Math.abs(p - last) > 0.0005) {
        last = p;
        draw(p);
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (entry.isIntersecting) raf = requestAnimationFrame(tick);
      },
      { rootMargin: "30% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref, from, to, draw, reduced]);
}
