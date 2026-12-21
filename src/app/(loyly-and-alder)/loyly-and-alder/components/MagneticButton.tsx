'use client';

import React, { useRef } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
  variant?: 'ember' | 'charred';
}

/**
 * Primary interactive button featuring:
 * - rAF pointer-tracked magnetic pull (±10px on fine pointers)
 * - Directional fill wipe (::before scaleX)
 * - Rolling dual-label swap
 * - scale(0.97) spring release
 */
export function MagneticButton({
  children,
  onClick,
  href,
  className = '',
  type = 'button',
  ariaLabel,
  variant = 'ember',
}: MagneticButtonProps) {
  const elRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number>(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const node = elRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    const mx = Math.max(-10, Math.min(10, relX * 20));
    const my = Math.max(-8, Math.min(8, relY * 16));

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      node.style.setProperty('--mx', `${mx.toFixed(1)}px`);
      node.style.setProperty('--my', `${my.toFixed(1)}px`);
    });
  };

  const handlePointerLeave = () => {
    const node = elRef.current;
    if (!node) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    node.style.setProperty('--mx', '0px');
    node.style.setProperty('--my', '0px');
  };

  const baseTone =
    variant === 'ember'
      ? 'bg-[#D45B2A] text-[#F6F2EB] border border-[#D45B2A]'
      : 'bg-[#171615] text-[#F6F2EB] border border-[#171615] hover:border-[#171615]';

  const sharedClasses = `btn-thermal inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer select-none ${baseTone} ${className}`;

  const content = (
    <span className="btn-label-track">
      <span className="btn-label-line">{children}</span>
      <span className="btn-label-line" aria-hidden="true">
        {children}
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        href={href}
        aria-label={ariaLabel}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick();
          }
        }}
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
        elRef.current = node;
      }}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={sharedClasses}
    >
      {content}
    </button>
  );
}
