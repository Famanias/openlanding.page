'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Crosshair, Menu, ShoppingBag, X, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import type { ScrollTelemetryPhase } from '../lib/hydrology';

export type NavSectionId = 'runoff-lab' | 'scopes' | 'masonry' | 'surveys';

const NAV_ITEMS: { id: NavSectionId; label: string; href: string }[] = [
  { id: 'runoff-lab', label: 'Runoff Lab', href: '#runoff-lab' },
  { id: 'scopes', label: 'Scopes', href: '#scopes' },
  { id: 'masonry', label: 'Masonry', href: '#masonry' },
  { id: 'surveys', label: 'Surveys', href: '#surveys' },
];

interface HeaderProps {
  headerState: 'top' | 'scrolled' | 'hidden';
  activeSection: NavSectionId;
  telemetry: ScrollTelemetryPhase;
  gradeLaserActive: boolean;
  onToggleGradeLaser: () => void;
  bagCount: number;
  onOpenBag: () => void;
  onNavigate: (href: string) => void;
}

export function Header({
  headerState,
  activeSection,
  telemetry,
  gradeLaserActive,
  onToggleGradeLaser,
  bagCount,
  onOpenBag,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{ x: number; width: number }>({ x: 0, width: 0 });

  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = linkRefs.current[activeSection];
      const container = navRef.current;
      if (!activeEl || !container) return;
      const aRect = activeEl.getBoundingClientRect();
      const cRect = container.getBoundingClientRect();
      setIndicator({
        x: Math.round(aRect.left - cRect.left),
        width: Math.round(aRect.width),
      });
    };
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        data-state={mobileMenuOpen ? 'scrolled' : headerState}
        className={`site-header fixed top-0 left-0 right-0 z-50 border-b ${
          headerState === 'scrolled' ? 'py-2.5' : 'py-3 sm:py-3.5'
        }`}
      >
        {/* 2px Grade Progress Rail */}
        <div
          aria-hidden="true"
          className="grade-progress-rail pointer-events-none absolute top-0 left-0 right-0 h-[2px]"
        />

        <div className="hero-header-enter mx-auto flex max-w-[1440px] items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-6 lg:px-10">
          {/* Left: Brand Logo */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            aria-label="Course & Grade — Back to top"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-[#B8532A]"
          >
            <Logo tone="light" showWordmark />
          </a>

          {/* Center: Clean Text Navigation with Sliding Active Bar */}
          <nav
            ref={navRef}
            aria-label="Primary sections"
            className="relative hidden lg:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={item.href}
                  style={{ '--i': idx } as React.CSSProperties}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`hero-nav-item link-datum whitespace-nowrap shrink-0 py-1 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 ${
                    isActive ? 'text-[#F5F3EE]' : 'text-[#F5F3EE]/72 hover:text-[#F5F3EE]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[2px] left-0 h-[2px] bg-[#B8532A] transition-transform duration-300"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.x}px, 0, 0)`,
                transitionTimingFunction: 'var(--ease-plane)',
              }}
            />
          </nav>

          {/* Right: Telemetry Readout, [X] Grade Laser Toggle, Bag, Primary CTA */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Scroll-Linked Grade & Runoff Telemetry Readout (clean unboxed mono rule) */}
            <div
              data-testid="header-telemetry"
              className="hidden xl:flex items-center gap-2 border-r border-[#F5F3EE]/16 pr-3.5 font-mono text-[11px] tracking-[0.05em] text-[#E6E4DC] tabular-nums whitespace-nowrap shrink-0"
            >
              <span className="text-[#B8532A]">+</span>
              <span>{telemetry.primaryText}</span>
            </div>

            {/* Global [X] Grade Laser Toggle */}
            <button
              type="button"
              onClick={onToggleGradeLaser}
              aria-pressed={gradeLaserActive}
              aria-label="Toggle Grade Laser datum overlay (Shortcut X)"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border px-2 sm:px-2.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.04em] transition-colors duration-200 cursor-pointer ${
                gradeLaserActive
                  ? 'border-[#B8532A] bg-[#B8532A] text-[#F5F3EE]'
                  : 'border-[#F5F3EE]/24 bg-[#131714]/60 text-[#F5F3EE]/90 hover:border-[#B8532A] hover:text-[#F5F3EE]'
              }`}
            >
              <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">[X] Grade Laser</span>
              <span className="sm:hidden">X</span>
            </button>

            {/* Scope & Sample Bag Drawer Button */}
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open Scope and Sample Bag (${bagCount} items)`}
              className="relative inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 border border-[#F5F3EE]/24 bg-[#131714]/60 px-2 sm:px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#F5F3EE] transition-colors duration-200 hover:border-[#F5F3EE]/60 cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Bag</span>
              <span
                data-testid="bag-count"
                className="tabular-nums text-[#E6E4DC]"
              >
                ({bagCount})
              </span>
            </button>

            {/* Primary CTA */}
            <a
              href="#estimator"
              onClick={(e) => handleNavClick(e, '#estimator')}
              className="btn-terracotta hidden md:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-[#B8532A] px-4 py-2 text-[12px] font-semibold tracking-[0.02em] text-[#F5F3EE]"
            >
              <span className="btn-roll-wrap">
                <span className="btn-roll-label">
                  Book Site Walk <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="btn-roll-label" aria-hidden="true">
                  Book Site Walk <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </span>
            </a>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-8 w-8 sm:h-9 sm:w-9 items-center justify-center border border-[#F5F3EE]/24 bg-[#131714]/70 text-[#F5F3EE] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Panel expanding via clip-path: circle() */}
      <div
        data-open={mobileMenuOpen ? 'true' : 'false'}
        aria-hidden={!mobileMenuOpen}
        className="mobile-menu-panel fixed inset-0 z-40 flex flex-col justify-between bg-[#131714] px-6 pt-24 pb-24 text-[#F5F3EE] lg:hidden"
      >
        <div>
          <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#B8532A]">
            ASHEVILLE, NC · CHARLOTTESVILLE, VA
          </p>
          <div className="mt-6 flex flex-col border-t border-[#F5F3EE]/14">
            {[
              ...NAV_ITEMS,
              { id: 'estimator', label: 'Yard Estimator & Site Walk', href: '#estimator' },
            ].map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                style={{
                  transitionDelay: mobileMenuOpen ? `${120 + idx * 55}ms` : '0ms',
                }}
                className={`flex items-center justify-between border-b border-[#F5F3EE]/14 py-4 font-serif text-2xl font-semibold text-[#F5F3EE] transition-transform duration-300 ${
                  mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <span>{item.label}</span>
                <ArrowRight className="h-5 w-5 text-[#B8532A]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-2 border-t border-[#F5F3EE]/14 pt-5 font-mono text-xs text-[#E6E4DC]/80 tabular-nums">
          <p>{telemetry.primaryText}</p>
          <p>NC LGC #84192 · VA CLASS A #2705-194032</p>
        </div>
      </div>
    </>
  );
}
