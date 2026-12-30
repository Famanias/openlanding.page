'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { addHostScrollListener, getHostScrollY } from '../lib/hostScroll';
import {
  MagneticButton,
  ScrollProgressFilament,
  TactileLink,
} from './MotionPrimitives';

interface SiteHeaderProps {
  onOpenDossier: () => void;
}

const NAV_LINKS = [
  { href: '#craft', label: 'Craft' },
  { href: '#aperture', label: 'Aperture' },
  { href: '#patina', label: 'Patina' },
  { href: '#archive', label: 'Archive' },
];

export default function SiteHeader({ onOpenDossier }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(getHostScrollY() > 48);
    };
    onScroll();
    return addHostScrollListener(onScroll, { passive: true });
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-[#f2ede4]/12 bg-[#0c0b0a]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#0c0b0a]/70 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:h-16 lg:px-12">
          {/* Zone 1: Single text wordmark */}
          <TactileLink
            href="#top"
            className="font-display text-xl font-medium tracking-tight text-[#f2ede4] transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
          >
            Kurotaki Foundry
          </TactileLink>

          {/* Zone 2: Four concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <TactileLink
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#d5cdc0] transition-colors duration-150 hover:text-[#f2ede4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
              >
                {link.label}
              </TactileLink>
            ))}
          </nav>

          {/* Zone 3: One primary magnetic action */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:block">
              <MagneticButton
                type="button"
                onClick={onOpenDossier}
                className="bg-[#c46a2b] px-4 py-2 text-xs font-semibold tracking-wide text-[#0c0b0a] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#d87b39] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2ede4]"
                rippleColor="rgba(12, 11, 10, 0.34)"
                strength={0.22}
                maxOffsetPx={6}
              >
                Request Dossier
              </MagneticButton>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center text-[#f2ede4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[#f2ede4]/10 bg-[#0c0b0a] px-5 pb-6 pt-4 md:hidden"
            >
              <div className="flex flex-col divide-y divide-[#f2ede4]/10">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3.5 text-base font-medium text-[#f2ede4] transition-transform active:translate-x-1"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <MagneticButton
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDossier();
                }}
                className="mt-4 w-full bg-[#c46a2b] px-5 py-3 text-sm font-semibold text-[#0c0b0a] transition-colors hover:bg-[#d87b39]"
                rippleColor="rgba(12, 11, 10, 0.34)"
              >
                Request Dossier
              </MagneticButton>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <ScrollProgressFilament />
    </>
  );
}
