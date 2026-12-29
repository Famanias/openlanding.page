"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BATH_BEATS } from "./bath/choreography";
import { DevelopStage } from "./bath/DevelopStage";
import type { FilmStockId, StopShift } from "./lab/exposures";
import { PushPullLab } from "./lab/PushPullLab";
import { SmoothScroll } from "./motion/SmoothScroll";
import {
  getElementScrollTop,
  getHostViewportHeight,
  scrollToHostY,
} from "./motion/hostScroll";
import { Header } from "./sections/Header";
import { ContactSheet } from "./sheet/ContactSheet";
import type { SheetPlate } from "./sheet/plates";
import { MailOrderSection } from "./slip/MailOrderSection";
import { SlipDrawer } from "./slip/SlipDrawer";
import {
  slipSummary,
  updateSlipQty,
  upsertSlipItem,
  type CutOption,
  type RollFormat,
  type ScanTier,
  type SlipItem,
} from "./slip/state";

export function PanchroApp() {
  const trackRef = useRef<HTMLElement | null>(null);
  const [items, setItems] = useState<SlipItem[]>([]);
  const [slipOpen, setSlipOpen] = useState(false);

  // Shared roll builder state synced when user selects a Push/Pull recipe
  const [format, setFormat] = useState<RollFormat>("35mm");
  const [stock, setStock] = useState<FilmStockId>("c41");
  const [stop, setStop] = useState<StopShift>(0);
  const [scan, setScan] = useState<ScanTier>("web");
  const [cut, setCut] = useState<CutOption>("sleeved");
  const [prints, setPrints] = useState(false);

  const summary = slipSummary(items);
  const selectedPrintIds = items
    .filter((i) => i.kind === "print")
    .map((i) => i.id.replace("print:", ""));

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".pn-reveal"));
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
    );

    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleJumpBeat = (beatIndex: 0 | 1 | 2 | 3) => {
    const track = trackRef.current;
    if (!track) return;
    const beat = BATH_BEATS[beatIndex];
    const targetFrac = Math.min(0.96, (beat.start + beat.end) * 0.5);
    const span = Math.max(1, track.offsetHeight - getHostViewportHeight());
    const top = getElementScrollTop(track) + span * targetFrac;
    scrollToHostY(top, "smooth");
  };

  const handleSelectRecipe = (nextStock: FilmStockId, nextStop: StopShift) => {
    setStock(nextStock);
    setStop(nextStop);
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleTogglePrint = (plate: SheetPlate) => {
    const id = `print:${plate.id}`;
    setItems((prev) => {
      if (prev.some((i) => i.id === id)) {
        return prev.filter((i) => i.id !== id);
      }
      return upsertSlipItem(prev, {
        id,
        kind: "print",
        label: `8×10 Rag Print · ${plate.frame}`,
        detail: `${plate.title} · ${plate.stock}`,
        unitUsd: plate.printUsd,
        qty: 1,
        turnaroundDays: 3,
      });
    });
  };

  const handleAddRoll = (item: SlipItem) => {
    setItems((prev) => upsertSlipItem(prev, item));
    setSlipOpen(true);
  };

  const handleCloseSlip = useCallback(() => {
    setSlipOpen(false);
  }, []);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setItems((prev) => updateSlipQty(prev, id, delta));
  }, []);

  return (
    <div className="pn-root">
      <SmoothScroll />
      <a href="#lab" className="pn-skip-link">
        Skip to exposure bench
      </a>

      <Header
        slipCount={summary.count}
        onOpenSlip={() => setSlipOpen(true)}
        onJumpBeat={handleJumpBeat}
      />

      <main>
        <DevelopStage trackRef={trackRef} />
        <PushPullLab onSelectRecipe={handleSelectRecipe} />
        <ContactSheet selectedIds={selectedPrintIds} onTogglePrint={handleTogglePrint} />
        <MailOrderSection
          format={format}
          stock={stock}
          stop={stop}
          scan={scan}
          cut={cut}
          prints={prints}
          onChangeFormat={setFormat}
          onChangeStock={setStock}
          onChangeStop={setStop}
          onChangeScan={setScan}
          onChangeCut={setCut}
          onChangePrints={setPrints}
          onAddRoll={handleAddRoll}
          slipCount={summary.count}
        />
      </main>

      <footer className="pn-footer">
        <div className="pn-container pn-footer-grid">
          <div className="pn-footer-col">
            <span className="pn-mono-xs">Fictional Showcase Lab</span>
            <p>2148 N Milwaukee Ave, Chicago</p>
            <p>Tue – Sat · 10:00 – 18:00 CT</p>
          </div>
          <div className="pn-footer-col">
            <span className="pn-mono-xs">Chemistry Lines</span>
            <p>C-41 Color · 2 days</p>
            <p>Hand-Tank Silver B&amp;W · 3 days</p>
            <p>ECN-2 Cinema · 4 days</p>
          </div>
          <div className="pn-footer-col">
            <span className="pn-mono-xs">Navigate</span>
            <a href="#top">Darkroom</a>
            <a href="#lab">Push/Pull Bench</a>
            <a href="#sheet">Contact Sheet</a>
            <a href="#order">Mail a Roll</a>
          </div>
        </div>
        <div className="pn-container pn-footer-wordmark-wrap" aria-hidden="true">
          <span className="pn-footer-wordmark">PANCHRO</span>
        </div>
        <div className="pn-container pn-footer-bottom">
          <span>PANCHRO is a fictional brand showcase template.</span>
          <span>Local demo slip · zero external form submissions.</span>
        </div>
      </footer>

      <SlipDrawer
        open={slipOpen}
        items={items}
        onClose={handleCloseSlip}
        onUpdateQty={handleUpdateQty}
      />
    </div>
  );
}
