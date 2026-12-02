'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { ARCH_EASE, ARCH_VIEWPORT, HairlineRule } from './MotionPrimitives';

interface CorbelLogoProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function CorbelLogo({ tone = 'light', className = '' }: CorbelLogoProps) {
  const colorClass = tone === 'light' ? 'text-white' : 'text-[#111315]';
  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${colorClass} ${className}`}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M20 4H4V20H20V16.75H7.5V7.25H20V4Z"
          fill="currentColor"
        />
        <rect x="7.5" y="7.25" width="7" height="2.75" fill="currentColor" opacity="0.65" />
      </svg>
      <span className="text-[20px] font-semibold tracking-[-0.04em] leading-none lowercase">
        corbel
      </span>
    </span>
  );
}

interface SectionIndexProps {
  index: string;
  label: string;
  tone?: 'light' | 'dark';
  mode?: 'mount' | 'scroll';
  className?: string;
}

export function SectionIndex({
  index,
  label,
  tone = 'light',
  mode = 'scroll',
  className = '',
}: SectionIndexProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, ARCH_VIEWPORT);
  const revealed = mode === 'mount' || inView;

  const textStyles =
    tone === 'dark' ? 'text-white/80' : 'text-[#111315]/75';
  const ruleStyles =
    tone === 'dark' ? 'bg-white/35' : 'bg-[#111315]/30';

  return (
    <div
      ref={containerRef}
      className={`inline-flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] leading-none whitespace-nowrap shrink-0 ${textStyles} ${className}`}
    >
      <span className="tabular-nums">{index}</span>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={revealed ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.7, ease: ARCH_EASE }}
        style={{ transformOrigin: '0% 50%' }}
        className={`inline-block h-px w-7 ${ruleStyles}`}
      />
      <span>{label}</span>
    </div>
  );
}

interface IndustrialButtonProps {
  label: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'white' | 'dark' | 'outline';
  className?: string;
  ariaLabel?: string;
}

export function IndustrialButton({
  label,
  onClick,
  type = 'button',
  variant = 'white',
  className = '',
  ariaLabel,
}: IndustrialButtonProps) {
  const containerStyles =
    variant === 'white'
      ? 'bg-white text-[#111315] hover:bg-[#EAECEF] border border-white/80'
      : variant === 'dark'
        ? 'bg-[#111315] text-white hover:bg-[#23272D] border border-[#111315]'
        : 'bg-transparent text-[#111315] hover:bg-[#111315] hover:text-white border border-[#111315]/20';

  const iconBoxStyles =
    variant === 'white'
      ? 'bg-[#111315] text-white'
      : variant === 'dark'
        ? 'bg-white/12 text-white border border-white/15'
        : 'border border-current/20';

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`group inline-flex items-center justify-between gap-3 rounded-sm pl-4 pr-1.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315] ${containerStyles} ${className}`}
    >
      <span>{label}</span>
      {/* Dual-layer diagonal arrow slide on hover */}
      <span
        className={`relative flex h-7 w-7 items-center justify-center rounded-sm overflow-hidden ${iconBoxStyles}`}
        aria-hidden="true"
      >
        <ArrowUpRight
          aria-hidden="true"
          className="h-3.5 w-3.5 stroke-[1.75] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5"
        />
        <ArrowUpRight
          aria-hidden="true"
          className="absolute h-3.5 w-3.5 stroke-[1.75] -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
        />
      </span>
    </button>
  );
}

interface PhotoWithFallbackProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  fallbackLabel?: string;
}

export function PhotoWithFallback({
  src,
  alt,
  sizes,
  priority = false,
  className = '',
  fallbackLabel,
}: PhotoWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="absolute inset-0 flex items-end bg-gradient-to-br from-[#161B21] via-[#0E1318] to-[#080A0C] p-6"
        role="img"
        aria-label={alt}
      >
        <span className="font-mono text-[11px] text-white/40">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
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
  );
}

export function PartnerLogoStrip() {
  return (
    <section
      aria-label="Ecosystem and hardware partners"
      className="bg-[#FFFFFF] pt-10 lg:pt-12"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pb-10 lg:pb-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-center justify-items-center gap-x-8 gap-y-6">
          {/* NORDFJORD GRID */}
          <div className="flex items-center gap-2.5 text-[#111315] opacity-40 hover:opacity-80 transition-opacity duration-200 select-none">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 18L9.5 6L14.5 14L17.5 9L21 18H3Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="miter" />
            </svg>
            <span className="font-mono text-[12px] font-medium tracking-[0.12em] whitespace-nowrap">
              NORDFJORD GRID
            </span>
          </div>

          {/* KINETIC CDU */}
          <div className="flex items-center gap-2.5 text-[#111315] opacity-40 hover:opacity-80 transition-opacity duration-200 select-none">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="4" y="4" width="6" height="16" fill="currentColor" />
              <rect x="13" y="4" width="7" height="6.5" stroke="currentColor" strokeWidth="1.75" />
              <rect x="13" y="13.5" width="7" height="6.5" stroke="currentColor" strokeWidth="1.75" />
            </svg>
            <span className="font-mono text-[12px] font-medium tracking-[0.12em] whitespace-nowrap">
              KINETIC CDU
            </span>
          </div>

          {/* VALENCE OPTICS */}
          <div className="flex items-center gap-2.5 text-[#111315] opacity-40 hover:opacity-80 transition-opacity duration-200 select-none">
            <svg width="24" height="20" viewBox="0 0 28 20" fill="none" aria-hidden="true">
              <rect x="1" y="4" width="7" height="12" fill="currentColor" />
              <circle cx="14.5" cy="10" r="4.5" fill="currentColor" />
              <circle cx="23.5" cy="10" r="3" stroke="currentColor" strokeWidth="1.75" />
            </svg>
            <span className="font-mono text-[12px] font-medium tracking-[0.12em] whitespace-nowrap">
              VALENCE OPTICS
            </span>
          </div>

          {/* BOREAL HYDRO */}
          <div className="flex items-center gap-2.5 text-[#111315] opacity-40 hover:opacity-80 transition-opacity duration-200 select-none">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 9H21M3 13.5H21M6 18H18" stroke="currentColor" strokeWidth="1.75" />
              <path d="M12 4L15.5 9H8.5L12 4Z" fill="currentColor" />
            </svg>
            <span className="font-mono text-[12px] font-medium tracking-[0.12em] whitespace-nowrap">
              BOREAL HYDRO
            </span>
          </div>

          {/* HELIOS SILICON */}
          <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 text-[#111315] opacity-40 hover:opacity-80 transition-opacity duration-200 select-none">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="6" y="6" width="12" height="12" stroke="currentColor" strokeWidth="1.75" />
              <rect x="9.5" y="9.5" width="5" height="5" fill="currentColor" />
              <path d="M9 3V6M15 3V6M9 18V21M15 18V21M3 9H6M3 15H6M18 9H21M18 15H21" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="font-mono text-[12px] font-medium tracking-[0.12em] whitespace-nowrap">
              HELIOS SILICON
            </span>
          </div>
        </div>
      </div>
      <HairlineRule tone="light" />
    </section>
  );
}
