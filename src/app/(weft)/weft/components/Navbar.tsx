'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import WeftLogo from './WeftLogo';
import { MagneticButton, ScrollProgressBar } from './MotionPrimitives';
import type { ModalIntent } from './ActionModals';

interface NavbarProps {
  onOpenModal: (intent: ModalIntent) => void;
}

const NAV_LINKS = [
  { label: 'Control Plane', href: '#control-plane' },
  { label: 'Playbooks', href: '#playbooks' },
  { label: 'Reliability', href: '#reliability' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Docs', href: '#footer-docs' },
];

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/85 backdrop-blur-md border-b border-[#E6E9F2]">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Left: Brand */}
        <a
          href="#"
          aria-label="weft home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded-lg"
        >
          <WeftLogo />
        </a>

        {/* Center: Quiet Desktop Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#606575]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#11131A] transition-colors relative after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-[#4F46E5] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Sign in + Tactile Beveled Iris CTA */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal({ mode: 'signin' })}
            className="text-sm font-medium text-[#606575] hover:text-[#11131A] transition-colors px-2 py-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded-lg"
          >
            Sign in
          </button>
          <MagneticButton
            type="button"
            onClick={() => onOpenModal({ mode: 'start' })}
            className="rounded-full px-5 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 cursor-pointer bg-gradient-to-b from-[#6B6FF6] to-[#4B43E2] ring-1 ring-[#4F46E5]/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_22px_-6px_rgba(79,70,229,0.5)] hover:brightness-105 transition-[filter,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
          >
            Start Building
          </MagneticButton>
        </div>

        {/* Mobile Drawer Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-xl border border-[#E6E9F2] bg-white text-[#11131A] hover:bg-[#F9FAFD] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden border-t border-[#E6E9F2] bg-white/95 backdrop-blur-md px-6 py-5 shadow-[0_18px_36px_rgba(17,19,26,0.06)]"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-base font-medium text-[#11131A] border-b border-[#F1F3F9] last:border-b-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal({ mode: 'start' });
                }}
                className="w-full rounded-full py-3 px-5 text-sm font-medium text-white bg-gradient-to-b from-[#6366F1] to-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_10px_24px_-8px_rgba(79,70,229,0.52)]"
              >
                Start Building
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal({ mode: 'signin' });
                }}
                className="w-full rounded-full py-2.5 px-5 text-sm font-medium text-[#11131A] bg-white border border-[#E6E9F2]"
              >
                Sign in
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll-linked reading progress hairline */}
      <ScrollProgressBar />
    </header>
  );
}
