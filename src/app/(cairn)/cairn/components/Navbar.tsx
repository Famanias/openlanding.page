'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { CairnLogo } from './CairnLogo';

interface NavbarProps {
  onScheduleTrial: () => void;
  onOperatorConsole: () => void;
}

const NAV_LINKS = [
  { label: 'Fleet', href: '#fleet' },
  { label: 'Telemetry', href: '#telemetry' },
  { label: 'Deployments', href: '#deployments' },
  { label: 'Safety', href: '#safety' },
  { label: 'Specs', href: '#specs' },
];

export function Navbar({ onScheduleTrial, onOperatorConsole }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleMobileNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E5E9F0]">
      <div className="max-w-[1320px] mx-auto px-6 h-[68px] flex items-center justify-between gap-8">
        {/* Left: Brand Lockup */}
        <a
          href="#top"
          aria-label="cairn home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D5BBF] rounded-sm shrink-0"
        >
          <CairnLogo />
        </a>

        {/* Center: Clean Editorial Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#132D54] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D5BBF] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Operator Console & Primary CTA */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={onOperatorConsole}
            className="text-sm font-medium text-[#475569] hover:text-[#132D54] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D5BBF] rounded-sm"
          >
            Operator Console
          </button>
          <button
            type="button"
            onClick={onScheduleTrial}
            className="bg-[#132D54] hover:bg-[#1D4278] text-white rounded-full px-5 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF]"
          >
            Schedule Trial
          </button>
        </div>

        {/* Mobile Drawer Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E5E9F0] text-[#132D54] hover:bg-[#F7F9FC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-white border-b border-[#E5E9F0] px-6 py-5 shadow-lg"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleMobileNavClick}
                  className="py-2.5 text-base font-medium text-[#111827] hover:text-[#1D5BBF] border-b border-[#F1F5F9] last:border-b-0"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 pt-4 border-t border-[#E5E9F0] flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOperatorConsole();
                }}
                className="w-full py-2.5 px-4 rounded-full border border-[#CBD5E1] text-sm font-medium text-[#132D54] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
              >
                Operator Console
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onScheduleTrial();
                }}
                className="w-full py-2.5 px-4 rounded-full bg-[#132D54] hover:bg-[#1D4278] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Schedule Trial
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
