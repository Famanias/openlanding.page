'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export type AspectPreset = '16/9' | '3/4' | '3/2' | '4/3' | '4/5' | 'fill';

interface AssetFrameProps {
  filename: string;
  src?: string;
  alt: string;
  aspect: AspectPreset;
  tone?: 'dark' | 'light';
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  plateLabel?: string;
  filenamePlacement?: 'bottom' | 'top' | 'hero-top';
  sizes?: string;
}

const ASPECT_CLASS: Record<AspectPreset, string> = {
  '16/9': 'aspect-[16/9]',
  '3/4': 'aspect-[3/4]',
  '3/2': 'aspect-[3/2]',
  '4/3': 'aspect-[4/3]',
  '4/5': 'aspect-[4/5]',
  fill: 'h-full w-full',
};

const ASPECT_TEXT: Record<AspectPreset, string> = {
  '16/9': '16 : 9',
  '3/4': '3 : 4',
  '3/2': '3 : 2',
  '4/3': '4 : 3',
  '4/5': '4 : 5',
  fill: '16 : 9',
};

/**
 * Locked aspect-ratio photographic frame.
 * Renders the real image via Next.js <Image> when present in public/assets,
 * or a bespoke coastal-links topographic placeholder displaying the exact filename when absent.
 */
export function AssetFrame({
  filename,
  src,
  alt,
  aspect,
  tone = 'dark',
  priority = false,
  className = '',
  imgClassName = '',
  plateLabel,
  filenamePlacement = 'bottom',
  sizes = '(max-width: 768px) 100vw, 50vw',
}: AssetFrameProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  const isDark = tone === 'dark';

  return (
    <div
      className={`relative overflow-hidden ${ASPECT_CLASS[aspect]} ${
        isDark ? 'bg-[#122D23]' : 'bg-[#EAE5D8]'
      } ${className}`}
    >
      {showImage && src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`relative flex h-full w-full flex-col justify-between p-5 sm:p-7 select-none ${imgClassName} ${
            isDark
              ? 'bg-[radial-gradient(ellipse_at_72%_24%,rgba(31,92,63,0.42)_0%,rgba(14,36,28,0.94)_68%,#0B1D16_100%)] text-[#F4F1E8]'
              : 'bg-[radial-gradient(ellipse_at_70%_22%,rgba(201,154,59,0.16)_0%,rgba(234,229,216,0.92)_64%,#E1DAC9_100%)] text-[#12231B]'
          }`}
        >
          {/* Coastal topographic contour line backdrop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 400"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <g
              fill="none"
              stroke={isDark ? '#A9BDB2' : '#475A50'}
              strokeOpacity={isDark ? '0.14' : '0.16'}
              strokeWidth="1"
            >
              <path d="M-40 320 C 90 250, 210 340, 340 240 C 440 165, 530 190, 640 120" />
              <path d="M-40 280 C 100 200, 220 295, 355 195 C 455 120, 540 150, 640 80" />
              <path d="M-40 240 C 110 160, 235 245, 370 150 C 470 80, 550 110, 640 40" />
              <path d="M-40 365 C 120 305, 250 375, 390 285 C 490 220, 560 235, 640 175" />
              <ellipse cx="430" cy="145" rx="95" ry="44" transform="rotate(-14 430 145)" />
              <ellipse cx="430" cy="145" rx="54" ry="23" transform="rotate(-14 430 145)" />
            </g>
            {/* Subtle brass survey datum crosshair */}
            <g stroke="#C99A3B" strokeOpacity={isDark ? '0.45' : '0.52'} strokeWidth="1">
              <line x1="422" y1="145" x2="438" y2="145" />
              <line x1="430" y1="137" x2="430" y2="153" />
              <circle cx="430" cy="145" r="2.5" fill="#C99A3B" />
            </g>
          </svg>

          {filenamePlacement === 'hero-top' || filenamePlacement === 'top' ? (
            <div
              className={`relative z-10 flex w-full items-start justify-between gap-3 ${
                filenamePlacement === 'hero-top'
                  ? 'mx-auto max-w-[1360px] pt-20 sm:px-3 lg:px-5 lg:pr-20'
                  : 'pt-10'
              }`}
            >
              <span className="font-mono-telemetry text-[10px] sm:text-[11px] text-[#A9BDB2]/85 leading-snug">
                {plateLabel ?? 'NORTHMERE LINKS PLATE'}
              </span>
              <div className="text-right shrink-0">
                <p className="font-mono text-[11px] sm:text-[12px] tracking-[0.05em] text-[#F4F1E8]/85 whitespace-nowrap">
                  {filename}
                </p>
                <span className="font-mono-telemetry text-[10px] text-[#C99A3B] whitespace-nowrap">
                  {ASPECT_TEXT[aspect]}
                </span>
              </div>
            </div>
          ) : (
            <>
              {/* Top datum bar */}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <span
                  className={`font-mono-telemetry text-[11px] ${
                    isDark ? 'text-[#A9BDB2]' : 'text-[#475A50]'
                  }`}
                >
                  {plateLabel ?? 'NORTHMERE LINKS PLATE'}
                </span>
                <span
                  className={`font-mono-telemetry text-[11px] ${
                    isDark ? 'text-[#C99A3B]' : 'text-[#7C5A14]'
                  }`}
                >
                  {ASPECT_TEXT[aspect]}
                </span>
              </div>

              {/* Bottom exact filename indicator */}
              <div className="relative z-10 mt-auto pt-8">
                <div
                  className={`h-px w-10 mb-3 ${
                    isDark ? 'bg-[#C99A3B]/60' : 'bg-[#7C5A14]/45'
                  }`}
                />
                <p
                  className={`font-mono text-[12px] tracking-[0.06em] break-all ${
                    isDark ? 'text-[#F4F1E8]/90' : 'text-[#12231B]/90'
                  }`}
                >
                  {filename}
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
