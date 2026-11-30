'use client';

import React from 'react';

interface TalusLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function TalusLogo({ className = '', showWordmark = true }: TalusLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="talus-monolith-grad" x1="3" y1="2" x2="21" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="52%" stopColor="#BFDBFE" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        {/* Minimal stepped-monolith silhouette */}
        <path
          d="M4 19.5V12.5H8.5V8.5H13V4.5H20V19.5H4Z"
          fill="url(#talus-monolith-grad)"
        />
        <path
          d="M13 4.5H20V8.5H13V4.5Z"
          fill="#FFFFFF"
          fillOpacity="0.45"
        />
        <rect x="8.5" y="13.5" width="7" height="2" rx="0.5" fill="#05070A" fillOpacity="0.7" />
      </svg>
      {showWordmark && (
        <span className="text-[19px] font-semibold tracking-[-0.03em] text-white whitespace-nowrap leading-none">
          talus
        </span>
      )}
    </span>
  );
}
