'use client';

import React from 'react';

interface CaleraMarkProps {
  className?: string;
}

export function CaleraMark({ className = '' }: CaleraMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`calera-mark ${className}`.trim()}
    >
      <path
        d="M3.5 6.5L11.5 3.5L15.5 7.5V16.5L7.5 19.5L3.5 15.5V6.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 7.5L16.5 4.5L20.5 8.5V17.5L12.5 20.5L8.5 16.5V7.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line
        x1="5.2"
        y1="16.8"
        x2="18.8"
        y2="7.2"
        style={{ stroke: 'var(--mark-accent, var(--color-accent))' }}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
