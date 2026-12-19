'use client';

import React, { useRef, useEffect } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  hoverLabel?: React.ReactNode;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  variant?: 'primary' | 'oxblood' | 'outline' | 'brass';
  className?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  hoverLabel,
  onClick,
  href,
  type = 'button',
  disabled = false,
  variant = 'primary',
  className = '',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const offsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || e.pointerType !== 'mouse') return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    offsetRef.current = {
      x: Math.max(-10, Math.min(10, relX * 18)),
      y: Math.max(-6, Math.min(6, relY * 12)),
    };

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (ref.current) {
          ref.current.style.transform = `translate3d(${offsetRef.current.x.toFixed(1)}px, ${offsetRef.current.y.toFixed(1)}px, 0)`;
        }
      });
    }
  };

  const handlePointerLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const variantClasses: Record<typeof variant, string> = {
    primary:
      'bg-[#FAF6EE] text-[#171110] hover:text-[#FAF6EE] border border-[#FAF6EE] [--btn-hover-bg:#2A5E4B]',
    oxblood:
      'bg-[#2C0E16] text-[#FAF6EE] hover:text-[#FAF6EE] border border-[#2C0E16] [--btn-hover-bg:#2A5E4B]',
    brass:
      'bg-[#B98332] text-[#171110] hover:text-[#FAF6EE] border border-[#B98332] [--btn-hover-bg:#171110]',
    outline:
      'bg-transparent text-[#171110] hover:text-[#FAF6EE] border border-[#171110]/30 [--btn-hover-bg:#2C0E16]',
  };

  const sharedClasses = `baro-btn inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`;

  const content = (
    <span className="baro-btn-roll">
      <span>{children}</span>
      <span aria-hidden="true">{hoverLabel ?? children}</span>
    </span>
  );

  if (href) {
    return (
      <a
        ref={(node) => {
          ref.current = node;
        }}
        href={href}
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={sharedClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={(node) => {
        ref.current = node;
      }}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={sharedClasses}
    >
      {content}
    </button>
  );
}
