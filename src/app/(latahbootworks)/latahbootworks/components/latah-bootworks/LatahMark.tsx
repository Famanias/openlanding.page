'use client';

export function LatahMark({ className = 'latah-mark-icon' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Pacific Northwest logger boot quarter and vamp silhouette */}
      <path
        d="M5 3.5H12.5V12.2C14.2 12.8 16.8 13.5 19.5 14.3C20.2 14.5 20.5 15.2 20.5 16V16.8H4.5V4C4.5 3.7 4.7 3.5 5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      {/* Double-row 270-degree stitchdown welt line */}
      <line
        x1="3.5"
        y1="17.2"
        x2="21"
        y2="17.2"
        stroke="var(--mark-accent, var(--color-accent))"
        strokeWidth="1.6"
      />
      <line
        x1="4.5"
        y1="19"
        x2="20.5"
        y2="19"
        stroke="var(--mark-accent, var(--color-accent))"
        strokeWidth="1.2"
        strokeDasharray="2 1.5"
      />
      {/* Stacked logger heel profile (12-degree pitch) and Vibram forefoot */}
      <path
        d="M4.5 20.8H11.5L12.6 21.8H20.5V19.9H4.5V20.8Z"
        fill="currentColor"
      />
      <path
        d="M4.5 20.8H10.5L9.8 23H4.5V20.8Z"
        fill="currentColor"
      />
    </svg>
  );
}
