'use client';
/* eslint-disable @next/next/no-img-element */

import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { IMAGE_MANIFEST, type ImageId } from '../data/images';
import {
  clampMagneticOffset,
  computeParallaxRange,
  splitHeadlineChunks,
  type ParallaxStrength,
} from '../lib/motionMath';

export const GALLERY_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];
export const TACTILE_SPRING = { type: 'spring' as const, stiffness: 460, damping: 32, mass: 0.7 };
export const PILL_SPRING = { type: 'spring' as const, stiffness: 420, damping: 34, mass: 0.8 };
export const DRAWER_SPRING = { type: 'spring' as const, stiffness: 320, damping: 34, mass: 0.9 };
export const VIEWPORT_ONCE = { once: true, amount: 0.15 } as const;

/**
 * Top hairline reading progress indicator tracking vertical estate scroll depth.
 */
export function ScrollProgressRail() {
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2px] bg-accent"
    />
  );
}

/**
 * Style 1: Masked line/phrase baseline typographic reveal.
 * Each phrase rises smoothly from behind an invisible overflow mask with weighted gallery easing.
 */
interface MaskedHeadlineProps {
  as?: 'h1' | 'h2' | 'h3';
  text: string;
  className?: string;
  wordsPerChunk?: number;
  immediate?: boolean;
  delay?: number;
}

