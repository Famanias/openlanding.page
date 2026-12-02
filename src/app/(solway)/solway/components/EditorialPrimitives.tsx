'use client';

import {
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  computeMagneticOffset,
  computeWordDelay,
  mapScrollToCurtainInset,
  tokenizeEditorialSegments,
  type EditorialSegment,
} from '../lib/motionMath';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MaskedLine({
  children,
  delay = 0,
  className = '',
  as = 'span',
  immediate = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'span' | 'div';
  immediate?: boolean;
}) {
  const Wrapper = as;
  return (
    <Wrapper className={`block overflow-hidden pt-1 -mt-1 pb-2.5 -mb-2.5 ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '100%', opacity: 0.01 }}
        {...(immediate
          ? { animate: { y: '0%', opacity: 1 } }
          : {
              whileInView: { y: '0%', opacity: 1 },
              viewport: { once: true, amount: 'some' },
            })}
        transition={{
          duration: 0.75,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.span>
    </Wrapper>
  );
}

/**
 * Word-by-word masked serif reveal preserving italic emphasis and descender room.
 */
export function WordReveal({
  text,
  lines,
  delay = 0,
  step = 0.045,
  maxSpread = 0.55,
  immediate = false,
  className = '',
}: {
  text?: string;
  lines?: EditorialSegment[][];
  delay?: number;
  step?: number;
  maxSpread?: number;
  immediate?: boolean;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const normalizedLines: EditorialSegment[][] =
    lines ?? (text ? [[{ text }]] : []);
  const tokenizedLines = tokenizeEditorialSegments(normalizedLines);

  if (prefersReducedMotion) {
    return (
      <span className={className}>
        {tokenizedLines.map((line, lineIdx) => (
          <span key={lineIdx} className={tokenizedLines.length > 1 ? 'block' : 'inline'}>
            {line.map((token, idx) => (
              <span key={`${token.word}-${token.index}`}>
                {token.italic ? (
                  <em className="italic font-normal">{token.word}</em>
                ) : (
                  token.word
                )}
                {idx < line.length - 1 ? ' ' : ''}
              </span>
            ))}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={className}>
      {tokenizedLines.map((line, lineIdx) => (
        <span
          key={lineIdx}
          className={tokenizedLines.length > 1 ? 'block' : 'inline'}
        >
          {line.map((token, idx) => {
            const wordDelay = computeWordDelay(
              token.index,
              delay,
              step,
              maxSpread
            );
            return (
              <span
                key={`${token.word}-${token.index}`}
                className="inline-block overflow-hidden align-top pt-1 -mt-1 pb-2.5 -mb-2.5"
              >
                <motion.span
                  className="inline-block will-change-transform"
                  initial={{ y: '108%', opacity: 0.01 }}
                  {...(immediate
                    ? { animate: { y: '0%', opacity: 1 } }
                    : {
                        whileInView: { y: '0%', opacity: 1 },
                        viewport: { once: true, amount: 'some' },
                      })}
                  transition={{
                    duration: 0.72,
                    delay: wordDelay,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  {token.italic ? (
                    <em className="italic font-normal">{token.word}</em>
                  ) : (
                    token.word
                  )}
                </motion.span>
                {idx < line.length - 1 ? '\u00A0' : ''}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

/**
 * Architectural 1px hairline rule that draws horizontally from left to right on reveal.
 */
export function HairlineRule({
  className = '',
  delay = 0,
  immediate = false,
  tone = 'subtle',
}: {
  className?: string;
  delay?: number;
  immediate?: boolean;
  tone?: 'subtle' | 'moss' | 'faint';
}) {
  const prefersReducedMotion = useReducedMotion();
  const toneClass =
    tone === 'moss'
      ? 'bg-[#7D856E]/35'
      : tone === 'faint'
        ? 'bg-white/[0.06]'
        : 'bg-white/[0.09]';

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className={`h-px w-full ${toneClass} ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.2 }}
      {...(immediate
        ? { animate: { scaleX: 1, opacity: 1 } }
        : {
            whileInView: { scaleX: 1, opacity: 1 },
            viewport: { once: true, amount: 'some' },
          })}
      transition={{
        duration: 0.85,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={`h-px w-full origin-left will-change-transform ${toneClass} ${className}`}
    />
  );
}

/**
 * Scroll-scrubbed editorial image curtain with internal vertical parallax depth.
 */
export function ScrubbedCurtain({
  children,
  className = '',
  radiusPx = 16,
  maxInsetPct = 11,
  parallaxPct = 7,
}: {
  children: ReactNode;
  className?: string;
  radiusPx?: number;
  maxInsetPct?: number;
  parallaxPct?: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  });

  const clipPath = useTransform(smoothProgress, (value) => {
    const topInset = mapScrollToCurtainInset(value, maxInsetPct);
    return `inset(${topInset}% 0% 0% 0% round ${radiusPx}px)`;
  });

  const innerY = useTransform(
    smoothProgress,
    [0, 1],
    [`-${parallaxPct}%`, `${parallaxPct}%`]
  );
  const innerScale = useTransform(smoothProgress, [0, 0.55, 1], [1.13, 1.06, 1.02]);

  if (prefersReducedMotion) {
    return (
      <div
        ref={containerRef}
        className={`relative overflow-hidden ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={containerRef}
      style={{ clipPath }}
      className={`relative overflow-hidden will-change-[clip-path] ${className}`}
    >
      <motion.div
        style={{ y: innerY, scale: innerScale }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Tactile magnetic button with clamped circular spring pull on desktop fine pointers.
 */
export function MagneticButton({
  children,
  className = '',
  maxOffset = 7,
  strength = 0.28,
  onPointerMove,
  onPointerLeave,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  maxOffset?: number;
  strength?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.4 });

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(e);
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const { x, y } = computeMagneticOffset(
      e.clientX,
      e.clientY,
      rect,
      maxOffset,
      strength
    );
    rawX.set(x);
    rawY.set(y);
  };

  const handlePointerLeave = (e: ReactPointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(e);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      {...(rest as Record<string, unknown>)}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.975 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
    >
      {children}
    </motion.button>
  );
}

export function EditorialPhoto({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#191E1A] via-[#101311] to-[#0A0B0A]">
      {!failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`object-cover ${className}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(92,99,80,0.28),transparent_60%),linear-gradient(180deg,#141815_0%,#0A0B0A_100%)] p-6 text-center">
          <Image
            src="/templates/solway/solway-emblem.svg"
            alt=""
            width={28}
            height={28}
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="mb-3 h-7 w-7 opacity-40"
          />
          {fallbackTitle ? (
            <span className="font-serif text-lg text-[#A3A69E]">
              {fallbackTitle}
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
}
