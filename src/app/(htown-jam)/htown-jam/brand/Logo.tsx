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
        points="20,13 21.8,17.6 26.5,18 22.9,21.1 24,25.8 20,23.2 16,25.8 17.1,21.1 13.5,18 18.2,17.6"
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
        <span className="hj-display text-xl tracking-tight text-current">H-TOWN JAM</span>
        <span className="hj-mono text-[10px] tracking-widest text-[var(--hj-orange)]">
          HOUSTON HARDWOOD
        </span>
      </span>
    </span>
  );
}
