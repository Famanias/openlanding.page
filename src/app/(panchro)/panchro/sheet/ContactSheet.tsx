"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Picture } from "../assets";
import { useModalFocus } from "../motion/useModalFocus";
import { SHEET_PLATES, type SheetPlate } from "./plates";

type ContactSheetProps = {
  selectedIds: string[];
  onTogglePrint: (plate: SheetPlate) => void;
};

export function ContactSheet({ selectedIds, onTogglePrint }: ContactSheetProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lastActiveIndexRef = useRef<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const activePlate = activeIndex !== null ? SHEET_PLATES[activeIndex] : null;
  useEffect(() => {
    if (activeIndex !== null) {
      lastActiveIndexRef.current = activeIndex;
    }
  }, [activeIndex]);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  useModalFocus({
    open: activeIndex !== null,
    backdropRef,
    dialogRef,
    onClose: closeLightbox,
    onKeyDown: (e) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((i) => (i === null ? 0 : (i + 1) % SHEET_PLATES.length));
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((i) => (i === null ? 0 : (i - 1 + SHEET_PLATES.length) % SHEET_PLATES.length));
      }
    },
    getReturnFocusTarget: () =>
      lastActiveIndexRef.current !== null ? triggerRefs.current[lastActiveIndexRef.current] : null,
  });

  return (
    <section id="sheet" className="pn-section pn-sheet" aria-labelledby="sheet-heading">
      <div className="pn-container">
        <div className="pn-section-head pn-reveal">
          <div>
            <p className="pn-kicker">02 · Contact Sheet</p>
            <h2 id="sheet-heading" className="pn-section-title">
              Circle a frame. Print it on rag.
            </h2>
          </div>
          <div className="pn-sheet-head-right">
            <div className="pn-sheet-props" aria-hidden="true">
              <Picture
                asset="cutout-strip"
                widths={[320, 640]}
                sizes="120px"
                alt=""
                ratio={4 / 3}
                imgClassName="pn-prop-img"
              />
              <Picture
                asset="cutout-tongs"
                widths={[320, 640]}
                sizes="104px"
                alt=""
                ratio={4 / 3}
                imgClassName="pn-prop-img"
              />
            </div>
            <p className="pn-sheet-meta">
              <span>5000K Proof · Roll No. 048</span>
              <strong>{selectedIds.length} marked for print</strong>
            </p>
          </div>
        </div>

        <div className="pn-sheet-board">
          <div className="pn-sheet-holes" aria-hidden="true" />
          <div className="pn-sheet-grid">
            {SHEET_PLATES.map((plate, idx) => {
              const marked = selectedIds.includes(plate.id);
              return (
                <article
                  key={plate.id}
                  className="pn-plate-cell pn-reveal"
                  data-marked={marked ? "true" : "false"}
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[idx] = el;
                    }}
                    type="button"
                    className="pn-plate-trigger"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Inspect frame ${plate.frame}: ${plate.title}`}
                  >
                    <Picture
                      asset={plate.asset}
                      widths={[800, 1600]}
                      sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      alt={plate.alt}
                      ratio={1.5}
                      imgClassName="pn-plate-img"
                    />
                  </button>

                  <div className="pn-plate-bar">
                    <button
                      type="button"
                      className="pn-grease-btn"
                      aria-pressed={marked}
                      onClick={() => onTogglePrint(plate)}
                      aria-label={
                        marked
                          ? `Remove 8x10 print of ${plate.title}`
                          : `Mark ${plate.title} for 8x10 print ($${plate.printUsd})`
                      }
                    >
                      <span className="pn-grease-num">
                        {plate.frame}
                        <svg
                          viewBox="0 0 64 34"
                          className="pn-grease-oval"
                          data-drawn={marked ? "true" : "false"}
                          aria-hidden="true"
                        >
                          <path d="M9 19C6 8 24 3 41 4C55 5 61 13 57 22C53 31 32 32 18 29C7 27 4 21 11 14" />
                        </svg>
                      </span>
                      <span className="pn-plate-title">{plate.title}</span>
                      <span className="pn-plate-price">{marked ? "MARKED" : `+$${plate.printUsd}`}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="pn-sheet-holes" aria-hidden="true" />
        </div>
      </div>

      {activePlate && (
        <div
          ref={backdropRef}
          className="pn-lightbox-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div
            ref={dialogRef}
            className="pn-lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pn-lightbox-title"
            tabIndex={-1}
          >
            <div className="pn-lightbox-top">
              <span className="pn-mono-xs">
                FRAME {activePlate.frame} · {activePlate.stock} · {activePlate.lens} · {activePlate.exposure}
              </span>
              <button
                type="button"
                className="pn-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close lightbox"
              >
                Close ×
              </button>
            </div>

            <div className="pn-lightbox-media">
              <Picture
                asset={activePlate.asset}
                widths={[800, 1600]}
                sizes="(max-width: 900px) 96vw, 1040px"
                alt={activePlate.alt}
                ratio={1.5}
                imgClassName="pn-lightbox-img"
                priority
              />
            </div>

            <div className="pn-lightbox-bottom">
              <h3 id="pn-lightbox-title" className="pn-lightbox-title">
                {activePlate.title}
              </h3>

              <div className="pn-lightbox-actions">
                <button
                  type="button"
                  className="pn-btn pn-btn-ghost-dark"
                  onClick={() =>
                    setActiveIndex((i) =>
                      i === null ? 0 : (i - 1 + SHEET_PLATES.length) % SHEET_PLATES.length,
                    )
                  }
                  aria-label="Previous frame"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className="pn-btn pn-btn-ghost-dark"
                  onClick={() =>
                    setActiveIndex((i) => (i === null ? 0 : (i + 1) % SHEET_PLATES.length))
                  }
                  aria-label="Next frame"
                >
                  Next →
                </button>
                <button
                  type="button"
                  className="pn-btn pn-btn-primary"
                  onClick={() => onTogglePrint(activePlate)}
                >
                  <span>
                    {selectedIds.includes(activePlate.id)
                      ? "Remove from slip"
                      : `Add 8×10 print · $${activePlate.printUsd}`}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
