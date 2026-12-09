'use client';

interface HeadlandMarkProps {
  compact?: boolean;
}

export function HeadlandMark({ compact = false }: HeadlandMarkProps) {
  return (
    <svg
      width={compact ? 20 : 24}
      height={compact ? 20 : 24}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={compact ? 'h-5 w-5 shrink-0 block' : 'h-5 w-5 lg:h-6 lg:w-6 shrink-0 block'}
    >
      {/* Double-felled seam fold in currentColor */}
      <path
        d="M3 6.5H13.5V11.5H7.5V17.5H14.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M3 10.5H9.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        strokeDasharray="2 2"
      />
      {/* Interlocking solid sand-cast D-ring silhouette */}
      <path
        d="M14.5 6.5H16.5C19.5376 6.5 22 8.96243 22 12C22 15.0376 19.5376 17.5 16.5 17.5H14.5V6.5Z"
        stroke="var(--mark-accent, var(--color-accent))"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      <line
        x1="14.5"
        y1="6.5"
        x2="14.5"
        y2="17.5"
        stroke="var(--mark-accent, var(--color-accent))"
        strokeWidth="2"
      />
    </svg>
  );
}
