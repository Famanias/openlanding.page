'use client';

import React, { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  DURATION_REVEAL,
  EASE_ARCHITECTURAL,
  REVEAL_VIEWPORT,
  SPRING_SNAP,
} from '../../../lib/motionTokens';
import { useSafeReducedMotion } from './useSafeReducedMotion';

type RevealTag = 'div' | 'article' | 'li' | 'section';

interface RevealProps {
  children: React.ReactNode;
  as?: RevealTag;
  delay?: number;
  y?: number;
  hoverY?: number;
  className?: string;
  style?: React.CSSProperties;
  onMouseEnter?: () => void;
}

const MOTION_TAGS = {
  div: motion.div,
  article: motion.article,
  li: motion.li,
  section: motion.section,
} as const;

/**
 * Shared one-shot architectural content reveal (`opacity` + `y` only).
 * Uses `useInView(..., { once: true, amount: 0.2 })` so revealed content never
 * re-hides on scroll up, immediately settles under reduced motion, and releases
 * `will-change` once complete.
 */
export function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 22,
  hoverY,
  className,
  style,
  onMouseEnter,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, REVEAL_VIEWPORT);
  const prefersReducedMotion = useSafeReducedMotion();
  const [animating, setAnimating] = useState(true);
  const MotionTag = MOTION_TAGS[as];

  const isRevealed = prefersReducedMotion || isInView;

  const mergedStyle: React.CSSProperties = {
    ...style,
    willChange:
      !prefersReducedMotion && isRevealed && animating
        ? 'transform, opacity'
        : 'auto',
  };

  return (
    <MotionTag
      ref={ref as React.Ref<never>}
      data-reveal-item
      initial={{ opacity: 0, y }}
      animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{
        duration: prefersReducedMotion ? 0 : DURATION_REVEAL,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EASE_ARCHITECTURAL,
      }}
      whileHover={
        !prefersReducedMotion && typeof hoverY === 'number'
          ? { y: hoverY, transition: SPRING_SNAP }
          : undefined
      }
      onAnimationComplete={() => {
        if (isRevealed) setAnimating(false);
      }}
      onMouseEnter={onMouseEnter}
      className={className}
      style={mergedStyle}
    >
      {children}
    </MotionTag>
  );
}
