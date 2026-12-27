"use client";

import { useEffect, type RefObject } from "react";
import { useReducedMotion } from "./useReducedMotion";

/** Calls `update` once per frame while the page scrolls and the element is near the screen. */
export function useScrollFrame(ref: RefObject<HTMLElement | null>, update: (box: DOMRect, screen: number) => void) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const element = ref.current;
    if (!element || reduced) return;
    let frame = 0;
    let near = false;
    const run = () => {
      frame = 0;
      update(element.getBoundingClientRect(), window.innerHeight);
    };
    const ask = () => {
      if (near) frame ||= requestAnimationFrame(run);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        ask();
      },
      { rootMargin: "25%" },
    );
    io.observe(element);
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
    // `update` only touches refs, so the first one stays valid.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);
}
