'use client';

import React from 'react';

interface LarkmoorLogoProps {
  className?: string;
  showWordmark?: boolean;
}

/**
 * Minimal topographic contour oval crossed by a slender pin flag (currentColor + #C99A3B),
 * paired with widely tracked LARKMOOR (letter-spacing: 0.22em).
 */
export function LarkmoorLogo({ className = '', showWordmark = true }: LarkmoorLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="24"
        viewBox="0 0 36 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer topographic contour oval */}
        <path
          d="M18 3.2C26.4 3.2 33 7.6 33 14C33 20.4 26.4 24.8 18 24.8C9.6 24.8 3 20.4 3 14C3 7.6 9.6 3.2 18 3.2Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity="0.9"
        />
        {/* Inner elevation contour */}
        <path
          d="M18.6 7.4C24.2 7.4 28.6 10.2 28.6 14.3C28.6 18.4 24.1 21.1 17.8 21.1C11.7 21.1 7.6 18.2 7.6 14.1C7.6 10.1 12.6 7.4 18.6 7.4Z"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.48"
        />
        {/* Slender pin flag staff */}
        <line
          x1="18"
          y1="1.8"
          x2="18"
          y2="21.5"
          stroke="#C99A3B"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        {/* Brass pennant flag */}
        <path
          d="M18.5 2.4L27.2 5.7L18.5 9V2.4Z"
          fill="#C99A3B"
        />
        {/* Cup dot */}
        <circle cx="18" cy="21.5" r="1.5" fill="currentColor" />
      </svg>
      {showWordmark && (
        <span
          className="font-sans text-[13px] font-semibold tracking-[0.22em] uppercase"
          style={{ letterSpacing: '0.22em' }}
        >
          LARKMOOR
        </span>
      )}
    </span>
  );
}
