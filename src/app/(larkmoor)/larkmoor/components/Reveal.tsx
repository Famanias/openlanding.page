'use client';

import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Enters once via IntersectionObserver (threshold: 0.15) using GPU transform + opacity.
 * Under prefers-reduced-motion, CSS immediately renders at opacity: 1 / transform: none.
 */
export function Reveal({ children, delayMs = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-revealed={revealed ? 'true' : 'false'}
      className={`reveal-item ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

interface ContourRuleProps {
  className?: string;
  tone?: 'dark' | 'light';
}

/**
 * 1px brass contour rule drawing horizontally scaleX(0 -> 1) from left on section entry.
 */
export function ContourRule({ className = '', tone = 'light' }: ContourRuleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-revealed={revealed ? 'true' : 'false'}
      className={`contour-rule h-px w-full ${
        tone === 'dark' ? 'bg-[#C99A3B]/40' : 'bg-[#C99A3B]/55'
      } ${className}`}
    />
  );
}

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'brass' | 'pine' | 'ghost';
  children: React.ReactNode;
}

/**
 * Primary CTA with fine-pointer magnetic pull (±4px max translate3d),
 * directional fill sweep, arrow glide, and tap depress.
 */
export function MagneticButton({
  variant = 'brass',
  className = '',
  children,
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (typeof window === 'undefined') return;
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    const pullX = Math.max(-4, Math.min(4, relX * 8));
    const pullY = Math.max(-4, Math.min(4, relY * 8));
    el.style.transform = `translate3d(${pullX.toFixed(2)}px, ${pullY.toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    if (btnRef.current) {
      btnRef.current.style.transform = '';
    }
  };

  const variantClass =
    variant === 'brass'
      ? 'larkmoor-cta-brass'
      : variant === 'pine'
        ? 'larkmoor-cta-pine'
        : 'larkmoor-cta-ghost';

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`larkmoor-cta ${variantClass} inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 px-6 py-3.5 text-[14px] font-medium tracking-[0.02em] cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
