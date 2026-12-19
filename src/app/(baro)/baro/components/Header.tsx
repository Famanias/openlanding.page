'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BaroLogo, PressureDialGauge } from './BaroLogo';
import { ScrollTelemetry } from '../lib/extraction';

const NAV_LINKS = [
  { id: 'shot-profiler', label: 'Shot Profiler' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'compare', label: 'Compare' },
  { id: 'configure', label: 'Configure' },
  { id: 'reviews', label: 'Reviews' },
] as const;

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onQuickAddMachine: () => void;
  telemetry: ScrollTelemetry;
  configuredTotal: number;
}

export function Header({
  bagCount,
  onOpenBag,
  onQuickAddMachine,
  telemetry,
  configuredTotal,
}: HeaderProps) {
  const [headerState, setHeaderState] = useState<'top' | 'scrolled' | 'hidden'>('top');
  const [activeNav, setActiveNav] = useState<string>('shot-profiler');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState<{ x: number; w: number }>({
    x: 0,
    w: 0,
  });

  const navListRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const lastScrollY = useRef(0);

  // Track header reactive state (top | scrolled | hidden) and mobile buy bar visibility
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      lastScrollY.current = currentY;

      setShowMobileBar(currentY > Math.min(620, window.innerHeight * 0.72));

      if (mobileMenuOpen) {
        setHeaderState('scrolled');
        return;
      }

      if (currentY <= 48) {
        setHeaderState('top');
      } else if (delta > 14 && currentY > 220) {
        setHeaderState('hidden');
      } else if (delta < -6 || currentY <= 220) {
        setHeaderState('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveNav(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -54% 0px', threshold: 0.05 }
    );

    NAV_LINKS.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Measure sliding underline position via transform: translateX
  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = linkRefs.current[activeNav];
      const container = navListRef.current;
      if (!activeEl || !container) return;
      const cRect = container.getBoundingClientRect();
      const eRect = activeEl.getBoundingClientRect();
      setIndicatorStyle({
        x: eRect.left - cRect.left,
        w: eRect.width,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeNav]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isTop = headerState === 'top';

  return (
    <>
      <header
        data-state={headerState}
        className={`baro-header hero-header-enter fixed top-0 inset-x-0 z-40 ${
          isTop
            ? 'bg-[#2C0E16]/72 backdrop-blur-md text-[#FAF6EE] border-b border-[#FAF6EE]/12'
            : 'bg-[#F7F3EB]/94 backdrop-blur-md text-[#171110] border-b border-[#171110]/12'
        }`}
      >
        {/* Slim Announcement Strip (hidden on narrow mobile to keep sticky chrome compact) */}
        <div className="hidden sm:flex items-center justify-center bg-[#171110] text-[#FAF6EE] h-7 px-4 text-[11px] font-mono tracking-[0.06em] whitespace-nowrap overflow-hidden">
          <span>
            BATCH 04 SHIPPING THIS FRIDAY · 60-DAY HOME COUNTERTOP TRIAL · FREE WHITE-GLOVE DELIVERY
          </span>
        </div>

        {/* Main 3-Zone Navigation Bar */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-15 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            aria-label="Baro Model 01 home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A5E4B]"
          >
            <BaroLogo />
          </a>

          {/* Zone 2: 5 Single-Line Nav Links with Sliding Active Underline */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center">
            <div ref={navListRef} className="relative flex items-center gap-7">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  ref={(node) => {
                    linkRefs.current[item.id] = node;
                  }}
                  href={`#${item.id}`}
                  onClick={() => setActiveNav(item.id)}
                  className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    activeNav === item.id
                      ? isTop
                        ? 'text-[#FAF6EE]'
                        : 'text-[#171110]'
                      : isTop
                        ? 'text-[#FAF6EE]/72 hover:text-[#FAF6EE]'
                        : 'text-[#665B53] hover:text-[#171110]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              {indicatorStyle.w > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[1.5px] bg-[#B98332] pointer-events-none transition-transform duration-300 ease-out"
                  style={{
                    width: `${indicatorStyle.w}px`,
                    transform: `translate3d(${indicatorStyle.x}px, 0, 0)`,
                  }}
                />
              )}
            </div>
          </nav>

          {/* Zone 3: Live Extraction Readout + Bag + Configure CTA */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div
              className={`hidden xl:inline-flex items-center gap-2 font-mono text-[11px] tabular-nums whitespace-nowrap shrink-0 pr-2 border-r ${
                isTop
                  ? 'text-[#FAF6EE]/85 border-[#FAF6EE]/18'
                  : 'text-[#665B53] border-[#171110]/15'
              }`}
              aria-label={`Live pressure ${telemetry.pressureBar.toFixed(1)} bar, boiler temperature ${telemetry.tempC.toFixed(1)} degrees Celsius`}
            >
              <PressureDialGauge pressureBar={telemetry.pressureBar} size={18} />
              <span>{telemetry.pressureBar.toFixed(1)} BAR</span>
              <span aria-hidden="true">·</span>
              <span>{telemetry.tempC.toFixed(1)} °C</span>
            </div>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag (${bagCount} items)`}
              className={`inline-flex items-center gap-2 px-3 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 min-h-[40px] ${
                isTop
                  ? 'text-[#FAF6EE] hover:text-[#B98332]'
                  : 'text-[#171110] hover:text-[#2C0E16]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              <span className="font-mono tabular-nums">Bag ({bagCount})</span>
            </button>

            <a
              href="#configure"
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 min-h-[40px] ${
                isTop
                  ? 'bg-[#FAF6EE] text-[#171110] hover:bg-[#B98332] hover:text-[#171110]'
                  : 'bg-[#2C0E16] text-[#FAF6EE] hover:bg-[#2A5E4B]'
              }`}
            >
              Configure — ${configuredTotal.toLocaleString()}
            </a>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.6} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>

        {/* 2px Burnished Brass Scroll-Extraction Hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-[#B98332] origin-left"
          style={{ transform: 'scaleX(var(--scroll-p, 0))' }}
        />
      </header>

      {/* Full-Viewport Venetian Oxblood Mobile Menu Overlay */}
      <div
        data-open={mobileMenuOpen}
        aria-hidden={!mobileMenuOpen}
        className={`mobile-menu-overlay fixed inset-0 z-50 bg-[#2C0E16] text-[#FAF6EE] flex flex-col justify-between p-6 lg:hidden ${
          mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between">
          <BaroLogo />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="w-11 h-11 inline-flex items-center justify-center text-[#FAF6EE] cursor-pointer"
          >
            <X className="w-6 h-6" strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="flex flex-col gap-5 my-auto">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => {
                setActiveNav(item.id);
                setMobileMenuOpen(false);
              }}
              className="font-display text-4xl text-[#FAF6EE] hover:text-[#B98332] transition-colors flex items-baseline gap-4"
            >
              <span className="font-mono text-xs text-[#B98332]">0{idx + 1}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="pt-6 border-t border-[#FAF6EE]/15 flex flex-col gap-3">
          <div className="flex items-center justify-between font-mono text-xs text-[#FAF6EE]/75 tabular-nums">
            <span>PRESSURE: {telemetry.pressureBar.toFixed(1)} BAR</span>
            <span>TEMP: {telemetry.tempC.toFixed(1)} °C</span>
          </div>
          <a
            href="#configure"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3.5 bg-[#FAF6EE] text-[#171110] text-center text-sm font-semibold"
          >
            Configure Model 01 — ${configuredTotal.toLocaleString()}
          </a>
        </div>
      </div>

      {/* Sleek Mobile Docked Buy Bar (appears after hero scroll, compact 56px height) */}
      <div
        className={`sm:hidden fixed bottom-0 inset-x-0 z-30 bg-[#171110]/96 backdrop-blur-md text-[#FAF6EE] border-t border-[#FAF6EE]/14 px-4 h-14 flex items-center justify-between gap-3 transition-transform duration-300 ${
          showMobileBar && !mobileMenuOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="min-w-0">
          <p className="font-display text-base leading-tight truncate">Baro Model 01</p>
          <p className="font-mono text-[11px] text-[#FAF6EE]/75 tabular-nums">
            ${configuredTotal.toLocaleString()} · Free Delivery
          </p>
        </div>
        <button
          type="button"
          onClick={onQuickAddMachine}
          className="px-4 py-2.5 bg-[#B98332] text-[#171110] text-xs font-semibold whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer active:scale-97"
        >
          Add to Bag
        </button>
      </div>
    </>
  );
}
