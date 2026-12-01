"use client";

import { useEffect } from "react";
import { isFinePointer, useReducedMotion } from "./useReducedMotion";

export function SmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !isFinePointer()) return;

    let cancelled = false;
    let raf = 0;
    let unbindAnchors: (() => void) | null = null;
    let instance: {
      raf: (time: number) => void;
      destroy: () => void;
      scrollTo: (target: HTMLElement | number, opts?: { offset?: number; duration?: number }) => void;
    } | null = null;

    const start = async () => {
      const mod = await import("lenis");
      if (cancelled) return;
      const Lenis = mod.default;
      const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      instance = lenis;

      const loop = (time: number) => {
        if (cancelled) return;
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      const onClick = (event: MouseEvent) => {
        const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
        const id = anchor?.getAttribute("href")?.slice(1);
        if (!id) return;
        const dest = document.getElementById(id);
        if (!dest) return;
        event.preventDefault();
        lenis.scrollTo(dest, { offset: -72, duration: 0.9 });
      };

      document.addEventListener("click", onClick);
      unbindAnchors = () => document.removeEventListener("click", onClick);
    };

    const idleWin = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const idleId = idleWin.requestIdleCallback
      ? idleWin.requestIdleCallback(() => void start(), { timeout: 600 })
      : window.setTimeout(() => void start(), 120);

    return () => {
      cancelled = true;
      if (idleWin.cancelIdleCallback) idleWin.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      cancelAnimationFrame(raf);
      unbindAnchors?.();
      instance?.destroy();
    };
  }, [reduced]);

  return null;
}
