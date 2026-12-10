'use client';

import React, { useRef } from 'react';

interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  hoverLabel?: string;
  icon?: React.ReactNode;
  variant?: 'ember' | 'dark' | 'outline-light';
}

export default function MagneticButton({
  label,
  hoverLabel,
  icon,
  variant = 'ember',
  className = '',
  onClick,
  type = 'button',
  ...rest
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse' || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    const maxPull = 10;
    const mx = Math.max(-maxPull, Math.min(maxPull, relX * maxPull * 2));
    const my = Math.max(-maxPull, Math.min(maxPull, relY * maxPull * 2));

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!btnRef.current) return;
      btnRef.current.style.setProperty('--mx', `${mx.toFixed(1)}px`);
      btnRef.current.style.setProperty('--my', `${my.toFixed(1)}px`);
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (!btnRef.current) return;
    btnRef.current.style.setProperty('--mx', '0px');
    btnRef.current.style.setProperty('--my', '0px');
  };

  const variantClasses =
    variant === 'ember'
      ? 'bg-[#9E3321] text-[#F5F1E9]'
      : variant === 'dark'
      ? 'bg-[#121113] text-[#F5F1E9]'
      : 'bg-transparent text-[#F5F1E9] border border-[#F5F1E9]/35 hover:border-[#C88A1E]';

  return (
    <button
      ref={btnRef}
      type={type}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      className={`btn-forge-cta inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold tracking-[0.02em] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A1E] ${variantClasses} ${className}`}
      {...rest}
    >
      <span className="btn-label-stack">
        <span>{label}</span>
        <span aria-hidden="true">{hoverLabel ?? label}</span>
      </span>
      {icon && <span className="shrink-0">{icon}</span>}
    </button>
  );
}
