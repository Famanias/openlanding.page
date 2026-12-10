'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react';
import { FinishId, PACKS } from '../../data/headlandData';
import { HeadlandMark } from './HeadlandMark';
import { MediaSlot } from './MediaSlot';
import { EDITORIAL_EASE, ScrollProgressRail } from './MotionPrimitives';

type MegaKey = 'packs' | 'atelier' | null;

interface HeaderNavProps {
  bagCount: number;
  activeFinish: FinishId;
  mobileMenuOpen: boolean;
  onOpenBag: () => void;
  onToggleMobileMenu: (open: boolean) => void;
}

export function HeaderNav({
  bagCount,
  activeFinish,
  mobileMenuOpen,
  onOpenBag,
  onToggleMobileMenu,
}: HeaderNavProps) {
  const [openMega, setOpenMega] = useState<MegaKey>(null);
  const [mobileAccordion, setMobileAccordion] = useState<MegaKey>('packs');
  const [isScrolled, setIsScrolled] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const packsTriggerRef = useRef<HTMLButtonElement | null>(null);
  const atelierTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mobileCloseRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement | null>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const scrolled = latest > 24;
    if (scrolled !== isScrolled) {
      setIsScrolled(scrolled);
    }
  });

  const harborPack = PACKS[0];

  const isFinePointer = () => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  };

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleMegaClose = () => {
    if (!isFinePointer()) return;
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMega(null);
    }, 140);
  };

  const handleMegaEnter = (key: Exclude<MegaKey, null>) => {
    if (!isFinePointer()) return;
    clearCloseTimer();
    setOpenMega(key);
  };

  const handleMegaToggle = (key: Exclude<MegaKey, null>) => {
    clearCloseTimer();
    setOpenMega((prev) => (prev === key ? null : key));
  };

  const closeMegaAndRestore = (restoreFocus: boolean) => {
    clearCloseTimer();
    const prev = openMega;
    setOpenMega(null);
    if (restoreFocus) {
      if (prev === 'packs') packsTriggerRef.current?.focus();
      if (prev === 'atelier') atelierTriggerRef.current?.focus();
    }
  };

  useEffect(() => {
    if (!openMega) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMegaAndRestore(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openMega]);

  useEffect(() => {
    if (mobileMenuOpen) {
      mobileCloseRef.current?.focus();
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  const handleNavJump = () => {
    clearCloseTimer();
    setOpenMega(null);
    if (mobileMenuOpen) {
      onToggleMobileMenu(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {openMega && (
          <motion.div
            key="mega-scrim"
            className="hl-mega-scrim"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            onClick={() => closeMegaAndRestore(false)}
          />
        )}
      </AnimatePresence>

      <header
        className={isScrolled ? 'hl-header hl-header-scrolled' : 'hl-header'}
        onMouseLeave={scheduleMegaClose}
        onMouseEnter={clearCloseTimer}
      >
        <ScrollProgressRail />
        <div className="container-hl hl-header-inner">
          <a
            href="#top"
            className="hl-brand-link hl-focus-light"
            onClick={handleNavJump}
          >
            <HeadlandMark />
            <span className="hl-wordmark">Headland</span>
          </a>

          <nav aria-label="Primary" className="hl-desktop-nav">
            <button
              ref={packsTriggerRef}
              type="button"
              className="hl-nav-item hl-focus-light"
              aria-expanded={openMega === 'packs'}
              aria-controls="mega-packs"
              onClick={() => handleMegaToggle('packs')}
              onMouseEnter={() => handleMegaEnter('packs')}
            >
              <span>Packs</span>
              <ChevronDown
                size={16}
                strokeWidth={1.5}
                aria-hidden="true"
                className="hl-nav-chevron"
              />
            </button>

            <button
              ref={atelierTriggerRef}
              type="button"
              className="hl-nav-item hl-focus-light"
              aria-expanded={openMega === 'atelier'}
              aria-controls="mega-atelier"
              onClick={() => handleMegaToggle('atelier')}
              onMouseEnter={() => handleMegaEnter('atelier')}
            >
              <span>Atelier</span>
              <ChevronDown
                size={16}
                strokeWidth={1.5}
                aria-hidden="true"
                className="hl-nav-chevron"
              />
            </button>

            <a
              href="#dispatches"
              className="hl-nav-item hl-focus-light"
              onClick={handleNavJump}
            >
              Field logs
            </a>
          </nav>

          <div className="hl-header-utils">
            {/* Tablet & Desktop Bag Trigger (Hidden below 40rem so 320px keeps single compact Menu button) */}
            <button
              type="button"
              className="btn-outline-light nav-compact-btn hl-desktop-only hl-tabular"
              onClick={() => {
                setOpenMega(null);
                onOpenBag();
              }}
              aria-label={`Open pack bag, ${bagCount} items`}
            >
              <ShoppingBag size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Bag ({bagCount})</span>
            </button>

            <button
              type="button"
              className="btn-outline-light hl-tablet-bag hl-tabular"
              onClick={onOpenBag}
              aria-label={`Open pack bag, ${bagCount} items`}
            >
              <ShoppingBag size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Bag ({bagCount})</span>
            </button>

            <a
              href="#offer"
              className="btn-primary nav-compact-btn hl-desktop-only"
              onClick={handleNavJump}
            >
              Claim 15% off
            </a>

            <button
              ref={mobileMenuTriggerRef}
              type="button"
              className="hl-mobile-menu-btn hl-focus-light"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => onToggleMobileMenu(true)}
            >
              <Menu size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Full-Width Desktop Mega-Menus with AnimatePresence */}
        <AnimatePresence mode="wait">
          {openMega === 'packs' && (
            <motion.div
              key="mega-packs"
              id="mega-packs"
              className="hl-mega-panel"
              role="region"
              aria-label="Packs navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onMouseEnter={clearCloseTimer}
              onMouseLeave={scheduleMegaClose}
            >
            <div className="container-hl hl-mega-grid">
              <div>
                <p className="hl-mega-col-title">Carry-on and daily</p>
                <a
                  href="#packs"
                  className="hl-mega-link hl-focus-light"
                  onClick={handleNavJump}
                >
                  <div className="font-medium">38L Harbor Weekender</div>
                  <div className="text-sm hl-ink-muted hl-tabular">
                    FAA overhead carry-on, $385
                  </div>
                </a>
                <a
                  href="#packs"
                  className="hl-mega-link hl-focus-light"
                  onClick={handleNavJump}
                >
                  <div className="font-medium">24L Daily Rolltop</div>
                  <div className="text-sm hl-ink-muted hl-tabular">
                    Personal-item commuter pack, $295
                  </div>
                </a>
              </div>

              <div>
                <p className="hl-mega-col-title">Extended crossings</p>
                <a
                  href="#packs"
                  className="hl-mega-link hl-focus-light"
                  onClick={handleNavJump}
                >
                  <div className="font-medium">45L Expedition Locker</div>
                  <div className="text-sm hl-ink-muted hl-tabular">
                    Deck and mainline cargo duffel, $420
                  </div>
                </a>
                <a
                  href="#offer"
                  className="hl-mega-link hl-focus-light"
                  onClick={handleNavJump}
                >
                  <div className="font-medium">First crossing offer</div>
                  <div className="text-sm hl-ink-muted hl-tabular">
                    15% off plus free Martexin Wax Tin
                  </div>
                </a>
              </div>

              <div>
                <p className="hl-mega-col-title">Included with every pack</p>
                <a
                  href="#offer"
                  className="hl-mega-link hl-focus-light"
                  onClick={handleNavJump}
                >
                  <div className="font-medium">Free Martexin Wax Tin</div>
                  <div className="text-sm hl-ink-muted hl-tabular">
                    4 oz reproofing balm ($18 value)
                  </div>
                </a>
                <a
                  href="#offer"
                  className="hl-mega-link hl-focus-light"
                  onClick={handleNavJump}
                >
                  <div className="font-medium">45-day rain trial</div>
                  <div className="text-sm hl-ink-muted">
                    Test in coastal weather, free returns
                  </div>
                </a>
                <a
                  href="#craft"
                  className="hl-mega-link hl-focus-light"
                  onClick={handleNavJump}
                >
                  <div className="font-medium">Lifetime seam repair</div>
                  <div className="text-sm hl-ink-muted">
                    Portland and Aberdeen workshops
                  </div>
                </a>
              </div>

              <div className="hl-mega-promo">
                <div className="hl-plate-43">
                  <MediaSlot
                    slot="pack-harbor-38l"
                    finishId={activeFinish}
                    sizes="280px"
                    compactControls
                  />
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-medium">{harborPack.name}</span>
                  <span className="font-medium hl-tabular">
                    ${harborPack.price}
                  </span>
                </div>
                <p className="text-sm hl-ink-muted m-0 hl-tabular">
                  {harborPack.dimensionsIn}
                </p>
                <div>
                  <a
                    href="#packs"
                    className="link-inline-light text-sm"
                    onClick={handleNavJump}
                  >
                    Inspect pack
                  </a>
                </div>
              </div>
              </div>
            </motion.div>
          )}

          {openMega === 'atelier' && (
            <motion.div
              key="mega-atelier"
              id="mega-atelier"
              className="hl-mega-panel"
              role="region"
              aria-label="Atelier navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onMouseEnter={clearCloseTimer}
              onMouseLeave={scheduleMegaClose}
            >
            <div className="container-hl hl-mega-grid">
              <div>
                <p className="hl-mega-col-title">Materials and repair</p>
                <a
                  href="#craft"
                  className="hl-mega-link hl-focus-light"
                  onClick={handleNavJump}
                >
                  <div className="font-medium">Four-layer craft anatomy</div>
                  <div className="text-sm hl-ink-muted">
                    18 oz duck, RF TPU, cast brass
                  </div>
                </a>
              </div>

              <div>
                <p className="hl-mega-col-title">Longevity archive</p>
                <a
                  href="#dispatches"
                  className="hl-mega-link hl-focus-light"
                  onClick={handleNavJump}
                >
                  <div className="font-medium">Field dispatches</div>
                  <div className="text-sm hl-ink-muted">
                    Representative North Atlantic service logs
                  </div>
                </a>
                <a
                  href="#offer"
                  className="hl-mega-link hl-focus-light"
                  onClick={handleNavJump}
                >
                  <div className="font-medium">45-day rain trial</div>
                  <div className="text-sm hl-ink-muted">
                    Real weather wear guarantee
                  </div>
                </a>
              </div>

              <div>
                <p className="hl-mega-col-title">Portland and Aberdeen benches</p>
                <a
                  href="#offer"
                  className="hl-mega-link hl-focus-light"
                  onClick={handleNavJump}
                >
                  <div className="font-medium">Free stitch and rivet repair</div>
                  <div className="text-sm hl-ink-muted">
                    Lifetime seam guarantee
                  </div>
                </a>
                <a
                  href="#offer"
                  className="hl-mega-link hl-focus-light"
                  onClick={handleNavJump}
                >
                  <div className="font-medium">Annual hot-kettle re-wax</div>
                  <div className="text-sm hl-ink-muted hl-tabular">
                    $24 workshop reproofing service
                  </div>
                </a>
              </div>

              <div className="hl-mega-promo">
                <p className="hl-h3">First crossing offer</p>
                <p className="text-sm hl-ink-secondary m-0">
                  Save 15% on any pack today and get a complimentary 4 oz Martexin Wax Tin.
                </p>
                <div className="pt-1">
                  <a
                    href="#offer"
                    className="btn-primary"
                    onClick={handleNavJump}
                  >
                    Claim 15% off
                  </a>
                </div>
              </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer with AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-portal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          >
            <motion.div
              className="hl-drawer-scrim"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={() => {
                onToggleMobileMenu(false);
                mobileMenuTriggerRef.current?.focus();
              }}
            />
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="hl-drawer"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            >
            <div className="hl-drawer-head">
              <div className="flex items-center gap-2">
                <HeadlandMark compact />
                <span className="hl-wordmark">Headland</span>
              </div>
              <button
                ref={mobileCloseRef}
                type="button"
                className="hl-stepper-btn hl-focus-light"
                aria-label="Close navigation menu"
                onClick={() => {
                  onToggleMobileMenu(false);
                  mobileMenuTriggerRef.current?.focus();
                }}
              >
                <X size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="hl-drawer-body flex flex-col gap-5">
              {/* Pinned top utility row: Bag (N) */}
              <button
                type="button"
                className="btn-outline-light w-full justify-between hl-tabular"
                onClick={() => {
                  onToggleMobileMenu(false);
                  onOpenBag();
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <ShoppingBag size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Bag ({bagCount})</span>
                </span>
                <span className="text-sm hl-ink-muted">Open drawer</span>
              </button>

              {/* Packs Accordion */}
              <div>
                <button
                  type="button"
                  className="hl-disclosure-trigger hl-focus-light"
                  aria-expanded={mobileAccordion === 'packs'}
                  onClick={() =>
                    setMobileAccordion((prev) =>
                      prev === 'packs' ? null : 'packs'
                    )
                  }
                >
                  <span>Packs</span>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className={
                      mobileAccordion === 'packs'
                        ? 'hl-nav-chevron rotate-180'
                        : 'hl-nav-chevron'
                    }
                  />
                </button>
                <div
                  className="hl-disclosure-panel"
                  data-open={mobileAccordion === 'packs'}
                >
                  <div className="hl-disclosure-inner">
                    <div className="flex flex-col gap-2 pb-3 pt-1">
                      <a
                        href="#packs"
                        className="hl-mega-link hl-focus-light"
                        onClick={handleNavJump}
                      >
                        <div className="font-medium">38L Harbor Weekender</div>
                        <div className="text-sm hl-ink-muted hl-tabular">
                          FAA overhead carry-on, $385
                        </div>
                      </a>
                      <a
                        href="#packs"
                        className="hl-mega-link hl-focus-light"
                        onClick={handleNavJump}
                      >
                        <div className="font-medium">24L Daily Rolltop</div>
                        <div className="text-sm hl-ink-muted hl-tabular">
                          Personal-item commuter pack, $295
                        </div>
                      </a>
                      <a
                        href="#packs"
                        className="hl-mega-link hl-focus-light"
                        onClick={handleNavJump}
                      >
                        <div className="font-medium">45L Expedition Locker</div>
                        <div className="text-sm hl-ink-muted hl-tabular">
                          Deck and mainline cargo duffel, $420
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Atelier Accordion */}
              <div>
                <button
                  type="button"
                  className="hl-disclosure-trigger hl-focus-light"
                  aria-expanded={mobileAccordion === 'atelier'}
                  onClick={() =>
                    setMobileAccordion((prev) =>
                      prev === 'atelier' ? null : 'atelier'
                    )
                  }
                >
                  <span>Atelier</span>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className={
                      mobileAccordion === 'atelier'
                        ? 'hl-nav-chevron rotate-180'
                        : 'hl-nav-chevron'
                    }
                  />
                </button>
                <div
                  className="hl-disclosure-panel"
                  data-open={mobileAccordion === 'atelier'}
                >
                  <div className="hl-disclosure-inner">
                    <div className="flex flex-col gap-2 pb-3 pt-1">
                      <a
                        href="#craft"
                        className="hl-mega-link hl-focus-light"
                        onClick={handleNavJump}
                      >
                        <div className="font-medium">Four-layer craft anatomy</div>
                        <div className="text-sm hl-ink-muted">
                          18 oz duck, RF TPU, cast brass
                        </div>
                      </a>
                      <a
                        href="#dispatches"
                        className="hl-mega-link hl-focus-light"
                        onClick={handleNavJump}
                      >
                        <div className="font-medium">Field dispatches</div>
                        <div className="text-sm hl-ink-muted">
                          Representative North Atlantic service logs
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2 hl-border-t-light pt-4">
                <a
                  href="#craft"
                  className="hl-nav-item hl-focus-light justify-start"
                  onClick={handleNavJump}
                >
                  Craft anatomy
                </a>
                <a
                  href="#dispatches"
                  className="hl-nav-item hl-focus-light justify-start"
                  onClick={handleNavJump}
                >
                  Field logs
                </a>
              </div>
            </div>

            <div className="hl-drawer-foot">
              <a
                href="#offer"
                className="btn-primary w-full"
                onClick={handleNavJump}
              >
                Claim 15% off
              </a>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
