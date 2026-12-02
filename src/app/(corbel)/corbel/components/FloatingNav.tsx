'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../lib/corbel-data';
import { CorbelLogo, IndustrialButton } from './CorbelMarks';

interface FloatingNavProps {
  onOpenAllocation: () => void;
}

export function FloatingNav({ onOpenAllocation }: FloatingNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);

      const sectionIds = NAV_LINKS.map((link) => link.id);
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0D0F]/88 backdrop-blur-xl border-b border-white/15 py-3.5'
            : 'bg-gradient-to-b from-[#0B0D0F]/65 to-transparent border-b border-white/10 py-4'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center justify-between gap-8">
          {/* Left: Corbel geometric emblem + lowercase wordmark */}
          <a
            href="#hero"
            onClick={() => handleNavClick('hero')}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm"
            aria-label="corbel home"
          >
            <CorbelLogo tone="light" />
          </a>

          {/* Center (Desktop): Sharp rectangular translucent architectural nav bar */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center bg-[#0B0D0F]/45 backdrop-blur-md border border-white/15 rounded-sm p-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-4 py-1.5 rounded-sm text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isActive
                      ? 'bg-white text-[#111315]'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Crisp rectangular Get Started CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:block">
              <IndustrialButton
                label="Get Started"
                onClick={onOpenAllocation}
                variant="white"
              />
            </div>

            {!mobileMenuOpen && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={false}
                aria-controls="mobile-nav-drawer"
                className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#0B0D0F]/55 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <Menu className="h-5 w-5 stroke-[1.75]" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 md:hidden bg-[#0B0D0F]/96 backdrop-blur-xl flex flex-col justify-between px-6 pt-6 pb-10"
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-white/15">
              <a
                href="#hero"
                onClick={() => handleNavClick('hero')}
                aria-label="corbel home"
              >
                <CorbelLogo tone="light" />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-white/10 text-white cursor-pointer"
              >
                <X className="h-5 w-5 stroke-[1.75]" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="mt-8 flex flex-col">
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  className="flex items-center justify-between py-4 border-b border-white/10 text-2xl font-medium tracking-[-0.025em] text-white/90 hover:text-white"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-white/40 tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 flex flex-col gap-4">
            <IndustrialButton
              label="Get Started"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAllocation();
              }}
              variant="white"
              className="w-full"
            />
            <p className="font-mono text-[11px] text-white/45">
              Sovereign AI Compute · Norway · Switzerland · Sweden · Japan
            </p>
          </div>
        </div>
      )}
    </>
  );
}
