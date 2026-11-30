'use client';

import { useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface NavbarProps {
  onOpenSandbox: () => void;
  onOpenPaper: () => void;
}

const NAV_LINKS = [
  { label: 'World Engine', href: '#engine' },
  { label: 'Environments', href: '#environments' },
  { label: 'SDK', href: '#sdk' },
  { label: 'Licensing', href: '#licensing' },
];

export default function Navbar({ onOpenSandbox, onOpenPaper }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F4F6F9]/85 backdrop-blur-md border-b border-black/[0.06]">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Left: Brand mark + wordmark + calm version chip */}
        <div className="flex items-center gap-3 min-w-0 shrink-0">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 text-[#17191C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] rounded-md"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                rx="5"
                fill="#1C1F24"
              />
              <path
                d="M12 5.5L17.5 12L12 18.5L6.5 12L12 5.5Z"
                stroke="#93B8FA"
                strokeWidth="1.4"
              />
              <path
                d="M12 5.5V18.5M6.5 12H17.5"
                stroke="#FFFFFF"
                strokeWidth="1.1"
                strokeOpacity="0.85"
              />
              <circle cx="12" cy="12" r="1.75" fill="#4E80EE" />
            </svg>
            <span className="text-[17px] font-semibold tracking-[-0.03em] whitespace-nowrap">
              albedo
            </span>
          </a>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/[0.045] text-[11px] font-mono font-medium text-[#555B65] whitespace-nowrap shrink-0">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#4E80EE]"
            />
            v4.2 Physics Core
          </span>
        </div>

        {/* Center: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#555B65]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#17191C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] rounded-sm"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenPaper}
            className="hover:text-[#17191C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] rounded-sm"
          >
            Papers
          </button>
        </nav>

        {/* Right: Docs pill + matte-charcoal CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#sdk"
            className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-full bg-black/[0.05] hover:bg-black/[0.085] text-[13px] font-medium text-[#17191C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8]"
          >
            Docs
          </a>
          <button
            type="button"
            onClick={onOpenSandbox}
            className="inline-flex items-center justify-center gap-1 h-9 px-4 rounded-full bg-[#22252A] hover:bg-[#17191C] text-white text-[13px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_2px_rgba(0,0,0,0.12)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6F9]"
          >
            <span>Launch Sandbox</span>
            <ChevronRight className="w-3.5 h-3.5 text-white/75" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/[0.045] hover:bg-black/[0.08] text-[#17191C] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden border-t border-black/[0.06] bg-[#F4F6F9]/95 backdrop-blur-md px-6 py-4"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 text-[15px] font-medium text-[#17191C] hover:text-[#3B6FE8] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPaper();
                }}
                className="py-2.5 text-left text-[15px] font-medium text-[#17191C] hover:text-[#3B6FE8] transition-colors"
              >
                Papers
              </button>
              <a
                href="#sdk"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-[15px] font-medium text-[#555B65] hover:text-[#17191C] transition-colors"
              >
                SDK Documentation
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
