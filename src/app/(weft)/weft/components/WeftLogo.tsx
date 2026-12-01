'use client';

import React from 'react';

interface WeftLogoProps {
  size?: 'sm' | 'md';
  showWordmark?: boolean;
}

export default function WeftLogo({
  size = 'md',
  showWordmark = true,
}: WeftLogoProps) {
  const boxClass = size === 'sm' ? 'h-7 w-7 rounded-lg' : 'h-8 w-8 rounded-[10px]';
  const svgSize = size === 'sm' ? 16 : 18;

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <span
        className={`relative inline-flex items-center justify-center ${boxClass} bg-gradient-to-b from-[#6366F1] to-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_14px_-4px_rgba(79,70,229,0.52)]`}
        aria-hidden="true"
      >
        <svg
          width={svgSize}
          height={svgSize}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Interlocking geometric weave emblem */}
          <path
            d="M4.5 7.5H13.5C15.1569 7.5 16.5 8.84315 16.5 10.5V11"
            stroke="white"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M19.5 16.5H10.5C8.84315 16.5 7.5 15.1569 7.5 13.5V13"
            stroke="white"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M7.5 7.5V11C7.5 12.6569 8.84315 14 10.5 14H19.5"
            stroke="white"
            strokeOpacity="0.65"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M16.5 16.5V13C16.5 11.3431 15.1569 10 13.5 10H4.5"
            stroke="white"
            strokeOpacity="0.65"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="text-[19px] font-semibold tracking-[-0.04em] text-[#11131A]">
          weft
        </span>
      )}
    </span>
  );
}
