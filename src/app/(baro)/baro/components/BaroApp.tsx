'use client';

import React, { useCallback, useReducer, useState } from 'react';
import {
  AddonId,
  bagReducer,
  buildConfiguredBagItems,
  calculateBagSummary,
  calculateConfigTotal,
  FinishId,
  UPSELL_PUCK_PACK,
} from '../lib/cart';
import { computeScrollTelemetry, ScrollTelemetry } from '../lib/extraction';
import { ScrollEngine } from './ScrollEngine';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { ShotProfilerSection } from './ShotProfilerSection';
import { DualBoilerSection } from './DualBoilerSection';
import { ComparisonSection } from './ComparisonSection';
import { ConfiguratorSection } from './ConfiguratorSection';
import { ReviewsSection } from './ReviewsSection';
import { CareFaqSection } from './CareFaqSection';
import { FooterSection } from './FooterSection';
import { BagDrawer } from './BagDrawer';

export function BaroApp() {
  const [selectedFinish, setSelectedFinish] = useState<FinishId>('oxblood');
  const [selectedAddons, setSelectedAddons] = useState<AddonId[]>([]);
  const [appliedShotProfile, setAppliedShotProfile] = useState<string | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, dispatchBag] = useReducer(bagReducer, []);
  const [telemetry, setTelemetry] = useState<ScrollTelemetry>(() =>
    computeScrollTelemetry(0)
  );

  const configPricing = calculateConfigTotal(selectedAddons);
  const bagSummary = calculateBagSummary(bagItems);

  const handleToggleAddon = useCallback((addonId: AddonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  }, []);

  const handleAddConfiguredToBag = useCallback(() => {
    const newItems = buildConfiguredBagItems(
      selectedFinish,
      selectedAddons,
      appliedShotProfile ?? undefined
    );
    dispatchBag({ type: 'ADD_ITEMS', items: newItems });
    setBagOpen(true);
  }, [selectedFinish, selectedAddons, appliedShotProfile]);

  const handleAddUpsell = useCallback(() => {
    dispatchBag({
      type: 'ADD_ITEMS',
      items: [
        {
          id: UPSELL_PUCK_PACK.id,
          name: UPSELL_PUCK_PACK.name,
          sku: UPSELL_PUCK_PACK.sku,
          meta: UPSELL_PUCK_PACK.meta,
          unitPrice: UPSELL_PUCK_PACK.price,
          quantity: 1,
        },
      ],
    });
  }, []);

  return (
    <>
      <ScrollEngine telemetry={telemetry} onTelemetryUpdate={setTelemetry} />

      <Header
        bagCount={bagSummary.itemCount}
        onOpenBag={() => setBagOpen(true)}
        onQuickAddMachine={handleAddConfiguredToBag}
        telemetry={telemetry}
        configuredTotal={configPricing.total}
      />

      <main>
        <HeroSection telemetry={telemetry} configuredTotal={configPricing.total} />
        <ShotProfilerSection onApplyProfile={setAppliedShotProfile} />
        <DualBoilerSection />
        <ComparisonSection />
        <ConfiguratorSection
          selectedFinish={selectedFinish}
          onSelectFinish={setSelectedFinish}
          selectedAddons={selectedAddons}
          onToggleAddon={handleToggleAddon}
          appliedShotProfile={appliedShotProfile}
          onAddToBag={handleAddConfiguredToBag}
        />
        <ReviewsSection onSelectFinishFromStory={setSelectedFinish} />
        <CareFaqSection />
      </main>

      <FooterSection telemetry={telemetry} configuredTotal={configPricing.total} />

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        onIncrement={(id) => dispatchBag({ type: 'INCREMENT', id })}
        onDecrement={(id) => dispatchBag({ type: 'DECREMENT', id })}
        onRemove={(id) => dispatchBag({ type: 'REMOVE', id })}
        onAddUpsell={handleAddUpsell}
        onClearBag={() => dispatchBag({ type: 'CLEAR' })}
      />
    </>
  );
}
