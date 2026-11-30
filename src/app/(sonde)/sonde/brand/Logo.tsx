import type { SVGProps } from "react";

type MarkProps = SVGProps<SVGSVGElement> & {
  tone?: "dark" | "light";
};

/**
 * Sonde aperture mark: a 3x3 ordered halftone dot constellation evoking
 * atmospheric sounding telemetry and dot-matrix cloud condensation.
 */
export function SondeMark({ tone = "dark", className, ...rest }: MarkProps) {
  const outer = tone === "dark" ? "#2B4168" : "#2B4168";
  const mid = tone === "dark" ? "#5B606B" : "#A4AAB8";
  const core = tone === "dark" ? "#0A0B0E" : "#EFECE0";

  return (
    <svg
      viewBox="0 0 24 24"
      width={22}
      height={22}
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <circle cx="5.5" cy="5.5" r="1.25" fill={outer} />
      <circle cx="12" cy="5.5" r="1.8" fill={mid} />
      <circle cx="18.5" cy="5.5" r="1.25" fill={outer} />
      <circle cx="5.5" cy="12" r="1.8" fill={mid} />
      <circle cx="12" cy="12" r="2.85" fill={core} />
      <circle cx="18.5" cy="12" r="1.8" fill={mid} />
      <circle cx="5.5" cy="18.5" r="1.25" fill={outer} />
      <circle cx="12" cy="18.5" r="1.8" fill={mid} />
      <circle cx="18.5" cy="18.5" r="1.25" fill={outer} />
    </svg>
  );
}

type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
};

export function SondeLogo({ tone = "dark", className }: LogoProps) {
  return (
    <span className={`snd-logo ${tone === "light" ? "snd-logo-light" : ""} ${className ?? ""}`}>
      <SondeMark tone={tone} className="snd-logo-mark" />
      <span className="snd-logo-word">Sonde</span>
    </span>
  );
}
