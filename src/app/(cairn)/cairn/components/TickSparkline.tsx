'use client';

import { motion } from 'motion/react';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface TickSparklineProps {
  values: number[];
  height?: number;
  accentIndices?: number[];
  variant?: 'cobalt' | 'navy' | 'advisory' | 'envelope';
  animateOnMount?: boolean;
  ariaLabel: string;
}

export function TickSparkline({
  values,
  height = 34,
  accentIndices = [],
  variant = 'cobalt',
  animateOnMount = false,
  ariaLabel,
}: TickSparklineProps) {
  const count = values.length;
  const barWidth = 2.4;
  const gap = 3.2;
  const viewWidth = count * barWidth + (count - 1) * gap;
  const accentSet = new Set(accentIndices);

  const getFill = (value: number, index: number): string => {
    if (variant === 'advisory') {
      if (value >= 0.78) return '#D97706';
      if (value >= 0.58) return '#1D5BBF';
      return '#94A3B8';
    }
    if (variant === 'envelope') {
      const distFromEdge = Math.min(index, count - 1 - index);
      if (distFromEdge >= 5) return '#132D54';
      if (distFromEdge >= 2) return '#1D5BBF';
      return '#CBD5E1';
    }
    if (accentSet.has(index)) {
      return '#1D5BBF';
    }
    if (variant === 'navy') {
      return value >= 0.85 ? '#132D54' : '#94A3B8';
    }
    return value >= 0.7 ? '#132D54' : value >= 0.45 ? '#254D85' : '#CBD5E1';
  };

  return (
    <svg
      viewBox={`0 0 ${viewWidth} ${height}`}
      className="w-full overflow-visible block"
      style={{ height }}
      role="img"
      aria-label={ariaLabel}
      preserveAspectRatio="none"
    >
      {/* Subtle calibrated baseline hairline */}
      <line
        x1={0}
        y1={height - 0.5}
        x2={viewWidth}
        y2={height - 0.5}
        stroke="#E5E9F0"
        strokeWidth="1"
      />
      {values.map((val, idx) => {
        const clamped = Math.max(0.12, Math.min(1, val));
        const barH = Math.max(3, clamped * (height - 3));
        const x = idx * (barWidth + gap);
        const y = height - barH - 1;
        const fill = getFill(clamped, idx);

        return (
          <motion.rect
            key={idx}
            x={x}
            y={y}
            width={barWidth}
            height={barH}
            rx={1.2}
            fill={fill}
            style={{ transformOrigin: `${x + barWidth / 2}px ${height - 1}px` }}
            initial={{ scaleY: 0.12, opacity: 0.35 }}
            animate={animateOnMount ? { scaleY: 1, opacity: 1 } : undefined}
            whileInView={!animateOnMount ? { scaleY: 1, opacity: 1 } : undefined}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: Math.min(idx * 0.014, 0.38),
              ease: EDITORIAL_EASE,
            }}
          />
        );
      })}
    </svg>
  );
}
