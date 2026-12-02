'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
} from 'motion/react';
import { TalusLogo } from './TalusLogo';

interface NavbarProps {
  onOpenRequestModal: () => void;
  onFocusConsole: () => void;
}

const NAV_LINKS = [
  { label: 'Architecture', href: '#architecture' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Benchmarks', href: '#benchmarks' },
  { label: 'Pricing', href: '#pricing' },
];

export function Navbar({ onOpenRequestModal, onFocusConsole }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  const bgOpacity = useTransform(scrollY, [0, 64], [0, 0.86]);
  const borderOpacity = useTransform(scrollY, [0, 64], [0, 0.09]);
  const backdropBlur = useTransform(scrollY, [0, 64], [0, 14]);

  const headerBackground = useMotionTemplate`rgba(5, 7, 10, ${bgOpacity})`;
  const headerBorder = useMotionTemplate`rgba(148, 163, 184, ${borderOpacity})`;
  const headerBlur = useMotionTemplate`blur(${backdropBlur}px)`;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <motion.header
      style={{
        backgroundColor: headerBackground,
        borderBottomColor: headerBorder,
        backdropFilter: headerBlur,
        WebkitBackdropFilter: headerBlur,
      }}
      className="sticky top-0 z-40 w-full border-b"
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand */}
        <a
          href="#top"
          aria-label="talus home"
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]/70 rounded-md"
        >
          <TalusLogo />
        </a>

        {/* Zone 2: Center Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-400 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Right Actions */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={onFocusConsole}
            className="text-sm text-slate-400 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:text-white"
          >
            Console
          </button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            onClick={onOpenRequestModal}
            className="border border-white/20 bg-white/[0.04] hover:bg-white/[0.10] hover:border-white/30 rounded-full px-4 py-1.5 text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]/70"
          >
            Request Node
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] text-slate-200 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Spring-Damped Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -10, scaleY: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            style={{ transformOrigin: 'top' }}
            className="md:hidden border-b border-white/[0.08] bg-[#070A0F]/98 backdrop-blur-xl px-6 pb-6 pt-3"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-base text-slate-300 hover:text-white transition-colors border-b border-white/[0.05]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onFocusConsole();
                }}
                className="flex-1 py-2.5 px-4 rounded-full border border-white/15 text-sm font-medium text-slate-200 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                Console
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenRequestModal();
                }}
                className="flex-1 py-2.5 px-4 rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] text-sm font-medium text-white shadow-[0_0_20px_rgba(59,130,246,0.35)] cursor-pointer"
              >
                Request Node
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
