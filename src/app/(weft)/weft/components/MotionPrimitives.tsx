'use client';

import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useReducedMotion,
  type HTMLMotionProps,
} from 'motion/react';

export const EASE_PRECISION: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 30,
  mass: 0.6,
};

interface MagneticButtonProps
  extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: React.ReactNode;
  maxOffset?: number;
  withSheen?: boolean;
}

/**
 * Tactile spring-damped magnetic button for primary beveled iris CTAs.
 * Pulls subtly within ±maxOffset px on fine pointers, includes a subtle
 * diagonal specular sheen pass on hover, and cleanly disables motion
 * under prefers-reduced-motion or coarse touch pointers.
 */
export function MagneticButton({
  children,
  className = '',
  maxOffset = 4,
  withSheen = true,
  onMouseMove,
  onMouseLeave,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.45 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (prefersReducedMotion) return;
    if (
      typeof window !== 'undefined' &&
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const clampedX = Math.max(-1, Math.min(1, relX));
    const clampedY = Math.max(-1, Math.min(1, relY));
    rawX.set(clampedX * maxOffset);
    rawY.set(clampedY * maxOffset);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={SPRING_TACTILE}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden ${className}`}
      {...rest}
    >
      {withSheen && !prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[130%] group-hover:opacity-100"
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

interface BlurRevealWordsProps {
  text: string;
  delayOffset?: number;
  stagger?: number;
  className?: string;
}

/**
 * Masked blur-to-sharp word-by-word stagger reveal for editorial hero display typography.
 */
export function BlurRevealWords({
  text,
  delayOffset = 0,
  stagger = 0.055,
  className = '',
}: BlurRevealWordsProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <motion.span
            initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{
              duration: 0.52,
              delay: delayOffset + idx * stagger,
              ease: EASE_PRECISION,
            }}
            className="inline-block will-change-transform"
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
}

/**
 * Hairline scroll progress indicator mounted along the bottom border of the sticky navbar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#A5B4FC] via-[#6366F1] to-[#4F46E5] opacity-90"
    />
  );
}
