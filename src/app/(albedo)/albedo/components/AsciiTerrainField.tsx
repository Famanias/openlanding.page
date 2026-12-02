'use client';

import { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { generateAsciiGrid } from '../lib/simulation';

interface AsciiTerrainFieldProps {
  seed: string;
  cols?: number;
  rows?: number;
  frequencyScale?: number;
  densityScale?: number;
  profile?: 'grid' | 'cluster' | 'ridge' | 'corridor' | 'articulated' | 'elevation' | 'canyon';
  phaseOffset?: number;
  animate?: boolean;
  tone?: 'vibrant' | 'soft' | 'banner';
  className?: string;
}

export default function AsciiTerrainField({
  seed,
  cols = 58,
  rows = 24,
  frequencyScale = 1,
  densityScale = 1,
  profile = 'grid',
  phaseOffset = 0,
  animate = true,
  tone = 'vibrant',
  className = '',
}: AsciiTerrainFieldProps) {
  const prefersReducedMotion = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!animate || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setTick((t) => (t + 1) % 360);
    }, 260);
    return () => window.clearInterval(id);
  }, [animate, prefersReducedMotion]);

  const phase = phaseOffset + (prefersReducedMotion ? 0 : tick * 0.14);

  const lines = useMemo(
    () =>
      generateAsciiGrid({
        cols,
        rows,
        seed,
        phase,
        frequencyScale,
        densityScale,
        profile,
      }),
    [cols, rows, seed, phase, frequencyScale, densityScale, profile]
  );

  const gradientClass =
    tone === 'soft'
      ? 'bg-gradient-to-br from-[#5A8BF0] via-[#8DB4FA] to-[#DCE8FD]'
      : tone === 'banner'
        ? 'bg-gradient-to-r from-[#3B6FE8] via-[#6E9BF5] to-[#B7D2FC]'
        : 'bg-gradient-to-br from-[#487BE8] via-[#87AEF8] to-[#CFE0FC]';

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden select-none pointer-events-none ${gradientClass} ${className}`}
    >
      {/* Soft radial luminance lift for depth */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 22% 18%, rgba(255,255,255,0.32) 0%, transparent 52%), radial-gradient(circle at 82% 84%, rgba(59,111,232,0.28) 0%, transparent 58%)',
        }}
      />

      {/* Subtle architectural coordinate hairlines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.16]"
        preserveAspectRatio="none"
        viewBox="0 0 600 400"
      >
        <defs>
          <pattern
            id={`grid-${seed.replace(/[^a-zA-Z0-9]/g, '')}-${profile}`}
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="white"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#grid-${seed.replace(/[^a-zA-Z0-9]/g, '')}-${profile})`}
        />
        <path
          d="M 0 280 Q 150 220 300 250 T 600 210"
          fill="none"
          stroke="white"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <path
          d="M 0 140 Q 180 190 360 120 T 600 155"
          fill="none"
          stroke="white"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
      </svg>

      {/* Monospace ASCII / dot-matrix topographic elevation field */}
      <pre className="relative z-10 w-full h-full p-4 sm:p-5 font-mono text-[10px] sm:text-[11px] leading-[1.45] tracking-[0.22em] text-white/55 overflow-hidden whitespace-pre">
        {lines.join('\n')}
      </pre>
    </div>
  );
}
