'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { MagneticButton, ScrollProgressRail } from './EditorialMotion';

interface NavbarProps {
  onOpenModal: (mode: 'trial' | 'audit' | 'signin') => void;
}

const NAV_LINKS = [
  { label: 'Journeys', href: '#journeys' },
  { label: 'Deliverability', href: '#deliverability' },
  { label: 'Templates', href: '#templates' },
  { label: 'Pricing', href: '#pricing' },
] as const;

export function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FBFBF8]/90 backdrop-blur-md border-b border-[#E4E9E5]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Left: Brand */}
        <a
          href="#"
          aria-label="flyleaf home"
          className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15362B]/40 rounded-md"
        >
          <BrandLogo />
        </a>

        {/* Center: Desktop Nav Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-[#2E443B] hover:text-[#15362B] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#15362B] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Sign in + Start Free Trial + Mobile Toggle */}
        <div className="flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal('signin')}
            className="hidden sm:inline-flex text-[14px] font-medium text-[#2E443B] hover:text-[#15362B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15362B]/40 rounded-md px-1 py-1"
          >
            Sign in
          </button>
          <MagneticButton className="hidden md:inline-flex" strength={3.5}>
            <button
              type="button"
              onClick={() => onOpenModal('trial')}
              className="inline-flex items-center justify-center rounded-full bg-[#15362B] hover:bg-[#1E4A3B] text-[#FBFBF8] text-[14px] font-medium px-5 py-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15362B]"
            >
              Start Free Trial
            </button>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DCE4DF] bg-white text-[#15362B] hover:bg-[#F4F6F3] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll progress reading rail */}
      <ScrollProgressRail />

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-[#E4E9E5] bg-[#FBFBF8]"
          >
            <nav aria-label="Mobile navigation" className="px-6 py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-[15px] font-medium text-[#15362B] border-b border-[#EAEFEA] last:border-b-0"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal('trial');
                  }}
                  className="w-full rounded-full bg-[#15362B] hover:bg-[#1E4A3B] text-[#FBFBF8] text-[14px] font-medium py-3 px-5 transition-colors cursor-pointer"
                >
                  Start Free Trial
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal('signin');
                  }}
                  className="w-full rounded-full border border-[#DCE4DF] bg-white hover:bg-[#F4F6F3] text-[#15362B] text-[14px] font-medium py-3 px-5 transition-colors cursor-pointer"
                >
                  Sign in
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
