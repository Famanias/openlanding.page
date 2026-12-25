"use client";

import type { CSSProperties } from "react";

type SegmentsProps<T extends string> = {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

/** A row of choices sharing one pill that slides to the active one. */
export function Segments<T extends string>({ label, options, value, onChange }: SegmentsProps<T>) {
  const at = Math.max(0, options.findIndex((o) => o.id === value));
  return (
    <div role="group" aria-label={label} className="crd-segments" style={{ "--n": options.length, "--at": at } as CSSProperties}>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={o.id === value} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
