import type { Ref } from "react";

/** The painted wall sign. `--broad` (0..1) drives the width axis of the letters. */
export function Sign({ ref, className = "" }: { ref?: Ref<HTMLDivElement>; className?: string }) {
  return (
    <div ref={ref} className={`lg-sign ${className}`} aria-hidden="true">
      {[..."LARGO"].map((letter, i) => (
        <span key={i}>{letter}</span>
      ))}
    </div>
  );
}
