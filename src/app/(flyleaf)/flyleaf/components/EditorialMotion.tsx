'use client';

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import Image from 'next/image';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  clampPointerMotion,
  formatMetricValue,
  parseMetricDisplay,
} from '../lib/flyleaf-logic';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Razor-thin 2px deep-pine reading rail tucked directly under the sticky navbar.
 */
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#15362B]/80 pointer-events-none"
    />
  );
}

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

/**
 * Smooth tabular numeral counter that interpolates on viewport entry
 * and whenever the target value prop updates (e.g. Monthly <-> Annual toggle).
 */
export function AnimatedCounter({ value, className = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const prevNumericRef = useRef<number | null>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = parseMetricDisplay(value);
    if (!parsed || prefersReducedMotion) {
      prevNumericRef.current = parsed?.value ?? null;
      return;
    }

    if (!inView) return;

    const startVal =
      prevNumericRef.current !== null
        ? prevNumericRef.current
        : parsed.value * 0.72;

    const controls = animate(startVal, parsed.value, {
      duration: prevNumericRef.current !== null ? 0.45 : 0.85,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => {
        setDisplay(formatMetricValue(parsed, latest));
      },
      onComplete: () => {
        setDisplay(value);
        prevNumericRef.current = parsed.value;
      },
    });

    return () => controls.stop();
  }, [value, inView, prefersReducedMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefersReducedMotion ? value : display}
    </span>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Calm magnetic hover attraction capped at ±4px, active only on fine pointers.
 */
export function MagneticButton({
  children,
  className = '',
  strength = 4,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 280, damping: 24, mass: 0.4 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(clampPointerMotion(normX, strength));
    rawY.set(clampPointerMotion(normY, strength));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? undefined : { x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface EditorialTiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  sheen?: 'light' | 'dark';
}

/**
 * Subtle 3D tilt wrapper (±2.2deg max) with whisper-soft pointer sheen.
 */
export function EditorialTiltCard({
  children,
  className = '',
  maxTilt = 2.2,
  sheen = 'light',
}: EditorialTiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const sheenOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 26 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 26 });

  const sheenBackground = useMotionTemplate`radial-gradient(320px circle at ${pointerX}% ${pointerY}%, ${
    sheen === 'dark'
      ? 'rgba(230, 239, 234, 0.09)'
      : 'rgba(21, 54, 43, 0.045)'
  }, transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    rawRotateY.set(clampPointerMotion(relX * 2 - 1, maxTilt));
    rawRotateX.set(clampPointerMotion(-(relY * 2 - 1), maxTilt));
    pointerX.set(relX * 100);
    pointerY.set(relY * 100);
    sheenOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    sheenOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 950,
              transformStyle: 'preserve-3d',
            }
      }
      className={`relative ${className}`}
    >
      {children}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            background: sheenBackground,
            opacity: sheenOpacity,
          }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      )}
    </motion.div>
  );
}

interface SectionCurtainProps {
  children: ReactNode;
  className?: string;
}

/**
 * Scroll-linked editorial section curtain reveal with a gentle clip-path rise
 * and a subtle top hairline sweep.
 */
export function SectionCurtain({ children, className = '' }: SectionCurtainProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, clipPath: 'inset(0% 0% 4% 0%)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface EditorialPhotoProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
}

/**
 * Resilient Next.js Image wrapper with warm sage/alabaster fallback state.
 */
export function EditorialPhoto({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes,
  className = '',
  priority = false,
}: EditorialPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br from-[#E6EFEA] via-[#EEF3F0] to-[#DCE4DF] flex items-center justify-center p-4 text-center ${className}`}
      >
        <span className="font-serif italic text-[13px] text-[#5F736B]">
          {alt}
        </span>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? '100vw'}
        priority={priority}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 400}
      height={height ?? 400}
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
