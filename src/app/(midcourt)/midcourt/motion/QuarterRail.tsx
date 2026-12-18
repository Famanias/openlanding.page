"use client";

import { useEffect, useState } from "react";
import { progressFromOffsets, quarterFromProgress } from "./math";

export function QuarterRail() {
  const [quarter, setQuarter] = useState<"Q1" | "Q2" | "Q3" | "Q4" | "OT">("Q1");

  useEffect(() => {
    let raf = 0;

    function update() {
      raf = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const p = progressFromOffsets(window.scrollY, maxScroll);
      document.documentElement.style.setProperty("--mc-progress", p.toFixed(4));
      setQuarter(quarterFromProgress(p));
    }

    function onScroll() {
      if (!raf) {
        raf = requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="mc-quarter-rail" aria-hidden="true">
        <div className="mc-quarter-fill" />
      </div>
      <div
        className="hidden lg:flex fixed right-4 bottom-4 z-40 items-center gap-2 rounded-full border border-[var(--mc-border-dark)] bg-[var(--mc-arena)]/95 px-3 py-1.5 mc-mono text-[11px] text-[var(--mc-white)] shadow-lg"
        aria-hidden="true"
      >
        <span className="h-2 w-2 rounded-full bg-[var(--mc-orange)]" />
        <span>CLOCK</span>
        <span className="text-[var(--mc-orange)] font-bold">{quarter}</span>
      </div>
    </>
  );
}
