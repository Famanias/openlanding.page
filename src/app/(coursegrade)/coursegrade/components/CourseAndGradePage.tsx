'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { Header, type NavSectionId } from './Header';
import { HeroSection } from './HeroSection';
import { RunoffLabSection } from './RunoffLabSection';
import { ScopesSection } from './ScopesSection';
import { MasonryTourSection } from './MasonryTourSection';
import { FieldSurveysSection } from './FieldSurveysSection';
import { EstimatorSection } from './EstimatorSection';
import { FooterSection } from './FooterSection';
import { ScopeBagDrawer, SurveyDossierDrawer } from './SlideOverDrawers';
import {
  getScrollTelemetryPhase,
  type ScrollTelemetryPhase,
} from '../lib/hydrology';
import {
  calculateBagSummary,
  type AccessWidthId,
  type BagItem,
  type RegionId,
} from '../lib/estimator';
import {
  SAMPLE_BOX_SPEC,
  type FieldSurveyProject,
  type TradeScopeItem,
} from '../lib/data';

export function CourseAndGradePage() {
  const [gradeLaserActive, setGradeLaserActive] = useState(false);
  const [headerState, setHeaderState] = useState<'top' | 'scrolled' | 'hidden'>('top');
  const [activeSection, setActiveSection] = useState<NavSectionId>('runoff-lab');
  const [telemetry, setTelemetry] = useState<ScrollTelemetryPhase>(() =>
    getScrollTelemetryPhase(0)
  );

  // Scope & Sample Bag state (pre-seeded empty so user actions visibly add/update items)
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagRegion, setBagRegion] = useState<RegionId>('asheville-nc');
  const [bagAccessWidth, setBagAccessWidth] = useState<AccessWidthId>('open-yard');

  // Field Survey Dossier Drawer state
  const [activeDossier, setActiveDossier] = useState<FieldSurveyProject | null>(null);

  // Refs to avoid setState per scroll pixel
  const lastScrollYRef = useRef(0);
  const lastPhaseIndexRef = useRef(0);
  const lastHeaderStateRef = useRef<'top' | 'scrolled' | 'hidden'>('top');
  const lastActiveSectionRef = useRef<NavSectionId>('runoff-lab');

  // Single rAF scroll engine writing CSS custom properties (--scroll-p, --hero-p, --scroll-vel)
  useEffect(() => {
    let rafId = 0;
    let scheduled = false;

    const updateScroll = () => {
      scheduled = false;
      const y = window.scrollY;
      const docHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollP = Math.max(0, Math.min(1, y / docHeight));
      const heroP = Math.max(0, Math.min(1, y / Math.max(1, window.innerHeight * 0.9)));
      const vel = y - lastScrollYRef.current;

      const root = document.documentElement;
      root.style.setProperty('--scroll-p', scrollP.toFixed(4));
      root.style.setProperty('--hero-p', heroP.toFixed(4));
      root.style.setProperty('--scroll-vel', Math.max(-40, Math.min(40, vel)).toFixed(1));

      // Reactive Header state (top | scrolled | hidden)
      let nextHeader: 'top' | 'scrolled' | 'hidden' = 'top';
      if (y <= 48) {
        nextHeader = 'top';
      } else if (vel > 8 && y > 180) {
        nextHeader = 'hidden';
      } else if (vel < -4 || lastHeaderStateRef.current === 'scrolled') {
        nextHeader = 'scrolled';
      } else {
        nextHeader = lastHeaderStateRef.current;
      }

      if (nextHeader !== lastHeaderStateRef.current) {
        lastHeaderStateRef.current = nextHeader;
        setHeaderState(nextHeader);
      }

      // Throttled numeric telemetry phase change (only 3 phase boundaries, zero per-pixel React re-renders)
      const phase = getScrollTelemetryPhase(scrollP);
      if (phase.index !== lastPhaseIndexRef.current) {
        lastPhaseIndexRef.current = phase.index;
        setTelemetry(phase);
      }

      // Active navigation section check
      const sectionOrder: NavSectionId[] = ['runoff-lab', 'scopes', 'masonry', 'surveys'];
      let matched: NavSectionId = 'runoff-lab';
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            matched = id;
          }
        }
      }
      if (matched !== lastActiveSectionRef.current) {
        lastActiveSectionRef.current = matched;
        setActiveSection(matched);
      }

      lastScrollYRef.current = y;
    };

    const onScroll = () => {
      if (!scheduled) {
        scheduled = true;
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Scroll Reveal Observer ([data-reveal] -> [data-in="true"]) with generous sweep fallback
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (nodes.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      nodes.forEach((n) => n.setAttribute('data-in', 'true'));
      return;
    }

    const revealVisible = () => {
      const vh = window.innerHeight || 900;
      for (const n of nodes) {
        if (n.getAttribute('data-in') === 'true') continue;
        const rect = n.getBoundingClientRect();
        if (rect.top < vh + 140 && rect.bottom > -120) {
          n.setAttribute('data-in', 'true');
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-in', 'true');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '140px 0px 140px 0px', threshold: 0.01 }
    );

    nodes.forEach((n) => observer.observe(n));
    revealVisible();
    window.addEventListener('scroll', revealVisible, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisible);
    };
  }, []);

  // Global Keyboard Shortcut [X] for Grade Laser Toggle (ignored when typing in inputs/textareas)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'x' || e.key === 'X') {
        setGradeLaserActive((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateTo = useCallback((href: string) => {
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const id = href.replace(/^#/, '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAddSampleBox = useCallback(() => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.id === SAMPLE_BOX_SPEC.id);
      if (existing) {
        return prev.map((i) =>
          i.id === SAMPLE_BOX_SPEC.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: SAMPLE_BOX_SPEC.id,
          kind: 'sample-box',
          title: SAMPLE_BOX_SPEC.title,
          unitLabel: 'Crated stone + #57/#89 vials',
          unitPrice: SAMPLE_BOX_SPEC.price,
          quantity: 1,
          creditable: true,
        },
      ];
    });
    setBagOpen(true);
  }, []);

  const handleAddScope = useCallback((scope: TradeScopeItem) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.id === scope.id);
      if (existing) {
        return prev.map((i) =>
          i.id === scope.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: scope.id,
          kind: 'scope',
          title: scope.title,
          unitLabel: scope.bagUnitLabel,
          unitPrice: scope.unitPriceEstimate,
          quantity: 1,
        },
      ];
    });
    setBagOpen(true);
  }, []);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setBagItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const bagSummary = calculateBagSummary(bagItems, bagAccessWidth, bagRegion);
  const sampleBoxInBag = bagItems.some((i) => i.id === SAMPLE_BOX_SPEC.id);

  const bagSummaryNote =
    bagSummary.itemCount > 0
      ? `Bag Packet Attached: ${bagSummary.itemCount} item(s) · ${
          bagRegion === 'asheville-nc' ? 'Asheville NC' : 'Charlottesville VA'
        }${bagSummary.sampleCreditApplied > 0 ? ' · $65 Sample Credit Applied' : ''}`
      : undefined;

  return (
    <div
      data-grade-laser={gradeLaserActive ? 'true' : 'false'}
      className="relative min-h-screen w-full overflow-x-clip bg-[#131714]"
    >
      <Header
        headerState={headerState}
        activeSection={activeSection}
        telemetry={telemetry}
        gradeLaserActive={gradeLaserActive}
        onToggleGradeLaser={() => setGradeLaserActive((v) => !v)}
        bagCount={bagSummary.itemCount}
        onOpenBag={() => setBagOpen(true)}
        onNavigate={navigateTo}
      />

      <main>
        <HeroSection
          onBookWalk={() => navigateTo('#estimator')}
          onSimulateRunoff={() => navigateTo('#runoff-lab')}
        />

        <RunoffLabSection />

        <ScopesSection
          onAddScopeToBag={handleAddScope}
          onAddSampleBoxToBag={handleAddSampleBox}
          sampleBoxInBag={sampleBoxInBag}
        />

        <MasonryTourSection />

        <FieldSurveysSection onOpenDossier={(project) => setActiveDossier(project)} />

        <EstimatorSection bagSummaryNote={bagSummaryNote} />
      </main>

      <FooterSection
        onNavigate={navigateTo}
        onOpenSampleBag={() => setBagOpen(true)}
      />

      {/* Sticky Bottom Mobile CTA Bar (<768px, compact 48px height to stay <=15% viewport cap) */}
      <div
        role="region"
        aria-label="Mobile quick actions"
        className="fixed right-0 bottom-0 left-0 z-30 flex h-12 items-stretch border-t border-[#F5F3EE]/16 bg-[#131714]/95 backdrop-blur-md md:hidden"
      >
        <a
          href="tel:+18285550192"
          className="flex flex-1 items-center justify-center gap-2 border-r border-[#F5F3EE]/14 font-mono text-[12px] font-medium text-[#F5F3EE] active:bg-[#1E2420]"
        >
          <Phone className="h-3.5 w-3.5 text-[#B8532A]" aria-hidden="true" />
          <span>Call Crew</span>
        </a>
        <button
          type="button"
          onClick={() => navigateTo('#estimator')}
          className="flex flex-1 items-center justify-center gap-2 bg-[#B8532A] font-sans text-[13px] font-semibold text-[#F5F3EE] active:bg-[#9A411E] cursor-pointer"
        >
          <span>Book Site Walk</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Focus-Trapped Slide-Over Drawers */}
      <ScopeBagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        region={bagRegion}
        accessWidth={bagAccessWidth}
        onChangeRegion={setBagRegion}
        onChangeAccessWidth={setBagAccessWidth}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onAddSampleBox={handleAddSampleBox}
        onProceedToWalk={() => {
          setBagOpen(false);
          navigateTo('#estimator');
        }}
      />

      <SurveyDossierDrawer
        project={activeDossier}
        onClose={() => setActiveDossier(null)}
        onBookSimilar={() => {
          setActiveDossier(null);
          navigateTo('#estimator');
        }}
      />
    </div>
  );
}
