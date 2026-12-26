'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import SafeImage from './SafeImage';

/** Shared warm editorial glide easing curve */
export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Shared tactile spring for layoutId indicators and icon pops */
export const TACTILE_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 20,
}: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxImageFrameProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  fallbackLabel?: string;
  driftPx?: number;
}

export function ParallaxImageFrame({
  src,
  alt,
  sizes,
  className = '',
  imageClassName = '',
  fallbackLabel,
  driftPx = 22,
}: ParallaxImageFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const y = useTransform(smoothProgress, [0, 1], [-driftPx, driftPx]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [1.11, 1.07, 1.11]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 will-change-transform"
      >
        <SafeImage
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className={`object-cover ${imageClassName}`}
          fallbackLabel={fallbackLabel}
        />
      </motion.div>
    </div>
  );
}

interface SlidingUnderlineLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  underlineClassName?: string;
  onClick?: () => void;
}

export function SlidingUnderlineLink({
  href,
  children,
  className = '',
  underlineClassName = 'bg-current',
  onClick,
}: SlidingUnderlineLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group relative inline-flex items-center whitespace-nowrap shrink-0 py-1 ${className}`}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 ${underlineClassName}`}
      />
    </a>
  );
}
