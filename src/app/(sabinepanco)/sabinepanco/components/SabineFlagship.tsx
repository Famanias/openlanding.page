'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import HeaderNav from './HeaderNav';
import HeroSection from './HeroSection';
import CatalogSection from './CatalogSection';
import FoundryTourSection from './FoundryTourSection';
import FieldBentoSection from './FieldBentoSection';
import FinalCtaSection from './FinalCtaSection';
import FooterSection from './FooterSection';
import BagDrawer from './BagDrawer';
import FieldDossierDrawer from './FieldDossierDrawer';
import {
  FLAGSHIP_PRODUCTS,
  type FlagshipProduct,
  type CompanionAccessory,
  type FieldStory,
} from '../lib/catalog-data';
import {
  addItemToCart,
  calculateCartTotals,
  removeCartItem,
  updateCartQuantity,
  type BasePanOption,
  type CartItem,
} from '../lib/sabine-logic';

const SECTION_IDS = ['shop', 'gilmer-shop', 'field-journal'];

export default function SabineFlagship() {
  const [headerState, setHeaderState] = useState<'top' | 'scrolled' | 'hidden'>(
    'top'
  );
  const [activeSection, setActiveSection] = useState<string>('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [serviceDiscount, setServiceDiscount] = useState<boolean>(false);
  const [bagOpen, setBagOpen] = useState<boolean>(false);
  const [activeStory, setActiveStory] = useState<FieldStory | null>(null);

  const lastScrollYRef = useRef<number>(0);
  const headerStateRef = useRef<'top' | 'scrolled' | 'hidden'>('top');

  // Lightweight scroll listener for hero parallax and reactive header visibility
  useEffect(() => {
    let ticking = false;
    const root = document.documentElement;

    const updateScroll = () => {
      ticking = false;
      const y = window.scrollY;
      const heroProgress = Math.max(
        0,
        Math.min(1, y / Math.max(1, window.innerHeight))
      );
      const velocity = y - lastScrollYRef.current;

      root.style.setProperty('--hero-p', heroProgress.toFixed(4));

      let nextHeader: 'top' | 'scrolled' | 'hidden' = headerStateRef.current;
      if (y <= 48) {
        nextHeader = 'top';
      } else if (velocity > 10 && y > 180) {
        nextHeader = 'hidden';
      } else if (velocity < -6 || y <= 180) {
        nextHeader = 'scrolled';
      }

      if (nextHeader !== headerStateRef.current) {
        headerStateRef.current = nextHeader;
        setHeaderState(nextHeader);
      }

      lastScrollYRef.current = y;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll Reveal Observer & Active Nav Section Observer
  useEffect(() => {
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-in', 'true');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const handleAddFlagship = useCallback((product: FlagshipProduct) => {
    setCart((prev) =>
      addItemToCart(prev, {
        key: product.id,
        sku: product.sku,
        name: product.name,
        subtitle: product.compareNote,
        unitPrice: product.price,
        image: product.image,
      })
    );
    setBagOpen(true);
  }, []);

  const handleAddBundle = useCallback(
    (bundle: BasePanOption) => {
      const target =
        FLAGSHIP_PRODUCTS.find((p) => p.id === bundle) ?? FLAGSHIP_PRODUCTS[0];
      handleAddFlagship(target);
    },
    [handleAddFlagship]
  );

  const handleAddAccessory = useCallback((acc: CompanionAccessory) => {
    setCart((prev) =>
      addItemToCart(prev, {
        key: `acc-${acc.id}`,
        sku: acc.sku,
        name: acc.name,
        subtitle: acc.origin,
        unitPrice: acc.price,
        image: acc.image,
      })
    );
    setBagOpen(true);
  }, []);

  const bagTotals = calculateCartTotals(cart, serviceDiscount);

  return (
    <div className="min-h-screen w-full bg-[#121113] text-[#121113]">
      <HeaderNav
        headerState={headerState}
        activeSection={activeSection}
        bagCount={bagTotals.itemCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <main>
        {/* Band 1: Full-Bleed Hearth Hero */}
        <HeroSection onAddHeroBundle={handleAddBundle} />

        {/* Band 2: Distilled Flagship Cookware & Companion Gear */}
        <CatalogSection
          onAddFlagship={handleAddFlagship}
          onAddAccessory={handleAddAccessory}
        />

        {/* Band 3: Gilmer Foundry Tour */}
        <FoundryTourSection />

        {/* Band 4: Field Journal & Durability Proof */}
        <FieldBentoSection onSelectStory={(story) => setActiveStory(story)} />

        {/* Band 5: Final Conversion CTA */}
        <FinalCtaSection onAddBundle={handleAddBundle} />
      </main>

      {/* Streamlined Footer */}
      <FooterSection onOpenBag={() => setBagOpen(true)} />

      {/* Mobile Sticky Bottom Buy Bar (<768px) */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#121113]/95 backdrop-blur-md border-t border-[#F5F1E9]/16 px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="text-[#F5F1E9] min-w-0">
          <p className="font-serif-display text-sm font-semibold truncate">
            The Original 11&quot; Skillet
          </p>
          <p className="font-foundry-mono tabular-nums text-[11px] text-[#C88A1E]">
            $225 · Free US Shipping
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleAddBundle('original-11')}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#9E3321] text-[#F5F1E9] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Shop 11&quot; · $225</span>
        </button>
      </div>

      {/* Slide-Over Shopping Bag Drawer */}
      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={cart}
        serviceDiscount={serviceDiscount}
        onToggleServiceDiscount={setServiceDiscount}
        onUpdateQty={(key, delta) =>
          setCart((prev) => updateCartQuantity(prev, key, delta))
        }
        onRemoveItem={(key) => setCart((prev) => removeCartItem(prev, key))}
        onQuickAddFlagship={() => handleAddBundle('original-11')}
        onClearBag={() => setCart([])}
      />

      {/* Slide-Over Field Dossier Drawer */}
      <FieldDossierDrawer
        story={activeStory}
        onClose={() => setActiveStory(null)}
        onAddOriginalSkillet={() => handleAddBundle('original-11')}
      />
    </div>
  );
}
