'use client';

import React from 'react';

interface ElevateLogoProps {
  height?: number;
  tone?: 'dark-ink' | 'light-ink';
  className?: string;
}

/**
 * Exact official Elevate Web Studio ascending stepped-E brand mark
 * (viewBox 0 0 1032 1245) preserving golden-amber top bar and deep navy/white body.
 */
export function ElevateLogo({
  height = 22,
  tone = 'dark-ink',
  className = '',
}: ElevateLogoProps) {
  const bodyFill = tone === 'light-ink' ? '#FFFFFF' : 'var(--navy)';
  return (
    <svg
      viewBox="0 0 1032 1245"
      aria-hidden="true"
      className={`block shrink-0 ${className}`}
      style={{ height, width: 'auto', aspectRatio: '1032 / 1245' }}
    >
      <rect x="0" y="0" width="1032" height="249" fill="var(--accent)" />
      <path
        d="M 0 249 H 250 V 498 H 865 V 747 H 250 V 996 H 775 V 1245 H 0 Z"
        fill={bodyFill}
      />
    </svg>
  );
}

interface ElevateEmblemTileProps {
  size?: 'sm' | 'md' | 'lg';
  tilted?: boolean;
  className?: string;
}

/**
 * Sculpted rounded-square deep-navy tile housing the Elevate stepped-E mark
 * (used inline inside the Hero headline and at the center of the Orbital Launch Hub).
 */
export function ElevateEmblemTile({
  size = 'md',
  tilted = false,
  className = '',
}: ElevateEmblemTileProps) {
  const sizeClass =
    size === 'sm'
      ? 'h-9 w-9 rounded-xl'
      : size === 'lg'
        ? 'h-20 w-20 rounded-[22px]'
        : 'h-14 w-14 sm:h-16 sm:w-16 rounded-[18px]';

  const markHeight = size === 'sm' ? 18 : size === 'lg' ? 38 : 30;

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center align-middle select-none ${sizeClass} ${
        tilted ? '-rotate-6' : ''
      } ${className}`}
      style={{
        background:
          'linear-gradient(145deg, #213764 0%, #111F3C 62%, #0B1426 100%)',
        boxShadow:
          '0 18px 34px -10px rgba(17, 31, 60, 0.52), inset 0 1px 1px rgba(255, 255, 255, 0.25)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
      }}
    >
      <ElevateLogo height={markHeight} tone="light-ink" />
    </span>
  );
}
