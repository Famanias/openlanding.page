'use client';

import React from 'react';

interface SabineLogoProps {
  className?: string;
  animateDraw?: boolean;
  tone?: 'light' | 'dark';
}

/**
 * 28x28 geometric top-down skillet profile with triangular hanging handle cutout
 * and twin solid copper rivet dots.
 */
export default function SabineLogo({
  className = 'w-7 h-7',
  animateDraw = false,
  tone = 'light',
}: SabineLogoProps) {
  const strokeColor = tone === 'light' ? '#F5F1E9' : '#121113';

  return (
    <svg
      viewBox="0 0 28 28"
      width={28}
      height={28}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Pan rim */}
      <circle
        cx="11.5"
        cy="16.5"
        r="8.25"
        stroke={strokeColor}
        strokeWidth="1.65"
        className={animateDraw ? 'logo-draw-path' : undefined}
      />
      {/* Flat 8.5" sear floor datum */}
      <circle
        cx="11.5"
        cy="16.5"
        r="5.25"
        stroke={strokeColor}
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      {/* Stamped ergonomic handle + triangular hanging cutout */}
      <path
        d="M17.3 10.7 L23.9 4.1 C24.6 3.4 25.7 3.4 26.3 4.0 C26.9 4.6 26.9 5.7 26.2 6.4 L19.6 13.0"
        stroke={strokeColor}
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animateDraw ? 'logo-draw-path' : undefined}
      />
      {/* Triangular hang hole */}
      <path
        d="M23.7 5.2 L25.1 5.4 L24.5 6.8 Z"
        fill="#9E3321"
      />
      {/* Twin hand-peened solid copper rivets */}
      <circle cx="15.8" cy="11.7" r="1.2" fill="#C88A1E" />
      <circle cx="17.8" cy="13.7" r="1.2" fill="#9E3321" />
    </svg>
  );
}
