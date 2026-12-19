'use client';

import React from 'react';

interface BaroLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: number;
}

export function BaroLogo({
  className = '',
  showWordmark = true,
  size = 28,
}: BaroLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer chamfered circular pressure bezel */}
        <circle
          cx="18"
          cy="18"
          r="15.5"
          stroke="currentColor"
          strokeWidth="1.4"
          className="logo-bezel-path"
        />
        {/* Inner graduated pressure ring */}
        <path
          d="M8.5 23.5A11 11 0 1 1 27.5 23.5"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* 9-o'clock brass needle lock */}
        <line
          x1="18"
          y1="18"
          x2="8.5"
          y2="16.2"
          stroke="#B98332"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="18" cy="18" r="2.2" fill="#B98332" />
        {/* Portafilter spout silhouette at lower bezel */}
        <path
          d="M14.5 25.5H21.5L19.8 29.5H16.2L14.5 25.5Z"
          fill="currentColor"
          fillOpacity="0.85"
        />
      </svg>
      {showWordmark && (
        <span className="font-display text-[1.45rem] leading-none tracking-[-0.02em] select-none">
          Baro
        </span>
      )}
    </span>
  );
}

interface PressureDialGaugeProps {
  pressureBar: number;
  size?: number;
  className?: string;
}

export function PressureDialGauge({
  pressureBar,
  size = 24,
  className = '',
}: PressureDialGaugeProps) {
  // Sweep needle from -130deg (0 bar) to +50deg (9.0 bar) to +115deg (12 bar)
  const clamped = Math.max(0, Math.min(12, pressureBar));
  const angleDeg = -130 + (clamped / 12) * 245;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <circle
        cx="16"
        cy="16"
        r="13.5"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.25"
      />
      {/* Optimal 8-10 bar brass zone arc */}
      <path
        d="M23.5 6.8A11.2 11.2 0 0 1 27.1 16.5"
        stroke="#B98332"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Rotating analog needle */}
      <g
        style={{
          transform: `rotate(${angleDeg}deg)`,
          transformOrigin: '16px 16px',
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <line
          x1="16"
          y1="16"
          x2="16"
          y2="5.5"
          stroke="#B98332"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </g>
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </svg>
  );
}
