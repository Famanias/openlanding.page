'use client';

import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const KILN_EASE = [0.22, 1, 0.36, 1] as const;

export const KILN_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 28,
  mass: 0.9,
};

export const MICRO_SPRING = {
  type: 'spring' as const,
  stiffness: 460,
  damping: 32,
  mass: 0.7,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some' as const,
};

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="scroll-progress-rail"
      style={{ scaleX }}
    />
  );
}

interface MaskLineRevealProps {
  children?: React.ReactNode;
  lines?: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  mount?: boolean;
}

export function MaskLineReveal({
  children,
  lines,
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.085,
  duration = 0.72,
  mount = false,
}: MaskLineRevealProps) {
  if (lines && lines.length > 0) {
    const lineVariants = {
      hidden: { y: '108%', opacity: 0.001 },
      visible: (lineDelay: number) => ({
        y: '0%',
        opacity: 1,
        transition: {
          duration,
          delay: lineDelay,
          ease: KILN_EASE,
        },
      }),
    };

    return (
      <motion.span
        className={className}
        style={{ display: 'block' }}
        initial="hidden"
        {...(mount
          ? { animate: 'visible' }
          : { whileInView: 'visible', viewport: VIEWPORT_ONCE })}
      >
        {lines.map((line, index) => {
          const lineDelay = delay + index * stagger;
          return (
            <span
              key={`${line}-${index}`}
              style={{
                display: 'block',
                overflow: 'hidden',
                paddingBottom: '0.06em',
                marginBottom: '-0.06em',
              }}
            >
              <motion.span
                className={lineClassName}
                custom={lineDelay}
                variants={lineVariants}
                style={{ display: 'block', willChange: 'transform, opacity' }}
              >
                {line}
              </motion.span>
            </span>
          );
        })}
      </motion.span>
    );
  }

  const singleVariants = {
    hidden: { y: '106%', opacity: 0.001 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: { duration, delay, ease: KILN_EASE },
    },
  };

  return (
    <motion.div
      className={className}
      style={{
        overflow: 'hidden',
        paddingBottom: '0.05em',
        marginBottom: '-0.05em',
      }}
      initial="hidden"
      {...(mount
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: VIEWPORT_ONCE })}
    >
      <motion.div
        className={lineClassName}
        variants={singleVariants}
        style={{ willChange: 'transform, opacity' }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

type ApertureDirection = 'bottom' | 'left' | 'right' | 'top';

const APERTURE_CLIP: Record<ApertureDirection, string> = {
  bottom: 'inset(100% 0% 0% 0%)',
  top: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
};

interface ApertureFrameProps {
  children: React.ReactNode;
  className?: string;
  direction?: ApertureDirection;
  delay?: number;
  duration?: number;
  mount?: boolean;
  scaleFrom?: number;
}

export function ApertureFrame({
  children,
  className = '',
  direction = 'bottom',
  delay = 0,
  duration = 0.82,
  mount = false,
  scaleFrom = 1.07,
}: ApertureFrameProps) {
  const initialClip = APERTURE_CLIP[direction];

  const clipVariants = {
    hidden: { clipPath: initialClip, opacity: 0.001 },
    visible: {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      transition: { duration, delay, ease: KILN_EASE },
    },
  };

  const scaleVariants = {
    hidden: { scale: scaleFrom },
    visible: {
      scale: 1,
      transition: { duration: duration + 0.14, delay, ease: KILN_EASE },
    },
  };

  return (
    <motion.div
      className={`aperture-frame ${className}`.trim()}
      initial="hidden"
      {...(mount
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: VIEWPORT_ONCE })}
    >
      <motion.div
        variants={clipVariants}
        style={{
          willChange: 'clip-path, opacity',
          width: '100%',
          height: '100%',
        }}
      >
        <motion.div
          className="aperture-frame-inner"
          variants={scaleVariants}
          style={{ willChange: 'transform', width: '100%', height: '100%' }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

interface ParallaxPlateProps {
  children: React.ReactNode;
  className?: string;
  range?: number;
}

export function ParallaxPlate({
  children,
  className = '',
  range = 18,
}: ParallaxPlateProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);

  return (
    <div ref={ref} className={`parallax-plate ${className}`.trim()}>
      <motion.div
        className="parallax-plate-inner"
        style={{ y, willChange: 'transform' }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface DigitTickProps {
  value: string | number;
  className?: string;
}

export function DigitTick({ value, className = '' }: DigitTickProps) {
  return (
    <span className={`digit-tick-wrap ${className}`.trim()}>
      <motion.span
        key={String(value)}
        className="digit-tick-val"
        initial={{ y: 8, opacity: 0.35 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.24, ease: KILN_EASE }}
      >
        {value}
      </motion.span>
    </span>
  );
}
