'use client';

import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  FINISH_OPTIONS,
  FieldDispatch,
  FinishId,
  PACKS,
  PackSpec,
} from '../../data/headlandData';
import { BagItem, computeBagTotals } from '../../lib/headlandLogic';
import { HeaderNav } from './HeaderNav';
import { HeroFold } from './HeroFold';
import { PackCollection } from './PackCollection';
import { CraftAnatomy } from './CraftAnatomy';
import { FieldDispatchDrawer, FieldDispatches } from './FieldDispatches';
import { PromoOfferCta } from './PromoOfferCta';
import { FooterLetter } from './FooterLetter';
import { PackBagDrawer } from './PackBagDrawer';

export function HeadlandStorefront() {
  const [activeFinish, setActiveFinish] = useState<FinishId>('olive');
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [promoApplied, setPromoApplied] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDossier, setActiveDossier] = useState<FieldDispatch | null>(
    null
  );

  const mainRef = useRef<HTMLElement | null>(null);
  const isModalOpen = bagOpen || mobileMenuOpen || activeDossier !== null;
  const bagTotals = computeBagTotals(bagItems, promoApplied);

  // Lock body scroll and mark <main> inert while any drawer is open
  // Drawers (FieldDispatchDrawer & PackBagDrawer) sit outside <main> so they remain fully interactive
  useEffect(() => {
    const mainEl = mainRef.current as (HTMLElement & { inert: boolean }) | null;
    if (mainEl) {
      mainEl.inert = isModalOpen;
    }
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      if (mainEl) {
        mainEl.inert = false;
      }
    };
  }, [isModalOpen]);

  // Escape closes any active drawer cleanly
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setBagOpen(false);
        setMobileMenuOpen(false);
        setActiveDossier(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const finishLabelFor = (finishId: FinishId): string => {
    return (
      FINISH_OPTIONS.find((f) => f.id === finishId)?.label ?? 'Waxed Olive'
    );
  };

  const addPackToBag = (
    pack: PackSpec,
    finishId: FinishId,
    withPromo = false
  ) => {
    const finishLabel = finishLabelFor(finishId);
    const key = `${pack.id}:${finishId}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: pack.id,
          kind: 'pack',
          name: pack.name,
          finishLabel,
          unitPrice: pack.price,
          quantity: 1,
        },
      ];
    });
    if (withPromo) {
      setPromoApplied(true);
    }
    setActiveDossier(null);
    setMobileMenuOpen(false);
    setBagOpen(true);
  };

  const updateQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <HeaderNav
        bagCount={bagTotals.itemCount}
        activeFinish={activeFinish}
        mobileMenuOpen={mobileMenuOpen}
        onOpenBag={() => {
          setMobileMenuOpen(false);
          setActiveDossier(null);
          setBagOpen(true);
        }}
        onToggleMobileMenu={(open) => {
          if (open) {
            setBagOpen(false);
            setActiveDossier(null);
          }
          setMobileMenuOpen(open);
        }}
      />

      <main id="main" ref={mainRef}>
        <HeroFold
          activeFinish={activeFinish}
          onSelectFinish={setActiveFinish}
          onQuickAddHeroPack={() => addPackToBag(PACKS[0], activeFinish)}
        />

        <PackCollection heroFinish={activeFinish} onAddPack={addPackToBag} />

        <CraftAnatomy />

        <FieldDispatches
          onOpenDossier={(dispatch) => {
            setBagOpen(false);
            setMobileMenuOpen(false);
            setActiveDossier(dispatch);
          }}
        />

        <PromoOfferCta
          initialFinish={activeFinish}
          onClaimOfferPack={(pack, finishId) =>
            addPackToBag(pack, finishId, true)
          }
        />

        <FooterLetter />
      </main>

      <FieldDispatchDrawer
        activeDossier={activeDossier}
        onCloseDossier={() => setActiveDossier(null)}
        onAddMatchingPack={(pack, finishId) => addPackToBag(pack, finishId)}
      />

      <PackBagDrawer
        open={bagOpen}
        items={bagItems}
        promoApplied={promoApplied}
        onClose={() => setBagOpen(false)}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        onClearBag={() => {
          setBagItems([]);
          setPromoApplied(false);
        }}
      />
    </MotionConfig>
  );
}
