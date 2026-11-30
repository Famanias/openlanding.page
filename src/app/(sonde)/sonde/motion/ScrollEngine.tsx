"use client";

import { useEffect } from "react";
import { clamp, sectionProgress } from "./math";
import { useReducedMotion } from "./useReducedMotion";

export type ScrollMetrics = {
  pageProgress: number;
  heroProgress: number;
  apertureProgress: number;
  watchProgress: number;
};

export const scrollMetricsRef: ScrollMetrics = {
  pageProgress: 0,
  heroProgress: 0,
  apertureProgress: 0,
  watchProgress: 0,
};

type CachedBounds = {
  heroTop: number;
  heroHeight: number;
  apertureTop: number;
  apertureHeight: number;
  watchTop: number;
  watchHeight: number;
  maxScroll: number;
  vh: number;
};

/**
 * Single rAF-throttled passive scroll engine that writes CSS custom properties
 * (--page-progress, --hero-p, --aperture-p, --watch-p) without React state churn.
 */
export function ScrollEngine() {
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    let rafId = 0;

    const bounds: CachedBounds = {
      heroTop: 0,
      heroHeight: 720,
      apertureTop: 1200,
      apertureHeight: 720,
      watchTop: 2100,
      watchHeight: 680,
      maxScroll: 1,
      vh: window.innerHeight || 900,
    };

    const measure = () => {
      const scrollY = window.scrollY;
      bounds.vh = window.innerHeight || 900;
      bounds.maxScroll = Math.max(1, document.documentElement.scrollHeight - bounds.vh);

      const hero = document.getElementById("overview");
      const aperture = document.getElementById("modalities");
      const watch = document.getElementById("watch");

      if (hero) {
        const r = hero.getBoundingClientRect();
        bounds.heroTop = r.top + scrollY;
        bounds.heroHeight = Math.max(1, r.height);
      }
      if (aperture) {
        const r = aperture.getBoundingClientRect();
        bounds.apertureTop = r.top + scrollY;
        bounds.apertureHeight = Math.max(1, r.height);
      }
      if (watch) {
        const r = watch.getBoundingClientRect();
        bounds.watchTop = r.top + scrollY;
        bounds.watchHeight = Math.max(1, r.height);
      }
    };

    const write = () => {
      rafId = 0;
      const y = window.scrollY;
      const pageP = clamp(y / bounds.maxScroll, 0, 1);
      const heroP = reduced ? 0 : clamp((y - bounds.heroTop) / Math.max(1, bounds.heroHeight * 0.85), 0, 1);
      const apertureP = reduced
        ? 0.5
        : sectionProgress(y, bounds.apertureTop, bounds.apertureHeight, bounds.vh);
      const watchP = reduced
        ? 0.5
        : sectionProgress(y, bounds.watchTop, bounds.watchHeight, bounds.vh);

      scrollMetricsRef.pageProgress = pageP;
      scrollMetricsRef.heroProgress = heroP;
      scrollMetricsRef.apertureProgress = apertureP;
      scrollMetricsRef.watchProgress = watchP;

      root.style.setProperty("--page-progress", pageP.toFixed(4));
      root.style.setProperty("--hero-p", heroP.toFixed(4));
      root.style.setProperty("--aperture-p", apertureP.toFixed(4));
      root.style.setProperty("--watch-p", watchP.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(write);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    write();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const resizeTimer = window.setTimeout(onResize, 350);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  return null;
}
