'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import SabineLogo from './SabineLogo';

interface HeaderNavProps {
  headerState: 'top' | 'scrolled' | 'hidden';
  activeSection: string;
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_ITEMS = [
  { id: 'shop', label: 'Shop', href: '#shop' },
  { id: 'gilmer-shop', label: 'Foundry', href: '#gilmer-shop' },
  { id: 'field-journal', label: 'Journal', href: '#field-journal' },
];

export default function HeaderNav({
  headerState,
  activeSection,
  bagCount,
  onOpenBag,
}: HeaderNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{
    x: number;
    width: number;
    visible: boolean;
  }>({ x: 0, width: 0, visible: false });

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const activeEl = linkRefs.current[activeSection];
      const containerEl = navContainerRef.current;
      if (!activeEl || !containerEl) {
        setIndicator((prev) => ({ ...prev, visible: false }));
        return;
      }
      const aRect = activeEl.getBoundingClientRect();
      const cRect = containerEl.getBoundingClientRect();
      setIndicator({
        x: aRect.left - cRect.left,
        width: aRect.width,
        visible: true,
      });
    });
    return () => cancelAnimationFrame(rafId);
  }, [activeSection]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isTop = headerState === 'top';

  return (
    <>
      <header
        data-state={headerState}
        className={`sabine-header hero-header-enter fixed top-0 left-0 right-0 z-50 ${
          isTop
            ? 'bg-gradient-to-b from-[#121113]/80 via-[#121113]/40 to-transparent py-4 border-b border-transparent'
            : 'bg-[#121113]/94 backdrop-blur-md py-3 border-b border-[#F5F1E9]/14'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#F5F1E9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A1E]"
          >
            <SabineLogo animateDraw tone="light" className="w-7 h-7 shrink-0" />
            <span className="font-serif-display text-[15px] sm:text-base font-bold tracking-[0.16em] uppercase">
              SABINE PAN CO.
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center"
          >
            <div
              ref={navContainerRef}
              className="relative flex items-center gap-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-[1.5px] bg-[#C88A1E] transition-all duration-300 ease-out"
                style={{
                  transform: `translateX(${indicator.x}px)`,
                  width: `${indicator.width}px`,
                  opacity: indicator.visible ? 1 : 0,
                }}
              />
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
                    className={`hero-nav-stagger sabine-link text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                      isActive
                        ? 'text-[#F5F1E9]'
                        : 'text-[#F5F1E9]/78 hover:text-[#F5F1E9]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>

          {/* Zone 3: Primary Bag Action (+ Mobile Menu Toggle) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag with ${bagCount} ${
                bagCount === 1 ? 'item' : 'items'
              }`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#9E3321] hover:bg-[#822819] text-[#F5F1E9] text-xs sm:text-sm font-semibold tracking-[0.03em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A1E]"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Bag</span>
              <span className="font-foundry-mono tabular-nums text-xs bg-[#121113]/35 px-1.5 py-0.5 leading-none">
                {bagCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#F5F1E9] border border-[#F5F1E9]/25 hover:border-[#C88A1E] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu */}
      <div
        data-open={mobileOpen}
        aria-hidden={!mobileOpen}
        className="mobile-menu-panel fixed inset-0 z-40 bg-[#121113] text-[#F5F1E9] flex flex-col justify-between pt-24 pb-10 px-6 md:hidden"
      >
        <div className="space-y-6">
          <p className="font-foundry-mono text-xs tracking-[0.16em] text-[#C88A1E] uppercase">
            Gilmer, East Texas
          </p>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  transitionDelay: mobileOpen ? `${120 + idx * 55}ms` : '0ms',
                }}
                className={`font-serif-display text-3xl font-semibold text-[#F5F1E9] border-b border-[#F5F1E9]/14 pb-3 transition-transform duration-300 ${
                  mobileOpen
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-4 opacity-0'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-[#F5F1E9]/14 pt-5 flex items-center justify-between text-xs font-foundry-mono text-[#F5F1E9]/70">
          <span>12-Gauge US Steel</span>
          <span>500 °F Seasoned</span>
        </div>
      </div>
    </>
  );
}