export function MaskedHeadline({
  as = 'h2',
  text,
  className = '',
  wordsPerChunk = 3,
  immediate = false,
  delay = 0,
}: MaskedHeadlineProps) {
  const shouldReduce = useReducedMotion();
  const chunks = splitHeadlineChunks(text, wordsPerChunk);
  const Tag = as;
  const MotionTag = motion[as];

  if (shouldReduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      aria-label={text}
      initial="hidden"
      animate={immediate ? 'visible' : undefined}
      whileInView={immediate ? undefined : 'visible'}
      viewport={immediate ? undefined : { once: true, amount: 'some' }}
    >
      {chunks.map((chunk, idx) => (
        <span
          key={`${chunk}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.06em]"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '112%', opacity: 0.001 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: {
                  duration: 0.72,
                  delay: delay + idx * 0.08,
                  ease: GALLERY_EASE,
                },
              },
            }}
          >
            {chunk}
            {idx < chunks.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/**
 * Style 2: Directional curtain clip-path reveal + pronounced scroll-linked parallax + hover aperture zoom.
 */
interface CurtainPhotoProps {
  id: ImageId;
  priority?: boolean;
  frameClassName?: string;
  roundedClassName?: string;
  imgClassName?: string;
  aspectRatio?: string;
  parallaxStrength?: ParallaxStrength;
  curtain?: boolean;
  hoverZoom?: boolean;
  roundedPx?: number;
}

export function CurtainPhoto({
  id,
  priority = false,
  frameClassName = '',
  roundedClassName = 'rounded-3xl',
  imgClassName = '',
  aspectRatio,
  parallaxStrength = 'medium',
  curtain = true,
  hoverZoom = false,
  roundedPx = 24,
}: CurtainPhotoProps) {
  const asset = IMAGE_MANIFEST[id];
  const [failedId, setFailedId] = useState<ImageId | null>(null);
  const failed = failedId === id;
  const ratio = aspectRatio ?? asset.aspectRatio;
  const frameRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const parallax = computeParallaxRange(parallaxStrength, shouldReduce);
  const rawY = useTransform(scrollYProgress, [0, 1], parallax.yRange);
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 26, mass: 0.25 });

  if (failed) {
    return (
      <div
        ref={frameRef}
        className={`relative flex items-center justify-center overflow-hidden bg-paper-3 p-4 text-center text-sm text-ink-secondary ${roundedClassName} ${frameClassName}`.trim()}
        style={{ aspectRatio: ratio }}
        role="img"
        aria-label={asset.alt}
      >
        <span className="max-w-[36ch] leading-relaxed">{asset.alt}</span>
      </div>
    );
  }

  const clipClosed = `inset(12% 0% 0% 0% round ${roundedPx}px)`;
  const clipOpen = `inset(0% 0% 0% 0% round ${roundedPx}px)`;

  return (
    <motion.div
      ref={frameRef}
      initial={
        !shouldReduce && curtain
          ? { clipPath: clipClosed, opacity: 0.7 }
          : undefined
      }
      whileInView={
        !shouldReduce && curtain
          ? { clipPath: clipOpen, opacity: 1 }
          : undefined
      }
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.9, ease: GALLERY_EASE }}
      className={`relative overflow-hidden bg-paper-3 ${roundedClassName} ${frameClassName}`.trim()}
      style={{ aspectRatio: ratio }}
    >
      <motion.div
        style={{
          y: parallaxStrength === 'none' || shouldReduce ? 0 : smoothY,
          scale: parallax.overscanScale,
        }}
        className="h-full w-full will-change-transform"
      >
        <motion.div
          initial={!shouldReduce && curtain ? { scale: 1.12 } : undefined}
          whileInView={!shouldReduce && curtain ? { scale: 1 } : undefined}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, ease: GALLERY_EASE }}
          className="h-full w-full"
        >
          <img
            src={asset.src}
            alt={asset.alt}
            width={asset.width}
            height={asset.height}
            loading={priority ? undefined : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            referrerPolicy="no-referrer"
            onError={() => setFailedId(id)}
            className={`block h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out)] ${
              hoverZoom ? 'group-hover:scale-[1.05]' : ''
            } ${imgClassName}`.trim()}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Style 5: Magnetic pull + tactile spring hover lift & press detent button.
 * Pointer pull runs strictly via motion values on fine-pointer devices (zero re-renders).
 */
interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  magnetic?: boolean;
  maxPullPx?: number;
  children: React.ReactNode;
}

export function MagneticButton({
  magnetic = true,
  maxPullPx = 5.5,
  className = '',
  children,
  disabled,
  onClick,
  onPointerMove,
  onPointerLeave,
  type = 'button',
  ...rest
}: MagneticButtonProps) {
  const shouldReduce = useReducedMotion() ?? false;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 });

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(event);
    if (!magnetic || disabled || shouldReduce) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const offset = clampMagneticOffset({
      pointerX: event.clientX,
      pointerY: event.clientY,
      rectLeft: rect.left,
      rectTop: rect.top,
      rectWidth: rect.width,
      rectHeight: rect.height,
      maxPullPx,
    });
    x.set(offset.x);
    y.set(offset.y);
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(event);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={magnetic && !shouldReduce ? { x: springX, y: springY } : undefined}
      whileHover={disabled || shouldReduce ? undefined : { scale: 1.02 }}
      whileTap={disabled || shouldReduce ? undefined : { scale: 0.96 }}
      transition={TACTILE_SPRING}
      className={className}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}

/**
 * Animated rolling counter tick for bag counts, quantities, and totals.
 */
interface RollingNumberProps {
  value: number | string;
  className?: string;
}

export function RollingNumber({ value, className = '' }: RollingNumberProps) {
  const shouldReduce = useReducedMotion() ?? false;

  if (shouldReduce) {
    return <span className={`inline-block tabular-nums ${className}`.trim()}>{value}</span>;
  }

  return (
    <span className={`relative inline-flex overflow-hidden align-baseline tabular-nums ${className}`.trim()}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={String(value)}
          initial={{ y: '75%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-75%', opacity: 0 }}
          transition={TACTILE_SPRING}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Style 4: Staggered architectural container & item reveal.
 */
export function StaggerBand({
  children,
  className = '',
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const shouldReduce = useReducedMotion() ?? false;

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const shouldReduce = useReducedMotion() ?? false;

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.68, ease: GALLERY_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle horizontal micro-shake feedback on validation error.
 */
export function ShakeOnError({
  shakeKey,
  children,
  className = '',
}: {
  shakeKey: number;
  children: React.ReactNode;
  className?: string;
}) {
  const shouldReduce = useReducedMotion() ?? false;

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      key={shakeKey}
      animate={shakeKey > 0 ? { x: [0, -6, 5, -3, 2, 0] } : undefined}
      transition={{ duration: 0.34, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
