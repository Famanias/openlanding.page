'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { EDITORIAL_EASE, MagneticButton } from './EditorialPrimitives';

const NAV_LINKS = [
  { label: 'Sanctuaries', href: '#sanctuaries' },
  { label: 'Seasons', href: '#seasons' },
  { label: 'Residents', href: '#residents' },
  { label: 'Membership', href: '#membership' },
  { label: 'Almanac', href: '#almanac' },
];

export default function Navbar({
  onOpenReservation,
}: {
  onOpenReservation: (preset?: { stayFormat?: 'Private Stay' | 'Creative Residency' | 'Keyholder Fellowship' }) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
          scrolled
            ? 'bg-[#0A0B0A]/80 backdrop-blur-md border-b border-white/[0.06]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-[1360px] items-center justify-between gap-8 px-6 lg:px-10">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#F4F2EC] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F4F2EC]/60 rounded-sm"
            aria-label="solway home"
          >
            <Image
              src="/templates/solway/solway-emblem.svg"
              alt=""
              width={24}
              height={24}
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="h-6 w-6 shrink-0"
            />
            <span className="font-serif text-[23px] font-normal tracking-[0.01em] leading-none">
              solway
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap shrink-0 py-1 text-[13px] font-medium tracking-[0.01em] text-[#C6C9C1] transition-colors duration-200 hover:text-[#F4F2EC] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F4F2EC]/50 rounded-sm after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#F4F2EC]/60 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenReservation({ stayFormat: 'Creative Residency' })}
              className="hidden sm:inline-flex whitespace-nowrap shrink-0 text-[13px] font-medium text-[#C6C9C1] transition-colors duration-200 hover:text-[#F4F2EC] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F4F2EC]/50 rounded-sm py-1 cursor-pointer"
            >
              Inquire
            </button>
            <MagneticButton
              type="button"
              maxOffset={5}
              onClick={() => onOpenReservation({ stayFormat: 'Private Stay' })}
              className="hidden sm:inline-flex whitespace-nowrap shrink-0 items-center justify-center rounded-full bg-[#F2EFE9] px-5 py-2.5 text-[13px] font-medium text-[#0D0E0D] transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F2EC]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0B0A] cursor-pointer"
            >
              Reserve Stay
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#141714]/70 text-[#F4F2EC] backdrop-blur-md transition-colors hover:bg-white/[0.1] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 bg-[#0A0B0A]/95 backdrop-blur-xl md:hidden flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between h-12">
              <a
                href="#top"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 text-[#F4F2EC]"
              >
                <Image
                  src="/templates/solway/solway-emblem.svg"
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="h-6 w-6"
                />
                <span className="font-serif text-[23px] font-normal leading-none">
                  solway
                </span>
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[#F4F2EC] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="flex flex-col divide-y divide-white/[0.08]">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.4, ease: EDITORIAL_EASE }}
                  className="py-5 font-serif text-3xl text-[#F4F2EC] transition-colors hover:text-[#A3A69E]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="space-y-3 pt-6 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenReservation({ stayFormat: 'Private Stay' });
                }}
                className="w-full rounded-full bg-[#F2EFE9] px-6 py-3.5 text-sm font-medium text-[#0D0E0D] transition-colors hover:bg-white cursor-pointer"
              >
                Reserve Stay
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenReservation({ stayFormat: 'Creative Residency' });
                }}
                className="w-full rounded-full border border-white/[0.12] bg-white/[0.05] px-6 py-3.5 text-sm font-medium text-[#E6E3DC] transition-colors hover:bg-white/[0.1] cursor-pointer"
              >
                Residency Inquiry
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
