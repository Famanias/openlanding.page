'use client';

import { useCallback, useRef, useState } from 'react';
import { ArrowUp, Menu, ShoppingBag } from 'lucide-react';
import {
  motion,
  MotionConfig,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import type { BuildId, LeatherId } from '../../data/latahData';
import {
  addConfiguredPairToBag,
  countBagUnits,
  createInitialBagState,
  normalizeConfigForBuild,
  removeBagItem,
  updateBagQuantity,
  type BagState,
  type PairConfig,
} from '../../lib/latahLogic';
import { BootSelectorStage } from './BootSelectorStage';
import { HeroWalkInStage } from './HeroWalkInStage';
import { LatahMark } from './LatahMark';
import {
  AnimatedInlineValue,
  EditorialReveal,
  HairlineRule,
  SPRING_TACTILE,
} from './MotionPrimitives';
import {
  OrderBagDrawer,
  WorkshopIndexDrawer,
} from './Overlays';
import { StageResoleSection } from './StageResoleSection';
import { StageSpokaneSection } from './StageSpokaneSection';

const INITIAL_CONFIG: PairConfig = {
  buildId: 'builderpro',
  schedule: 'quick-ship',
  lastId: '55',
  leatherId: 'seidel-brown',
  toeId: 'celastic',
  outsoleId: 'v100-black',
  size: '10.5',
  width: 'EE',
  includeFitSheet: true,
  includeCareKit: false,
};

export function LatahBootworksApp() {
  const [bag, setBag] = useState<BagState>(() => createInitialBagState());
  const [config, setConfig] = useState<PairConfig>(INITIAL_CONFIG);

  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);

  const menuTriggerRef = useRef<HTMLElement | null>(null);
  const bagTriggerRef = useRef<HTMLElement | null>(null);

  const reducedMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 24;
    setHeaderScrolled((prev) => (prev === next ? prev : next));
  });

  const bagCount = countBagUnits(bag);

  const handleSelectBuildForConfig = useCallback(
    (buildId: BuildId, leatherOverride?: LeatherId) => {
      setConfig((prev) => {
        const next = normalizeConfigForBuild(prev, buildId);
        if (leatherOverride && buildId !== 'hotshot') {
          return { ...next, leatherId: leatherOverride };
        }
        return next;
      });
    },
    [],
  );

  const handleUpdateSize = useCallback((size: string) => {
    setConfig((prev) => (prev.size === size ? prev : { ...prev, size }));
  }, []);

  const handleUpdateWidth = useCallback((width: string) => {
    setConfig((prev) => (prev.width === width ? prev : { ...prev, width }));
  }, []);

  const handleAddPairToBag = useCallback(
    (triggerEl: HTMLElement | null, options?: { deferOpenDrawer?: boolean }) => {
      setBag((prev) => addConfiguredPairToBag(prev, config));
      bagTriggerRef.current = triggerEl;
      if (!options?.deferOpenDrawer) {
        setBagOpen(true);
      }
    },
    [config],
  );

  const handleConfigureFromOverlay = useCallback(
    (buildId: BuildId) => {
      handleSelectBuildForConfig(buildId);
      const target = document.getElementById('builds');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [handleSelectBuildForConfig],
  );

  const handleToggleFitSheet = useCallback(() => {
    setBag((prev) => ({ ...prev, includeFitSheet: !prev.includeFitSheet }));
  }, []);

  const handleToggleCareKit = useCallback(() => {
    setBag((prev) => ({ ...prev, includeCareKit: !prev.includeCareKit }));
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <a className="skip-link" href="#latah-main">
          Skip to content
        </a>

        {/* N9 Edge-Aligned Minimal Sticky Dark Header */}
        <header
          className="latah-header"
          data-scrolled={headerScrolled ? 'true' : 'false'}
        >
          <div className="latah-container latah-header-inner">
            <a href="#top" className="latah-brand-link">
              <LatahMark />
              <span className="latah-wordmark">Latah Bootworks</span>
            </a>

            <div className="latah-nav-actions">
              <motion.button
                type="button"
                data-bag-trigger=""
                aria-label={`Open order bag (${bagCount} items)`}
                onClick={(e) => {
                  bagTriggerRef.current = e.currentTarget;
                  setBagOpen(true);
                }}
                whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                transition={SPRING_TACTILE}
                className="btn-base btn-outline-dark btn-nav-dark tabular"
              >
                <ShoppingBag size={16} strokeWidth={1.5} aria-hidden="true" />
                <span className="nav-btn-label">
                  Bag (<AnimatedInlineValue valueKey={bagCount}>{bagCount}</AnimatedInlineValue>)
                </span>
              </motion.button>

              <motion.button
                type="button"
                aria-label="Open workshop index"
                onClick={(e) => {
                  menuTriggerRef.current = e.currentTarget;
                  setMenuOpen(true);
                }}
                whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                transition={SPRING_TACTILE}
                className="btn-base btn-outline-dark btn-nav-dark"
              >
                <Menu size={16} strokeWidth={1.5} aria-hidden="true" />
                <span className="nav-btn-label">Menu</span>
              </motion.button>
            </div>
          </div>

          <motion.div
            aria-hidden="true"
            className="latah-scroll-progress"
            style={{ scaleX: reducedMotion ? scrollYProgress : progressScaleX }}
          />
        </header>

        <main id="latah-main">
          {/* Full-Bleed Sticky Scroll-Driven Walk-In Stage (#top Hero -> #inside 1.0 Inside Latah) */}
          <HeroWalkInStage />

          {/* Stage 2.0 */}
          <BootSelectorStage
            config={config}
            bagCount={bagCount}
            onSelectBuildForConfig={handleSelectBuildForConfig}
            onUpdateSize={handleUpdateSize}
            onUpdateWidth={handleUpdateWidth}
            onAddPairToBag={handleAddPairToBag}
            onOpenBagDrawer={() => setBagOpen(true)}
          />

          {/* Stage 3.0 */}
          <StageSpokaneSection
            includeFitSheetInBag={bag.includeFitSheet}
            onToggleFitSheetInBag={handleToggleFitSheet}
          />

          {/* Stage 4.0 */}
          <StageResoleSection />
        </main>

        {/* Ft4 Dense Typographic Colophon Footer */}
        <footer className="latah-footer">
          <div className="latah-container">
            <EditorialReveal className="footer-prose">
              <p>
                <span className="footer-lockup">
                  <LatahMark />
                  <span>Latah Bootworks</span>
                </span>
                Hand-lasted Pacific Northwest stitchdown boots built at 6510 E Sprague Ave, Spokane Valley, WA since 1964. Showroom open Mon–Sat; factory resoles and rebuilds serviced year-round.
              </p>
              <p className="footer-disclaimer">
                Photography and film on this site are AI-generated studies, not records of customer boots.
              </p>
            </EditorialReveal>

            <HairlineRule tone="dark" thickness={1} delay={0.1} className="mt-10" />

            <EditorialReveal delay={0.14} y={16} className="footer-utility footer-utility-no-border">
              <nav aria-label="Footer section links" className="footer-links">
                <a href="#inside" className="footer-jump-link">
                  Inside Latah
                </a>
                <a href="#builds" className="footer-jump-link">
                  Builds
                </a>
                <a href="#spokane" className="footer-jump-link">
                  Fit sheet
                </a>
                <a href="#resole" className="footer-jump-link">
                  Resole shop
                </a>
              </nav>

              <motion.button
                type="button"
                onClick={scrollToTop}
                whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                transition={SPRING_TACTILE}
                className="btn-base btn-outline-dark btn-back-top"
              >
                <ArrowUp size={16} strokeWidth={1.5} aria-hidden="true" className="btn-arrow-up" />
                <span>Back to top</span>
              </motion.button>
            </EditorialReveal>
          </div>
        </footer>

        {/* Accessible Overlays */}
        <WorkshopIndexDrawer
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          bagCount={bagCount}
          onOpenBag={() => setBagOpen(true)}
          returnFocusRef={menuTriggerRef}
        />

        <OrderBagDrawer
          open={bagOpen}
          onClose={() => setBagOpen(false)}
          bag={bag}
          onUpdateQty={(key, delta) => setBag((prev) => updateBagQuantity(prev, key, delta))}
          onRemoveItem={(key) => setBag((prev) => removeBagItem(prev, key))}
          onToggleFitSheet={handleToggleFitSheet}
          onToggleCareKit={handleToggleCareKit}
          onConfigureBuilderPro={() => handleConfigureFromOverlay('builderpro')}
          returnFocusRef={bagTriggerRef}
        />
      </div>
    </MotionConfig>
  );
}
