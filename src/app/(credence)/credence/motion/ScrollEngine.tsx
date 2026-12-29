"use client";

import { useEffect } from "react";
import { overlayPhase, sheetOffset } from "../overlay/report";
import {
  addHostScrollListener,
  getElementScrollTop,
  getHostScrollerElement,
  getHostScrollRange,
  getHostScrollY,
  getHostViewportHeight,
} from "./hostScroll";
import { clamp, pinnedProgress } from "./math";
import { useReducedMotion } from "./useReducedMotion";

/** One rAF-throttled scroll listener. Writes CSS variables and data attributes; never React state. */
export function ScrollEngine() {
  const reduced = useReducedMotion();

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".crd-header");
    const track = document.querySelector<HTMLElement>(".crd-track");
    const stage = track?.querySelector<HTMLElement>(".crd-stage");
    const sheets = Array.from(track?.querySelectorAll<HTMLElement>(".crd-sheet") ?? []);
    let frame = 0;
    let trackTop = 0;
    let trackHeight = 0;
    let maxScroll = 1;
    let headerHeight = 0;

    const write = () => {
      frame = 0;
      const y = getHostScrollY();
      const vh = getHostViewportHeight();
      header?.style.setProperty("--page-p", clamp(y / maxScroll, 0, 1).toFixed(4));
      if (header) header.dataset.scrolled = String(y > 60);
      const p = reduced ? 1 : pinnedProgress(y, trackTop, trackHeight, vh - headerHeight);
      sheets.forEach((sheet, i) => sheet.style.setProperty("--o", sheetOffset(i, p).toFixed(4)));
      if (stage) stage.dataset.phase = String(overlayPhase(p));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(write);
    };
    const measure = () => {
      maxScroll = Math.max(1, getHostScrollRange());
      headerHeight = header?.offsetHeight ?? 0;
      if (track) {
        trackTop = getElementScrollTop(track) - headerHeight;
        trackHeight = track.offsetHeight;
      }
      schedule();
    };

    // Accordions and fonts change the page height, so watch the body rather than only the window.
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    const hostEl = getHostScrollerElement();
    if (hostEl && hostEl !== document.body) observer.observe(hostEl);
    measure();
    const removeScroll = addHostScrollListener(schedule, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      observer.disconnect();
      removeScroll();
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return null;
}
