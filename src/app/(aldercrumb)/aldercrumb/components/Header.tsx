'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { EDITORIAL_EASE, SlidingUnderlineLink } from './MotionPrimitives';

const NAV_LINKS = [
  { href: '#schedule', label: 'Schedule' },
  { href: '#menu', label: 'Menu' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const surfaceClasses =
    scrolled || mobileOpen
      ? 'bg-canvas/95 backdrop-blur-md border-b border-rule text-ink'
      : 'bg-gradient-to-b from-[#1A1410]/70 to-transparent text-canvas';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-250 ${surfaceClasses}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <motion.a
          href="#top"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
          className="font-display text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sage"
        >
          Alder &amp; Crumb
        </motion.a>

        {/* Zone 2: Clean single-line navigation links with sliding underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => (
            <SlidingUnderlineLink
              key={link.href}
              href={link.href}
              className={`transition-colors duration-150 ${
                scrolled
                  ? 'text-ink-soft hover:text-ink'
                  : 'text-canvas/90 hover:text-canvas'
              }`}
              underlineClassName={scrolled ? 'bg-sage' : 'bg-canvas'}
            >
              {link.label}
            </SlidingUnderlineLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            href="#catering"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
            className={`hidden md:inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              scrolled
                ? 'bg-sage text-canvas hover:bg-sage-hover focus-visible:outline-sage'
                : 'bg-canvas text-ink hover:bg-linen focus-visible:outline-canvas'
            }`}
          >
            Catering
          </motion.a>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-md md:hidden transition-colors focus-visible:outline-2 ${
              scrolled || mobileOpen
                ? 'text-ink hover:bg-linen focus-visible:outline-sage'
                : 'text-canvas hover:bg-white/15 focus-visible:outline-canvas'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 60, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -60, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Subtle Scroll Reading Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScaleX }}
        className={`pointer-events-none h-[2px] w-full origin-left transition-opacity duration-200 ${
          scrolled ? 'bg-sage opacity-100' : 'bg-canvas/70 opacity-0'
        }`}
      />

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="border-t border-rule bg-canvas px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.2, ease: EDITORIAL_EASE }}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center text-base font-medium text-ink hover:text-sage"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#catering"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.2, ease: EDITORIAL_EASE }}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-md bg-sage px-5 py-2.5 text-sm font-medium text-canvas hover:bg-sage-hover"
              >
                Inquire About Catering
              </motion.a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
