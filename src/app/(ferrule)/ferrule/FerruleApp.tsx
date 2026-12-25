"use client";

import { useCallback, useState } from "react";
import { AtelierFooter } from "./atelier/AtelierFooter";
import { InkLab } from "./inks/InkLab";
import { getInk, getInstrument, NIB_GRINDS, type InkId, type InstrumentId, type NibGrindId } from "./instruments/catalog";
import { InstrumentStage } from "./instruments/InstrumentStage";
import { SmoothScroll } from "./motion/SmoothScroll";
import { Header } from "./sections/Header";
import {
  addTrayItem,
  inkTrayKey,
  instrumentTrayKey,
  removeTrayItem,
  setTrayItemQty,
  trayCount,
  type TrayItem,
} from "./tray/state";
import { TrayDrawer } from "./tray/TrayDrawer";

export function FerruleApp() {
  const [activeInkId, setActiveInkId] = useState<InkId>("iron-gall");
  const [trayItems, setTrayItems] = useState<TrayItem[]>([]);
  const [trayOpen, setTrayOpen] = useState(false);
  const [pulseTick, setPulseTick] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const activeInk = getInk(activeInkId);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2200);
  }, []);

  const handleAddInstrument = useCallback(
    (id: InstrumentId, grind: NibGrindId, qty: number) => {
      const pen = getInstrument(id);
      const grindSpec = NIB_GRINDS[grind];
      setTrayItems((prev) =>
        addTrayItem(
          prev,
          {
            key: instrumentTrayKey(id, grind, activeInk.id),
            kind: "instrument",
            id,
            name: pen.name,
            variantLabel: `${grindSpec.label} mm · ${activeInk.name}`,
            unitPriceUsd: pen.priceUsd,
            swatchHex: activeInk.hex,
          },
          qty,
        ),
      );
      setPulseTick((n) => n + 1);
      showToast(`Added ${pen.name} (${grindSpec.label})`);
    },
    [activeInk, showToast],
  );

  const handleAddInk = useCallback(
    (inkId: InkId) => {
      const ink = getInk(inkId);
      setTrayItems((prev) =>
        addTrayItem(
          prev,
          {
            key: inkTrayKey(ink.id),
            kind: "ink",
            id: ink.id,
            name: `${ink.name} Ink`,
            variantLabel: `${ink.code} · ${ink.volumeMl} ml glass`,
            unitPriceUsd: ink.priceUsd,
            swatchHex: ink.hex,
          },
          1,
        ),
      );
      setPulseTick((n) => n + 1);
      showToast(`Added ${ink.name} bottle`);
    },
    [showToast],
  );

  const handleSelectChapter = useCallback(() => {
    // Scroll target handled directly by Header; hook keeps room for future telemetry.
  }, []);

  return (
    <div
      className="fr-shell"
      style={{ "--fr-accent": activeInk.hex, "--fr-accent-light": activeInk.lightHex } as React.CSSProperties}
    >
      <SmoothScroll />
      <a href="#instruments" className="fr-skip">
        Skip to collection
      </a>

      <Header
        activeInk={activeInk}
        trayCount={trayCount(trayItems)}
        trayPulseTick={pulseTick}
        onOpenTray={() => setTrayOpen(true)}
        onSelectChapter={handleSelectChapter}
      />

      <main className="fr-main">
        <InstrumentStage
          activeInk={activeInk}
          onSelectInk={setActiveInkId}
          onAddInstrument={handleAddInstrument}
        />

        <InkLab
          activeInk={activeInk}
          onSelectInk={setActiveInkId}
          onAddInk={handleAddInk}
        />

        <AtelierFooter activeInk={activeInk} />
      </main>

      <TrayDrawer
        open={trayOpen}
        items={trayItems}
        onClose={() => setTrayOpen(false)}
        onSetQty={(key, qty) => setTrayItems((prev) => setTrayItemQty(prev, key, qty))}
        onRemove={(key) => setTrayItems((prev) => removeTrayItem(prev, key))}
        onClear={() => setTrayItems([])}
      />

      <div className={`fr-toast${toast ? " is-visible" : ""}`} role="status" aria-live="polite">
        {toast ?? ""}
      </div>
    </div>
  );
}
