'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  addHostScrollListener,
  getHostScrollRange,
  getHostScrollY,
} from '../lib/hostScroll';
import { computeMagneticOffset } from '../lib/motion-physics';

interface RippleStamp {
  id: number;
  x: number;
  y: number;
}

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  rippleColor?: string;
  ariaLabel?: string;
  strength?: number;
  maxOffsetPx?: number;
}

/**
 * Weighted tactile button/link with subtle magnetic cursor attraction
 * and an expanding bronze ripple pulse on every click or tap.
 */
export function MagneticButton({
  children,
  onClick,
  href,
  type = 'button',
  className = '',
  rippleColor = 'rgba(242, 237, 228, 0.32)',
  ariaLabel,
  strength = 0.24,
  maxOffsetPx = 9,
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const rippleIdRef = useRef(0);
  const [ripples, setRipples] = useState<RippleStamp[]>([]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 22, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 220, damping: 22, mass: 0.45 });

  const handlePointerMove = (event: React.PointerEvent) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offset = computeMagneticOffset(
      event.clientX,
      event.clientY,
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      strength,
      maxOffsetPx
    );
    rawX.set(offset.x);
    rawY.set(offset.y);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const triggerRipple = (event: React.PointerEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const id = ++rippleIdRef.current;
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    setRipples((prev) => [...prev.slice(-3), { id, x: px, y: py }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 620);
  };

  const sharedMotionProps = {
    ref,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    onPointerDown: triggerRipple,
    style: prefersReducedMotion ? undefined : { x, y },
    whileTap: prefersReducedMotion ? undefined : { scale: 0.965 },
    transition: { type: 'spring' as const, stiffness: 320, damping: 24 },
    className: `relative overflow-hidden ${className}`,
    'aria-label': ariaLabel,
  };

  const rippleLayer = (
    <AnimatePresence>
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0.72 }}
          animate={{ scale: 4.2, opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: r.x,
            top: r.y,
            width: 68,
            height: 68,
            background: `radial-gradient(circle, ${rippleColor} 0%, transparent 72%)`,
          }}
        />
      ))}
    </AnimatePresence>
  );

  if (href) {
    return (
      <motion.a href={href} onClick={onClick} {...sharedMotionProps}>
        <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
          {children}
        </span>
        {rippleLayer}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} {...sharedMotionProps}>
      <span className="relative z-10 inline-flex w-full items-center justify-center gap-2.5">
        {children}
      </span>
      {rippleLayer}
    </motion.button>
  );
}

/**
 * Editorial link with a smooth directional bronze hairline underline wipe on hover.
 */
export function TactileLink({
  href,
  children,
  onClick,
  className = '',
  lineColor = 'bg-[#c46a2b]',
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  lineColor?: string;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group relative inline-block whitespace-nowrap shrink-0 py-1 ${className}`}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 ${lineColor}`}
      />
    </a>
  );
}

/**
 * Ultra-thin molten-bronze reading filament pinned directly beneath the top bar.
 */
export function ScrollProgressFilament() {
  const scrollYProgress = useMotionValue(0);
  useEffect(() => {
    const update = () => {
      const max = getHostScrollRange();
      scrollYProgress.set(max > 0 ? Math.min(1, Math.max(0, getHostScrollY() / max)) : 0);
    };
    update();
    const removeScroll = addHostScrollListener(update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      removeScroll();
      window.removeEventListener('resize', update);
    };
  }, [scrollYProgress]);
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed inset-x-0 top-14 z-50 h-[2px] bg-gradient-to-r from-[#8f4c1f] via-[#c46a2b] to-[#e6b38a] lg:top-16"
    />
  );
}

interface LouverWipeProps {
  fromColor: string;
  toColor: string;
  direction?: 'dark-to-stone' | 'stone-to-dark' | 'dark-to-dark';
  label?: string;
}

const WIPE_SLATS = [0, 1, 2, 3, 4, 5, 6, 7];

/**
 * Architectural bronze louver wipe transition separating major story chapters.
 * Scrubs horizontal/angled bronze shutter slats cleanly across scroll progress
 * while morphing smoothly from the preceding surface color into the next.
 */
export function LouverWipe({
  fromColor,
  toColor,
  direction = 'dark-to-stone',
  label,
}: LouverWipeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });

  const labelX = useTransform(smooth, [0, 1], ['-4%', '4%']);
  const labelOpacity = useTransform(smooth, [0.18, 0.5, 0.85], [0, 0.85, 0]);

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="h-14 w-full"
        style={{
          background: `linear-gradient(180deg, ${fromColor} 0%, ${toColor} 100%)`,
        }}
      />
    );
  }

  const edgeColor =
    direction === 'stone-to-dark'
      ? 'rgba(196, 106, 43, 0.42)'
      : 'rgba(215, 143, 86, 0.32)';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative h-28 w-full overflow-hidden sm:h-36"
      style={{ backgroundColor: fromColor }}
    >
      {/* Revealed destination color band */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{ backgroundColor: toColor }}
      />

      {/* Eight staggered bronze louver slats pivoting open with scroll */}
      <div className="relative flex h-full w-full flex-col">
        {WIPE_SLATS.map((index) => (
          <LouverSlat
            key={index}
            index={index}
            total={WIPE_SLATS.length}
            progress={smooth}
            fromColor={fromColor}
            toColor={toColor}
            edgeColor={edgeColor}
          />
        ))}
      </div>

      {label && (
        <motion.div
          style={{ x: labelX, opacity: labelOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span
            className={`font-mono text-[11px] tracking-[0.26em] uppercase ${
              direction === 'dark-to-stone'
                ? 'text-[#f2ede4]/90'
                : 'text-[#e39b64]/90'
            }`}
          >
            {label}
          </span>
        </motion.div>
      )}
    </div>
  );
}

function LouverSlat({
  index,
  total,
  progress,
  fromColor,
  toColor,
  edgeColor,
}: {
  index: number;
  total: number;
  progress: ReturnType<typeof useSpring>;
  fromColor: string;
  toColor: string;
  edgeColor: string;
}) {
  const start = 0.08 + (index / total) * 0.32;
  const end = start + 0.34;
  const scaleY = useTransform(progress, [start, end], [1, 0]);
  const xShift = useTransform(
    progress,
    [start, end],
    [0, index % 2 === 0 ? 18 : -18]
  );

  const ratio = index / Math.max(1, total - 1);
  const slatBg =
    ratio < 0.5
      ? `linear-gradient(90deg, ${fromColor} 0%, #2a1f16 50%, ${fromColor} 100%)`
      : `linear-gradient(90deg, #1b1510 0%, #463120 48%, #16120e 100%)`;

  return (
    <div
      className="relative flex-1 overflow-hidden"
      style={{ backgroundColor: toColor }}
    >
      <motion.div
        style={{
          scaleY,
          x: xShift,
          transformOrigin: index % 2 === 0 ? 'top center' : 'bottom center',
          background: slatBg,
          borderBottom: `1px solid ${edgeColor}`,
        }}
        className="absolute inset-0 will-change-transform"
      />
    </div>
  );
}

/**
 * Editorial frame adding subtle directional bronze light sheen and depth scale on hover.
 */
export function SheenFrame({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [sheen, setSheen] = useState({ x: 50, y: 50, active: false });
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.PointerEvent) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setSheen({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setSheen((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: sheen.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${sheen.x}% ${sheen.y}%, rgba(227, 155, 100, 0.2), transparent 62%)`,
          }}
        />
      )}
    </div>
  );
}
