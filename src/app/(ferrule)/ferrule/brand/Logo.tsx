interface LogoProps {
  className?: string;
  inkHex?: string;
}

/** Minimal geometric fountain-nib emblem paired with the engraved FERRULE wordmark. */
export function Logo({ className, inkHex = "#C4A15D" }: LogoProps) {
  return (
    <span className={`fr-logo${className ? ` ${className}` : ""}`}>
      <svg
        className="fr-logo-mark"
        viewBox="0 0 24 28"
        width="20"
        height="24"
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M12 2L20 15.5L15.8 25H8.2L4 15.5L12 2Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <line x1="12" y1="2.5" x2="12" y2="14.5" stroke={inkHex} strokeWidth="1.3" />
        <circle cx="12" cy="15.8" r="1.75" fill={inkHex} />
        <line x1="7.5" y1="21.5" x2="16.5" y2="21.5" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <span className="fr-logo-word">FERRULE</span>
    </span>
  );
}
