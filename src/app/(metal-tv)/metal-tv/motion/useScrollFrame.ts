"use client";

import { useEffect, type RefObject } from "react";
import {
  addHostScrollListener,
  getHostScrollerElement,
  getHostViewportHeight,
} from "./hostScroll";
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
      const box = element.getBoundingClientRect();
      const hostEl = getHostScrollerElement();
      const hostTop = hostEl ? hostEl.getBoundingClientRect().top : 0;
      const adjustedBox = hostTop
        ? new DOMRect(box.left, box.top - hostTop, box.width, box.height)
        : box;
      update(adjustedBox, getHostViewportHeight());
    };
    const ask = () => {
      if (near) frame ||= requestAnimationFrame(run);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        ask();
      },
      { root: getHostScrollerElement(), rootMargin: "25%" },
    );
    io.observe(element);
    const removeScroll = addHostScrollListener(ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      removeScroll();
      window.removeEventListener("resize", ask);
    };
    // `update` only touches refs, so the first one stays valid.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);
}
