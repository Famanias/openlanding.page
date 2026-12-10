'use client';

import React, { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  DURATION_HERO_HEADLINE,
  DURATION_REVEAL,
  EASE_ARCHITECTURAL,
  REVEAL_VIEWPORT,
  STAGGER,
} from '../../../lib/motionTokens';
import { useSafeReducedMotion } from './useSafeReducedMotion';

type HeadingTag = 'h1' | 'h2' | 'h3' | 'p' | 'div';

interface MaskedTextRevealProps {
  /** Full plain-text sentence exposed to screen readers on the parent element. */
  ariaLabel: string;
  /** Explicit data-defined visual lines (no runtime text splitting or reflow jitter). */
  lines: React.ReactNode[];
  as?: HeadingTag;
  /**
   * When `true` (Hero LCP guard), runs immediately at t=0 via CSS keyframes (`<= 0.6s`,
   * zero hydration wait, readable even if JS is slow or disabled).
   * When `false`, triggers once on viewport entry (`REVEAL_VIEWPORT`).
   */
  immediate?: boolean;
  className?: string;
}

/**
 * Accessible line-by-line masked headline rise:
 * - Parent carries `aria-label={ariaLabel}` so assistive tech reads the full sentence.
 * - Inner visual line spans carry `aria-hidden="true"`.
 * - Reduced motion renders final unmasked state immediately.
 */
export function MaskedTextReveal({
  ariaLabel,
  lines,
  as = 'h2',
  immediate = false,
  className = '',
}: MaskedTextRevealProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(containerRef, REVEAL_VIEWPORT);
  const prefersReducedMotion = useSafeReducedMotion();
  const [settled, setSettled] = useState(false);
  const Tag = as;

  if (immediate) {
    return (
      <Tag aria-label={ariaLabel} className={className}>
        {lines.map((line, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className="block overflow-hidden py-[0.06em] -my-[0.06em]"
          >
            <span
              data-masked-line
              className={
                prefersReducedMotion ? 'block' : 'block hero-masked-line'
              }
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      animationDuration: `${DURATION_HERO_HEADLINE}s`,
                      animationDelay: `${idx * STAGGER}s`,
                    }
              }
            >
              {line}
            </span>
          </span>
        ))}
      </Tag>
    );
  }

  const isRevealed = prefersReducedMotion || isInView;

  return (
    <Tag
      ref={containerRef as React.Ref<never>}
      aria-label={ariaLabel}
      className={className}
    >
      {lines.map((line, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="block overflow-hidden py-[0.05em] -my-[0.05em]"
        >
          <motion.span
            data-masked-line
            className="block"
            initial={{ y: '105%' }}
            animate={isRevealed ? { y: '0%' } : { y: '105%' }}
            transition={{
              duration: prefersReducedMotion ? 0 : DURATION_REVEAL,
              delay: prefersReducedMotion ? 0 : idx * STAGGER,
              ease: EASE_ARCHITECTURAL,
            }}
            onAnimationComplete={() => {
              if (isRevealed && idx === lines.length - 1) setSettled(true);
            }}
            style={{
              willChange:
                !prefersReducedMotion && isRevealed && !settled
                  ? 'transform'
                  : 'auto',
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
