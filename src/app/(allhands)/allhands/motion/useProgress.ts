"use client";

import { useEffect, type RefObject } from "react";
import { useReducedMotion } from "./useReducedMotion";

type Range =
  /** 0 when a pinned track reaches the top of the screen, 1 when it is about to let go. */
  | "track"
  /** 0 when the element's top is `from` screens down, 1 at `to`. */
  | { from: number; to: number };

/** Calls `draw(progress, reduced)` on every frame that changes something, only while the element is near the screen. */
export function useProgress(ref: RefObject<HTMLElement | null>, range: Range, draw: (progress: number, reduced: boolean) => void) {
  const reduced = useReducedMotion();
  const from = range === "track" ? null : range.from;
  const to = range === "track" ? null : range.to;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let key = "";
    const tick = () => {
      const vh = window.innerHeight;
      const box = el.getBoundingClientRect();
      const raw = from === null || to === null ? -box.top / Math.max(1, box.height - vh) : (from - box.top / vh) / (from - to);
      const p = Math.min(1, Math.max(0, raw));
      const next = `${p.toFixed(4)}|${window.innerWidth}|${vh}|${box.height}`;
      if (next !== key) {
        key = next;
        draw(p, reduced);
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (entry.isIntersecting) raf = requestAnimationFrame(tick);
      },
      { rootMargin: "40% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref, from, to, draw, reduced]);
}
