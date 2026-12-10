'use client';

import React, { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  DURATION_REVEAL,
  EASE_ARCHITECTURAL,
  IMAGE_SCALE_FROM,
  REVEAL_VIEWPORT,
} from '../../../lib/motionTokens';
import { useSafeReducedMotion } from './useSafeReducedMotion';

interface CurtainImageRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  'data-image-slot'?: string;
  'data-asset-filename'?: string;
  'data-image-prompt'?: string;
}

/**
 * One-shot editorial portrait curtain reveal:
 * - Observes an unclipped outer wrapper via `useInView` (`once: true, amount: 0.2`) so
 *   `clip-path` never starves `IntersectionObserver` of intersection area.
 * - Unmasks once via `clip-path: inset(0% 0% 100% 0%) -> inset(0% 0% 0% 0%)`.
 * - Inner media settles gently from `IMAGE_SCALE_FROM` (1.12) to `1`.
 * - Strictly one-shot, never linked to scroll, and releases `will-change` after settling.
 */
export function CurtainImageReveal({
  children,
  delay = 0,
  className = '',
  'data-image-slot': imageSlot,
  'data-asset-filename': assetFilename,
  'data-image-prompt': imagePrompt,
}: CurtainImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, REVEAL_VIEWPORT);
  const prefersReducedMotion = useSafeReducedMotion();
  const [animating, setAnimating] = useState(true);

  const isRevealed = prefersReducedMotion || isInView;

  return (
    <div
      ref={containerRef}
      data-image-slot={imageSlot}
      data-asset-filename={assetFilename}
      data-image-prompt={imagePrompt}
      className={className}
    >
      <motion.div
        data-curtain-reveal
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={
          isRevealed
            ? { clipPath: 'inset(0% 0% 0% 0%)' }
            : { clipPath: 'inset(0% 0% 100% 0%)' }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : DURATION_REVEAL,
          delay: prefersReducedMotion ? 0 : delay,
          ease: EASE_ARCHITECTURAL,
        }}
        onAnimationComplete={() => {
          if (isRevealed) setAnimating(false);
        }}
        className="relative h-full w-full"
        style={{
          willChange:
            !prefersReducedMotion && isRevealed && animating
              ? 'clip-path'
              : 'auto',
        }}
      >
        <motion.div
          initial={{ scale: IMAGE_SCALE_FROM }}
          animate={isRevealed ? { scale: 1 } : { scale: IMAGE_SCALE_FROM }}
          transition={{
            duration: prefersReducedMotion ? 0 : DURATION_REVEAL * 1.15,
            delay: prefersReducedMotion ? 0 : delay,
            ease: EASE_ARCHITECTURAL,
          }}
          className="relative h-full w-full"
          style={{
            willChange:
              !prefersReducedMotion && isRevealed && animating
                ? 'transform'
                : 'auto',
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
