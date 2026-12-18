"use client";

import { useReducedMotion } from "./useReducedMotion";

export function Marquee({ items }: { items: readonly string[] }) {
  const reduced = useReducedMotion();

  return (
    <div
      className="hj-marquee overflow-hidden border-y border-[var(--hj-border-dark)] bg-[var(--hj-tunnel)] py-3"
      data-paused={reduced ? "true" : "false"}
      aria-label="Tournament announcements"
    >
      <div className="hj-marquee-track gap-8">
        {[...items, ...items].map((item, idx) => (
          <span
            key={idx}
            className="hj-mono inline-flex items-center gap-3 whitespace-nowrap text-xs text-[var(--hj-white)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--hj-orange)]" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
