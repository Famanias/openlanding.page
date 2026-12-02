type MarkProps = { className?: string; size?: number };

/** The ember: a teardrop flame with an amber core. Also the dot of the "i" in the wordmark. */
export function EmberMark({ className, size = 28 }: MarkProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16 2c4.5 5.6 8 9.6 8 14.6a8 8 0 0 1-16 0c0-3.4 2-6 4-8 0 3.2 1.4 5.2 3.4 5.2C14 9.2 15.2 5.4 16 2z" fill="var(--color-ember)" />
      <path d="M16 14c2 2.6 3.3 4.4 3.3 6.4a3.3 3.3 0 0 1-6.6 0c0-2 1.3-3.8 3.3-6.4z" fill="var(--color-flame)" className="cin-ember-core" />
    </svg>
  );
}

type LogoProps = { className?: string; tone?: "light" | "dark"; decorative?: boolean };

/** Lowercase "cinder" set in the display face, with the ember standing in for the dot of the i. */
export function Logo({ className, tone = "light", decorative }: LogoProps) {
  return (
    <span
      className={`cin-logo ${className ?? ""}`}
      data-tone={tone}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : "Cinder"}
      role={decorative ? undefined : "img"}
    >
      <span aria-hidden="true">c</span>
      <span className="cin-logo-i" aria-hidden="true">
        ı<EmberMark className="cin-logo-ember" size={14} />
      </span>
      <span aria-hidden="true">nder</span>
    </span>
  );
}
