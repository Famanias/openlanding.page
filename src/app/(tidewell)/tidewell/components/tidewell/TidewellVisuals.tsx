'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { TIDEWELL_SPRINGS } from '../../lib/tidewell';
import { AnimatedHalftoneDivider } from './MotionPrimitives';

export function PaperGrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] opacity-[0.045]"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <filter id="tidewell-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#tidewell-paper-grain)" />
      </svg>
    </div>
  );
}

export function TidewellMark({ className = 'h-5 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 7.5C6.5 3.5 11.5 3.5 16 7.5C20.5 11.5 25.5 11.5 30 7.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M2 14.5C6.5 10.5 11.5 10.5 16 14.5C20.5 18.5 25.5 18.5 30 14.5"
        stroke="#E8B27A"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EyebrowPill({
  children,
  inverted = false,
}: {
  children: React.ReactNode;
  inverted?: boolean;
}) {
  return (
    <span
      className={`font-data inline-flex items-center rounded-full px-[13px] py-[6px] text-[11px] font-medium uppercase tracking-[0.06em] whitespace-nowrap ${
        inverted
          ? 'bg-[rgba(246,238,219,0.14)] text-[var(--accent-bright)] border border-[rgba(232,178,122,0.34)]'
          : 'bg-[var(--surface-tint)] text-[var(--ink)] border border-[rgba(31,61,43,0.12)]'
      }`}
    >
      {children}
    </span>
  );
}

interface PrimaryPillProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  icon?: 'right' | 'up-right';
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}

export function PrimaryPillAction({
  children,
  href,
  onClick,
  type = 'button',
  icon = 'right',
  inverted = false,
  compact = false,
  className = '',
}: PrimaryPillProps) {
  const IconComp = icon === 'up-right' ? ArrowUpRight : ArrowRight;
  const baseClasses = `group inline-flex items-center gap-3 rounded-full font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
    compact ? 'py-[5px] pl-4 pr-[5px] text-[13px]' : 'py-[6px] pl-5 pr-[7px] text-[14px]'
  } ${
    inverted
      ? 'bg-[rgba(246,238,219,0.14)] text-[var(--paper-hero)] border border-[rgba(246,238,219,0.42)] hover:bg-[rgba(246,238,219,0.24)]'
      : 'bg-[var(--ink)] text-[var(--paper-hero)] hover:bg-[var(--ink-deep)]'
  } ${className}`;

  const discClasses = `inline-flex items-center justify-center rounded-full transition-transform duration-200 ${
    compact ? 'h-7 w-7' : 'h-8 w-8'
  } ${
    inverted
      ? 'bg-[var(--paper-hero)] text-[var(--ink)]'
      : 'bg-[var(--accent-bright)] text-[var(--ink)]'
  } ${
    icon === 'up-right'
      ? 'group-hover:translate-x-[2px] group-hover:-translate-y-[1px] group-hover:scale-105'
      : 'group-hover:translate-x-[3px] group-hover:scale-105'
  }`;

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        whileHover={{ y: -2, scale: 1.015 }}
        whileTap={{ scale: 0.965, y: 0 }}
        transition={TIDEWELL_SPRINGS.snappy}
        className={baseClasses}
      >
        <span>{children}</span>
        <span className={discClasses} aria-hidden="true">
          <IconComp className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" strokeWidth={2} />
        </span>
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.965, y: 0 }}
      transition={TIDEWELL_SPRINGS.snappy}
      className={baseClasses}
    >
      <span>{children}</span>
      <span className={discClasses} aria-hidden="true">
        <IconComp className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" strokeWidth={2} />
      </span>
    </motion.button>
  );
}

export function CheckBoxMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] transition-transform duration-200 group-hover/item:scale-110 ${
        inverted
          ? 'bg-[var(--paper-hero)] text-[var(--ink)]'
          : 'bg-[var(--ink)] text-[var(--paper-hero)]'
      }`}
    >
      <Check className="h-3 w-3" strokeWidth={2.5} />
    </span>
  );
}

export function HalftoneDivider({ className = '' }: { className?: string }) {
  return <AnimatedHalftoneDivider className={className} />;
}

interface PrintImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  objectPosition?: string;
  fallbackLabel?: string;
}

export function PrintImage({
  src,
  alt,
  sizes,
  priority = false,
  className = '',
  objectPosition = 'center',
  fallbackLabel,
}: PrintImageProps) {
  const [failed, setFailed] = useState(false);
  const isGif = src.toLowerCase().endsWith('.gif');

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{
        background:
          'linear-gradient(180deg, #F6EEDB 0%, #F6EEDB 39%, #546A5B 56%, #244B32 100%)',
      }}
    >
      {/* Cream-to-forest CSS halftone fallback underneath */}
      <div
        aria-hidden="true"
        className="halftone-dots pointer-events-none absolute inset-0 opacity-70"
      />
      {!failed ? (
        isGif ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition }}
            onError={() => setFailed(true)}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            referrerPolicy="no-referrer"
            className="object-cover"
            style={{ objectPosition }}
            onError={() => setFailed(true)}
          />
        )
      ) : (
        <div className="relative z-10 flex h-full w-full items-end p-5">
          <span className="font-data rounded-full bg-[rgba(246,238,219,0.88)] px-3 py-1 text-[11px] uppercase tracking-[0.06em] text-[var(--ink)]">
            {fallbackLabel || alt}
          </span>
        </div>
      )}
    </div>
  );
}

export function RevealSection({
  children,
  className = '',
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={className}>
      {children}
    </section>
  );
}
