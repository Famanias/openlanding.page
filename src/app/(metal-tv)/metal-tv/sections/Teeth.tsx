"use client";

import { useRef } from "react";
import { useScrollFrame } from "../motion/useScrollFrame";

/** The upper edge of a section: a toothed rack that the scroll drives sideways over the one before. */
export function Teeth({ color }: { color: "tv" | "plate" | "glow" | "iron" }) {
  const root = useRef<HTMLDivElement>(null);
  const rack = useRef<HTMLDivElement>(null);
  useScrollFrame(root, (box, screen) => {
    // Always between -96 and 0, also when the edge is above the screen.
    rack.current!.style.transform = `translate3d(${((((box.top / screen) * 420) % 96) + 96) % 96 - 96}px, 0, 0)`;
  });
  return (
    <div ref={root} className="mt-teeth" data-color={color} aria-hidden="true">
      <div ref={rack} />
    </div>
  );
}
