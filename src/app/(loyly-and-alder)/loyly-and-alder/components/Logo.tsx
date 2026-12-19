'use client';

import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

/**
 * 28x28 geometric Löyly & Alder mark:
 * Three vertical thermowood plank strokes bisected by a crisp horizontal bench datum line.
 */
export function Logo({ className = '', size = 28 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6.5 4V24"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        className="logo-plank"
      />
      <path
        d="M14 4V24"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        className="logo-plank"
        style={{ animationDelay: '260ms' }}
      />
      <path
        d="M21.5 4V24"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        className="logo-plank"
        style={{ animationDelay: '320ms' }}
      />
      <path
        d="M2.5 16.5H25.5"
        stroke="#D45B2A"
        strokeWidth="1.75"
        strokeLinecap="square"
        className="logo-plank"
        style={{ animationDelay: '390ms' }}
      />
    </svg>
  );
}
