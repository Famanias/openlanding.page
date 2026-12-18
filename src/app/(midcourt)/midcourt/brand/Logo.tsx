import type { SVGProps } from "react";

export function BrandMark({ className = "w-8 h-8", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="20" cy="20" r="17" stroke="#F07A1F" strokeWidth="2.5" />
      <path d="M3 20H37M20 3V37" stroke="#F07A1F" strokeWidth="1.75" />
      <path
        d="M8.5 8.5C13.5 13.5 13.5 26.5 8.5 31.5M31.5 8.5C26.5 13.5 26.5 26.5 31.5 31.5"
        stroke="#F07A1F"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <polygon
        points="20,13 27,20 20,27 13,20"
        fill="currentColor"
      />
    </svg>
  );
}

export function BrandLockup({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`.trim()}>
      <BrandMark className="w-8 h-8 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="mc-display text-xl tracking-tight text-current whitespace-nowrap">
          MIDCOURT
        </span>
        <span className="mc-mono text-[10px] tracking-widest text-[var(--mc-orange)] whitespace-nowrap">
          ARENA CIRCUIT
        </span>
      </span>
    </span>
  );
}
