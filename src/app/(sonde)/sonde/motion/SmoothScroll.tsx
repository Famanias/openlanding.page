"use client";

import { useEffect } from "react";
import { isFinePointer, useReducedMotion } from "./useReducedMotion";

export function SmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !isFinePointer()) return;

    let cancelled = false;
    let rafId = 0;
    let cleanupAnchors: (() => void) | null = null;
    let lenisInstance: {
      raf: (time: number) => void;
      destroy: () => void;
      scrollTo: (target: HTMLElement | number, opts?: { offset?: number; duration?: number }) => void;
    } | null = null;

    const init = async () => {
      const mod = await import("lenis");
      if (cancelled) return;
      const Lenis = mod.default;
      const lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
      });
      lenisInstance = lenis;

      const raf = (time: number) => {
        if (cancelled) return;
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);

      const onClick = (event: MouseEvent) => {
        const target = event.target as HTMLElement | null;
        const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
        if (!anchor) return;
        const id = anchor.getAttribute("href")?.slice(1);
        if (!id) return;
        const dest = document.getElementById(id);
        if (!dest) return;
        event.preventDefault();
        lenis.scrollTo(dest, { offset: -84, duration: 0.9 });
      };

      document.addEventListener("click", onClick);
      cleanupAnchors = () => document.removeEventListener("click", onClick);
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId = 0;
    if (idleWindow.requestIdleCallback) {
      idleId = idleWindow.requestIdleCallback(() => void init(), { timeout: 600 });
    } else {
      idleId = window.setTimeout(() => void init(), 120);
    }

    return () => {
      cancelled = true;
      if (idleWindow.cancelIdleCallback) idleWindow.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (cleanupAnchors) cleanupAnchors();
      lenisInstance?.destroy();
    };
  }, [reduced]);

  return null;
}
