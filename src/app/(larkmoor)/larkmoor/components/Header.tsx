'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../lib/larkmoor-data';
import { LarkmoorLogo } from './LarkmoorLogo';

interface HeaderProps {
  theme: 'dark' | 'light';
  onReserveClick: () => void;
}

export function Header({ theme, onReserveClick }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerFirstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  const isDark = theme === 'dark';

  useEffect(() => {
    if (drawerOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = 'hidden';
      const timer = window.setTimeout(() => {
        drawerFirstLinkRef.current?.focus();
      }, 60);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setDrawerOpen(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        toggleBtnRef.current?.focus();
      }
    }
  }, [drawerOpen]);

  const handleMobileNav = (href: string) => {
    setDrawerOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`animate-header-enter fixed left-0 right-0 top-0 z-50 h-[68px] border-b backdrop-blur-md transition-[background-color,color,border-color] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDark
            ? 'bg-[#0E241C]/88 text-[#F4F1E8] border-[#244839]/80'
            : 'bg-[#F5F2EA]/88 text-[#12231B] border-[#D7D2C4]/90'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Brand mark + LARKMOOR */}
          <a
            href="#hero"
            aria-label={`${BRAND.name} — Back to top`}
            className="whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-[#C99A3B]"
          >
            <LarkmoorLogo />
          </a>

          {/* Zone 2: Desktop nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`larkmoor-link whitespace-nowrap shrink-0 text-[14px] font-medium transition-colors duration-200 ${
                  isDark
                    ? 'text-[#F4F1E8]/88 hover:text-[#F4F1E8]'
                    : 'text-[#12231B]/82 hover:text-[#12231B]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary CTA + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onReserveClick}
              className={`larkmoor-cta hidden md:inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-4 py-2 text-[13px] font-medium tracking-[0.02em] cursor-pointer ${
                isDark ? 'larkmoor-cta-brass' : 'larkmoor-cta-pine'
              }`}
            >
              <span>Reserve Course</span>
              <ArrowRight className="cta-arrow h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {/* Mobile (< 768px) morphing 2-bar menu trigger */}
            <button
              ref={toggleBtnRef}
              type="button"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className={`relative flex h-11 w-11 flex-col items-center justify-center gap-[7px] md:hidden cursor-pointer ${
                isDark ? 'text-[#F4F1E8]' : 'text-[#12231B]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`block h-[1.5px] w-6 bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  drawerOpen ? 'translate-y-[4.25px] rotate-45' : ''
                }`}
              />
              <span
                aria-hidden="true"
                className={`block h-[1.5px] w-6 bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  drawerOpen ? '-translate-y-[4.25px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-height Dark Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#0E241C] px-6 pb-10 pt-28 text-[#F4F1E8] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          drawerOpen
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-4'
        }`}
      >
        <nav aria-label="Mobile links" className="flex flex-col gap-2">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              ref={idx === 0 ? drawerFirstLinkRef : undefined}
              href={link.href}
              tabIndex={drawerOpen ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                handleMobileNav(link.href);
              }}
              className="flex items-center justify-between border-b border-[#244839] py-4 font-display text-3xl text-[#F4F1E8] hover:text-[#C99A3B] transition-colors"
            >
              <span>{link.label}</span>
              <span className="font-mono-telemetry text-[11px] text-[#A9BDB2]">
                0{idx + 2}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-5">
          <button
            type="button"
            tabIndex={drawerOpen ? 0 : -1}
            onClick={() => {
              setDrawerOpen(false);
              onReserveClick();
            }}
            className="larkmoor-cta larkmoor-cta-brass flex w-full items-center justify-center gap-2.5 px-6 py-4 text-[15px] font-medium cursor-pointer"
          >
            <span>Reserve Course</span>
            <ArrowRight className="cta-arrow h-4 w-4" aria-hidden="true" />
          </button>
          <p className="font-mono-telemetry text-[11px] text-[#A9BDB2]">
            {BRAND.email} · {BRAND.phone}
          </p>
        </div>
      </div>
    </>
  );
}
