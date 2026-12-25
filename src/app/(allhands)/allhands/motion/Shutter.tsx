"use client";

import { useCallback, useRef } from "react";
import { useProgress } from "./useProgress";

/** The element sits just above its section, so 0.7 is the moment the section itself comes into view. */
/** Six strips, one per colleague, rise out of a section to cover the one above it. */
export function Shutter() {
  const ref = useRef<HTMLDivElement>(null);
  const draw = useCallback((p: number) => ref.current?.style.setProperty("--p", p.toFixed(3)), []);
  useProgress(ref, { from: 0.7, to: -0.12 }, draw);
  return (
    <div ref={ref} className="ah-shutter" aria-hidden="true">
      {[2, 0, 4, 1, 5, 3].map((order, i) => (
        <i key={i} style={{ ["--o" as string]: order }} />
      ))}
    </div>
  );
}
