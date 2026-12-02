"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { clamp, pageProgress, sectionTravel } from "../motion/math";
import { courseIndexAt, heatAt, heatNorm, phaseOf, type Phase } from "./heat";

export type SectionId = "the-fire" | "the-menu" | "the-wood" | "the-cooks" | "reserve";
const SECTION_IDS: readonly SectionId[] = ["the-fire", "the-menu", "the-wood", "the-cooks", "reserve"];

type FireState = { temp: number; index: number; phase: Phase; activeSection: SectionId | null };

const initial: FireState = { temp: heatAt(0), index: 0, phase: phaseOf(heatAt(0)), activeSection: null };
const FireContext = createContext<FireState>(initial);

export const useFire = () => useContext(FireContext);

export const FIRE_TRACK_ID = "the-fire";

type Metrics = {
  trackTop: number;
  trackHeight: number;
  heroHeight: number;
  docHeight: number;
  viewport: number;
  sections: { id: SectionId; top: number }[];
};

/**
 * Caches layout offsets on mount/resize so scroll ticks never read layout.
 * Writes --heat, --burn, --scroll-progress, and --hero-drift to the root element
 * in a single rAF loop, and updates React state only when discrete values change.
 */
export function FireProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FireState>(initial);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = document.getElementById(FIRE_TRACK_ID);
    if (!root || !track) return;

    const metrics: Metrics = {
      trackTop: 0,
      trackHeight: 1,
      heroHeight: 1,
      docHeight: 1,
      viewport: 1,
      sections: [],
    };

    const measure = () => {
      const sy = window.scrollY;
      const trackRect = track.getBoundingClientRect();
      metrics.trackTop = trackRect.top + sy;
      metrics.trackHeight = Math.max(1, trackRect.height);
      const hero = document.getElementById("top");
      metrics.heroHeight = hero ? Math.max(1, hero.getBoundingClientRect().height) : window.innerHeight;
      metrics.docHeight = Math.max(1, document.documentElement.scrollHeight);
      metrics.viewport = Math.max(1, window.innerHeight);
      metrics.sections = SECTION_IDS.flatMap((id) => {
        const el = document.getElementById(id);
        return el ? [{ id, top: el.getBoundingClientRect().top + sy }] : [];
      });
    };

    let frame = 0;

    const update = () => {
      frame = 0;
      const sy = window.scrollY;
      const progress = sectionTravel(sy, metrics.trackTop, metrics.trackHeight, metrics.viewport);
      const temp = heatAt(progress);
      const norm = heatNorm(temp);
      const burn = clamp((progress - 0.82) / 0.18, 0, 1);
      const scrollPct = pageProgress(sy, metrics.docHeight, metrics.viewport);
      const heroDrift = clamp(sy / metrics.heroHeight, 0, 1);

      root.style.setProperty("--heat", norm.toFixed(3));
      root.style.setProperty("--burn", burn.toFixed(3));
      root.style.setProperty("--scroll-progress", scrollPct.toFixed(4));
      root.style.setProperty("--hero-drift", heroDrift.toFixed(3));
      root.dataset.burnt = String(progress > 0.92);

      let activeSection: SectionId | null = null;
      const probe = sy + metrics.viewport * 0.35;
      for (const sec of metrics.sections) {
        if (probe >= sec.top) activeSection = sec.id;
      }

      const index = courseIndexAt(progress);
      const phase = phaseOf(temp);

      setState((prev) =>
        prev.temp === temp && prev.index === index && prev.phase === phase && prev.activeSection === activeSection
          ? prev
          : { temp, index, phase, activeSection },
      );
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      schedule();
    };

    measure();
    update();

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
    ro?.observe(document.documentElement);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      ro?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <FireContext.Provider value={state}>
      <div ref={rootRef} className="cin-page" data-phase={state.phase}>
        {children}
      </div>
    </FireContext.Provider>
  );
}

/** Scrolls so the given course's slice is centred in the track. */
export function scrollToCourse(index: number, count: number) {
  const track = document.getElementById(FIRE_TRACK_ID);
  if (!track) return;
  const rect = track.getBoundingClientRect();
  const top = rect.top + window.scrollY;
  const travel = rect.height - window.innerHeight;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: top + travel * ((index + 0.5) / count), behavior: reduce ? "auto" : "smooth" });
}
