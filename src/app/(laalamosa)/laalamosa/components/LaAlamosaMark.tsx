'use client';

import React from 'react';

interface LaAlamosaMarkProps {
  className?: string;
}

export function LaAlamosaMark({ className = '' }: LaAlamosaMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`la-mark ${className}`.trim()}
    >
      {/* Geometric adobe portal arch in currentColor */}
      <path
        d="M3.5 20.5V11.5C3.5 6.80558 7.30558 3 12 3C16.6944 3 20.5 6.80558 20.5 11.5V20.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <path
        d="M2 20.5H22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      {/* Horizontal acequia waterline and vertical Grosso lavender stem in mark accent */}
      <path
        d="M6.5 16.5H17.5"
        stroke="var(--mark-accent, var(--color-accent))"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <path
        d="M12 16.5V7.5"
        stroke="var(--mark-accent, var(--color-accent))"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10.25 10.25L12 8.75L13.75 10.25"
        stroke="var(--mark-accent, var(--color-accent))"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.25 13L12 11.5L13.75 13"
        stroke="var(--mark-accent, var(--color-accent))"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
