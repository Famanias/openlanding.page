'use client';

import React from 'react';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  tone?: 'light' | 'dark';
}

/**
 * Crisp 28x28 geometric Course & Grade mark:
 * Three staggered horizontal dry-stone ashlar courses cleanly bisected by an angled 2.4% transit-laser datum rule.
 */
export function Logo({ className = '', showWordmark = true, tone = 'light' }: LogoProps) {
  const stoneStroke = tone === 'light' ? '#F5F3EE' : '#131714';
  const textColor = tone === 'light' ? 'text-[#F5F3EE]' : 'text-[#131714]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Top ashlar course */}
        <rect x="2" y="4" width="14" height="4.5" stroke={stoneStroke} strokeWidth="1.4" />
        <rect x="18.5" y="4" width="7.5" height="4.5" stroke={stoneStroke} strokeWidth="1.4" />
        {/* Middle staggered ashlar course */}
        <rect x="2" y="11.5" width="7.5" height="4.5" stroke={stoneStroke} strokeWidth="1.4" />
        <rect x="12" y="11.5" width="14" height="4.5" stroke={stoneStroke} strokeWidth="1.4" />
        {/* Bottom footing course */}
        <rect x="2" y="19" width="17" height="4.5" stroke={stoneStroke} strokeWidth="1.4" />
        <rect x="21.5" y="19" width="4.5" height="4.5" stroke={stoneStroke} strokeWidth="1.4" />
        {/* Angled 2.4% transit-laser datum bisecting line */}
        <line
          x1="1"
          y1="12.2"
          x2="27"
          y2="16.4"
          stroke="#B8532A"
          strokeWidth="1.8"
          className="logo-laser-stroke"
        />
      </svg>
      {showWordmark && (
        <span className={`font-sans text-[11px] sm:text-[13px] font-bold tracking-[0.1em] sm:tracking-[0.16em] uppercase ${textColor}`}>
          COURSE &amp; GRADE
        </span>
      )}
    </span>
  );
}
