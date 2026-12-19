'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useThermalScroll } from '../hooks/use-thermal-scroll';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { ThermalLabSection } from '../components/ThermalLabSection';
import { CabinSeriesSection } from '../components/CabinSeriesSection';
import { MaterialTourSection } from '../components/MaterialTourSection';
import { InstallationsSection } from '../components/InstallationsSection';
import { ConfiguratorSection } from '../components/ConfiguratorSection';
import { CodedFooter } from '../components/CodedFooter';
import {
  BuildBagDrawer,
  SiteDossierDrawer,
  SpecSheetDrawer,
} from '../components/Drawers';
import {
  BagItem,
  CabinId,
  CladdingId,
  ConfiguratorSelection,
  SiteInstallation,
  SPEC_SHEETS,
  SpecSheetDocument,
  StoveId,
} from '../lib/thermal-config';

export function SaunaLandingApp() {
  const [loylyActive, setLoylyActive] = useState(false);
  const [selectedCabinId, setSelectedCabinId] = useState<CabinId>('savu');
  const [bagOpen, setBagOpen] = useState(false);
  const [activeSiteDossier, setActiveSiteDossier] = useState<SiteInstallation | null>(null);
  const [activeSpecSheet, setActiveSpecSheet] = useState<SpecSheetDocument | null>(null);

  const [bagItems, setBagItems] = useState<BagItem[]>([
    {
      key: 'savu-default',
      cabinId: 'savu',
      cladding: 'charred-spruce',
      stove: 'electric-9kw',
      includePlungeDeck: false,
      quantity: 1,
    },
  ]);

  const { headerState, activeSection, telemetry } = useThermalScroll(loylyActive);

  // Global keyboard shortcut: press 'L' to toggle Löyly steam atmosphere (ignored when typing in inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        target?.isContentEditable
      ) {
        return;
      }
      if (e.key === 'l' || e.key === 'L') {
        setLoylyActive((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const addSelectionToBag = useCallback((selection: ConfiguratorSelection) => {
    setBagItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.cabinId === selection.cabinId &&
          item.cladding === selection.cladding &&
          item.stove === selection.stove &&
          item.includePlungeDeck === selection.includePlungeDeck
      );
      if (existing) {
        return prev.map((item) =>
          item.key === existing.key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key: `${selection.cabinId}-${Date.now()}`,
          ...selection,
          quantity: 1,
        },
      ];
    });
    setBagOpen(true);
  }, []);

  const handleQuickAddCabin = useCallback(
    (cabinId: CabinId) => {
      addSelectionToBag({
        cabinId,
        cladding: 'charred-spruce',
        stove: 'electric-9kw',
        includePlungeDeck: cabinId === 'sisu',
      });
    },
    [addSelectionToBag]
  );

  const handleConfigureCabin = useCallback(
    (cabinId: CabinId) => {
      setSelectedCabinId(cabinId);
      scrollToSection('configure');
    },
    [scrollToSection]
  );

  const handleUpdateQuantity = useCallback((key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleUpdateVariant = useCallback(
    (
      key: string,
      patch: { cladding?: CladdingId; stove?: StoveId; includePlungeDeck?: boolean }
    ) => {
      setBagItems((prev) =>
        prev.map((item) => (item.key === key ? { ...item, ...patch } : item))
      );
    },
    []
  );

  const handleRemoveItem = useCallback((key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      data-loyly-steam={loylyActive ? 'on' : 'off'}
      className="min-h-screen bg-[#121110] text-[#F6F2EB]"
    >
      <Header
        headerState={headerState}
        activeSection={activeSection}
        telemetry={telemetry}
        loylyActive={loylyActive}
        onToggleLoyly={() => setLoylyActive((prev) => !prev)}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection loylyActive={loylyActive} onNavigate={scrollToSection} />

        <ThermalLabSection loylyActive={loylyActive} />

        <CabinSeriesSection
          loylyActive={loylyActive}
          onAddToBag={handleQuickAddCabin}
          onConfigureCabin={handleConfigureCabin}
        />

        <MaterialTourSection />

        <InstallationsSection onOpenDossier={(site) => setActiveSiteDossier(site)} />

        <ConfiguratorSection
          selectedCabinId={selectedCabinId}
          onSelectCabinId={setSelectedCabinId}
          onAddConfiguredToBag={addSelectionToBag}
        />
      </main>

      <CodedFooter
        onNavigate={scrollToSection}
        onSelectCabinForConfig={handleConfigureCabin}
        onOpenSpecSheet={(sheetId) => setActiveSpecSheet(SPEC_SHEETS[sheetId])}
      />

      {/* Slide-Over Drawers */}
      <BuildBagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        onUpdateQuantity={handleUpdateQuantity}
        onUpdateVariant={handleUpdateVariant}
        onRemoveItem={handleRemoveItem}
        onProceedToReservation={() => {
          setBagOpen(false);
          if (bagItems[0]) {
            setSelectedCabinId(bagItems[0].cabinId);
          }
          scrollToSection('configure');
        }}
      />

      <SiteDossierDrawer
        site={activeSiteDossier}
        onClose={() => setActiveSiteDossier(null)}
        onStartSimilarBuild={(site) => {
          setActiveSiteDossier(null);
          if (site.id === 'catskill-hemlock') setSelectedCabinId('kuru');
          else if (site.id === 'saimaa-birch') setSelectedCabinId('sisu');
          else setSelectedCabinId('savu');
          scrollToSection('configure');
        }}
      />

      <SpecSheetDrawer
        sheet={activeSpecSheet}
        onClose={() => setActiveSpecSheet(null)}
      />
    </div>
  );
}
