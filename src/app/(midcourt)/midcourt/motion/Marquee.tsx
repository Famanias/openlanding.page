"use client";

import { useReducedMotion } from "./useReducedMotion";

export function Marquee({ items }: { items: readonly string[] }) {
  const reduced = useReducedMotion();

  return (
    <div
      className="mc-marquee overflow-hidden border-y border-[var(--mc-border-dark)] bg-[var(--mc-tunnel)] py-3"
      data-paused={reduced ? "true" : "false"}
      aria-label="Tournament announcements"
    >
      <div className="mc-marquee-track gap-8">
        {[...items, ...items].map((item, idx) => (
          <span
            key={idx}
            className="mc-mono inline-flex items-center gap-3 whitespace-nowrap text-xs text-[var(--mc-white)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--mc-orange)]" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
