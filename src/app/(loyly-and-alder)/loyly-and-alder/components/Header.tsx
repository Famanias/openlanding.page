'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Menu, ShoppingBag, Thermometer, X } from 'lucide-react';
import { Logo } from '../components/Logo';
import { HeaderState, NavSectionId } from '../hooks/use-thermal-scroll';
import { ThermalTelemetry } from '../lib/thermal-config';

interface HeaderProps {
  headerState: HeaderState;
  activeSection: NavSectionId;
  telemetry: ThermalTelemetry;
  loylyActive: boolean;
  onToggleLoyly: () => void;
  bagCount: number;
  onOpenBag: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'cabins', label: 'Cabins' },
  { id: 'thermal-lab', label: 'Thermal Lab' },
  { id: 'materials', label: 'Materials' },
  { id: 'installations', label: 'Installations' },
];

export function Header({
  headerState,
  activeSection,
  telemetry,
  loylyActive,
  onToggleLoyly,
  bagCount,
  onOpenBag,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicatorStyle, setIndicatorStyle] = useState<{ x: number; w: number; visible: boolean }>({
    x: 0,
    w: 0,
    visible: false,
  });

  useEffect(() => {
    const updateIndicator = () => {
      const container = navRef.current;
      const activeEl = linkRefs.current[activeSection];
      if (!container || !activeEl) {
        setIndicatorStyle((prev) => ({ ...prev, visible: false }));
        return;
      }
      const cRect = container.getBoundingClientRect();
      const aRect = activeEl.getBoundingClientRect();
      setIndicatorStyle({
        x: aRect.left - cRect.left,
        w: aRect.width,
        visible: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  const telemetryColor =
    telemetry.phase === 'plunge' ? 'text-[#7BC4D4]' : 'text-[#F09A75]';

  return (
    <>
      <header
        data-state={mobileMenuOpen ? 'scrolled' : headerState}
        className={`site-header fixed top-0 left-0 right-0 z-50 border-b transition-colors ${
          mobileMenuOpen || headerState !== 'top'
            ? 'py-3 bg-[#121110]/92 backdrop-blur-md border-[#F6F2EB]/14'
            : 'py-4 bg-gradient-to-b from-[#121110]/78 to-transparent border-transparent'
        }`}
      >
        {/* 2px Thermal Progress Rail */}
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-white/10"
        >
          <div
            className="h-full origin-left"
            style={{
              background: 'linear-gradient(90deg, #D45B2A 0%, #D98B56 50%, #2B7A8C 100%)',
              transform: 'scaleX(var(--scroll-p, 0))',
            }}
          />
        </div>

        <div className="header-enter mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4 lg:gap-8">
          {/* Left: Geometric 28px Logo + Wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            className="inline-flex items-center gap-3 text-[#F6F2EB] whitespace-nowrap shrink-0 group"
            aria-label="Löyly & Alder Home"
          >
            <Logo size={28} className="text-[#F6F2EB] shrink-0" />
            <span className="font-mono text-[13px] font-semibold tracking-[0.22em] uppercase">
              Löyly &amp; Alder
            </span>
          </a>

          {/* Center: 4 Clean Navigation Links with Sliding Transform Indicator */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center relative"
          >
            <div ref={navRef} className="relative flex items-center gap-7">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    ref={(el) => {
                      linkRefs.current[item.id] = el;
                    }}
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    style={{ transitionDelay: `${idx * 35}ms` }}
                    className={`link-draw py-1 text-[13px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors ${
                      isActive ? 'text-[#F6F2EB]' : 'text-[#F6F2EB]/72 hover:text-[#F6F2EB]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              {/* Sliding active indicator via transform only */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-0 h-[1.5px] bg-[#D45B2A] transition-transform duration-300"
                style={{
                  width: `${indicatorStyle.w}px`,
                  opacity: indicatorStyle.visible ? 1 : 0,
                  transform: `translate3d(${indicatorStyle.x}px, 0, 0)`,
                  transitionTimingFunction: 'var(--ease-expand)',
                }}
              />
            </div>
          </nav>

          {/* Right: Live Thermal Readout, [L] Löyly Toggle, Build Bag, Primary CTA */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            {/* Scroll-linked Thermal Cycle Telemetry */}
            <div
              data-testid="header-thermal-telemetry"
              className="hidden xl:flex items-center gap-2 border-r border-[#F6F2EB]/15 pr-4 font-mono text-[12px] tracking-[0.06em] tabular-nums whitespace-nowrap shrink-0"
              aria-live="polite"
            >
              <Thermometer className={`w-3.5 h-3.5 shrink-0 ${telemetryColor}`} aria-hidden="true" />
              <span className={telemetryColor}>{telemetry.shortReadout}</span>
            </div>

            {/* [L] Löyly Steam Atmospheric Toggle */}
            <button
              type="button"
              onClick={onToggleLoyly}
              aria-pressed={loylyActive}
              aria-label="Toggle Löyly steam atmosphere (shortcut key L)"
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-mono tracking-[0.06em] border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                loylyActive
                  ? 'border-[#D45B2A] bg-[#D45B2A]/20 text-[#F6F2EB]'
                  : 'border-[#F6F2EB]/20 bg-[#121110]/40 text-[#F6F2EB]/80 hover:border-[#F6F2EB]/45 hover:text-[#F6F2EB]'
              }`}
            >
              <span className="text-[#D45B2A] font-semibold">[L]</span>
              <span>Löyly</span>
            </button>

            {/* Reservation Bag Button */}
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open build bag (${bagCount} items)`}
              className="relative inline-flex items-center gap-2 px-3 py-2 text-[13px] font-medium text-[#F6F2EB] border border-[#F6F2EB]/20 hover:border-[#F6F2EB]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden md:inline">Bag</span>
              <span
                data-testid="bag-count-badge"
                className="font-mono text-[12px] tabular-nums text-[#D45B2A] font-semibold"
              >
                {bagCount}
              </span>
            </button>

            {/* Primary Header CTA */}
            <a
              href="#configure"
              onClick={(e) => handleLinkClick(e, 'configure')}
              className="hidden sm:inline-flex items-center px-4 py-2 bg-[#D45B2A] text-[#F6F2EB] text-[13px] font-medium tracking-[0.01em] hover:bg-[#F6F2EB] hover:text-[#121110] transition-colors whitespace-nowrap shrink-0"
            >
              Configure Cabin
            </a>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#F6F2EB]/20 text-[#F6F2EB] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Clip-Path Circle Mobile Menu */}
      <div
        data-open={mobileMenuOpen}
        aria-hidden={!mobileMenuOpen}
        className="mobile-menu-panel fixed inset-0 z-40 bg-[#121110] text-[#F6F2EB] lg:hidden flex flex-col justify-between px-6 pt-24 pb-10"
      >
        <div className="space-y-6">
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#85807A]">
            Thermal Telemetry · <span className={telemetryColor}>{telemetry.shortReadout}</span>
          </p>
          <nav aria-label="Mobile Navigation" className="flex flex-col border-t border-[#F6F2EB]/14">
            {[...NAV_ITEMS, { id: 'configure' as NavSectionId, label: 'Configure Cabin' }].map(
              (item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className="flex items-baseline justify-between py-5 border-b border-[#F6F2EB]/14 font-display text-3xl font-light text-[#F6F2EB]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#85807A]">0{idx + 1}</span>
                </a>
              )
            )}
          </nav>
        </div>

        <div className="space-y-4">
          <button
            type="button"
            onClick={() => {
              onToggleLoyly();
            }}
            className={`w-full flex items-center justify-between px-4 py-3.5 border font-mono text-xs tracking-[0.1em] uppercase cursor-pointer ${
              loylyActive
                ? 'border-[#D45B2A] bg-[#D45B2A]/20 text-[#F6F2EB]'
                : 'border-[#F6F2EB]/20 text-[#F6F2EB]/85'
            }`}
          >
            <span>[L] Löyly Steam Atmosphere</span>
            <span>{loylyActive ? 'ACTIVE' : 'OFF'}</span>
          </button>
          <p className="font-mono text-xs text-[#85807A] tracking-wide">
            Duluth, Minnesota · Helsinki · Crane-ready in 6 weeks
          </p>
        </div>
      </div>
    </>
  );
}
