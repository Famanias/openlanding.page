"use client";

import { useEffect, useRef, useState } from "react";
import { Picture } from "../assets";
import { ChevronDownIcon, CloseIcon, PlayIcon, TrophyIcon } from "../brand/Icons";
import { ARCHIVE_RECORDS, MEDIA_ITEMS, PAST_CHAMPIONS, type MediaItem } from "../data/content";
import { Reveal } from "../motion/Reveal";

export function MediaArchiveSection() {
  const [filter, setFilter] = useState<"all" | MediaItem["category"]>("all");
  const [activeMediaIndex, setActiveMediaIndex] = useState<number | null>(null);
  const [openArchiveId, setOpenArchiveId] = useState<string | null>(ARCHIVE_RECORDS[0]?.id ?? null);
  const lightboxRef = useRef<HTMLDialogElement | null>(null);

  const visibleItems =
    filter === "all" ? MEDIA_ITEMS : MEDIA_ITEMS.filter((item) => item.category === filter);

  const activeItem =
    activeMediaIndex !== null ? visibleItems[activeMediaIndex] ?? null : null;

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (activeItem && !dialog.open) {
      dialog.showModal();
    } else if (!activeItem && dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  useEffect(() => {
    if (activeMediaIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveMediaIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveMediaIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeMediaIndex, visibleItems.length]);

  return (
    <section id="media" className="mc-band-chalk py-16 lg:py-24 scroll-mt-16">
      <div className="mc-container space-y-12">
        <Reveal variant="rise">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mc-mono text-xs font-semibold uppercase text-[var(--mc-steel)]">
                05 · PAST TOURNAMENTS &amp; MEDIA GALLERY
              </span>
              <h2 className="mc-display mc-h2 mt-2 text-[var(--mc-arena)]">
                CHAMPIONS &amp; COURT REELS
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter media gallery">
              {(
                [
                  { id: "all", label: "All Media" },
                  { id: "highlights", label: "Highlights" },
                  { id: "champions", label: "Champions" },
                  { id: "courts", label: "Courts" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFilter(tab.id);
                    setActiveMediaIndex(null);
                  }}
                  className={`mc-btn ${
                    filter === tab.id ? "mc-btn-primary" : "mc-btn-secondary-light"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Champions Recognition Strip */}
        <div className="grid gap-4 md:grid-cols-3">
          {PAST_CHAMPIONS.map((champ) => (
            <div key={champ.division} className="mc-card-light rounded-xl p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="mc-mono text-xs font-semibold text-[var(--mc-steel)]">
                  {champ.division}
                </span>
                <TrophyIcon className="w-4 h-4 text-[var(--mc-orange)]" />
              </div>
              <div className="mc-display text-2xl text-[var(--mc-arena)]">{champ.team}</div>
              <div className="text-xs text-[var(--mc-steel)]">
                {champ.record} · MVP: {champ.mvp}
              </div>
            </div>
          ))}
        </div>

        {/* Media Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveMediaIndex(idx)}
              className="mc-card-light mc-card-lift mc-focus rounded-xl overflow-hidden text-left flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Picture
                  assetKey={item.assetKey}
                  alt={item.title}
                  label={item.durationOrShot}
                  sublabel={item.eventLabel}
                  className="h-full w-full object-cover"
                />
                {item.kind === "video" && (
                  <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--mc-orange)] text-[var(--mc-arena)]">
                    <PlayIcon className="w-4 h-4" />
                  </span>
                )}
              </div>
              <div className="p-4 space-y-1">
                <div className="mc-mono text-[11px] text-[var(--mc-steel)]">
                  {item.eventLabel} · {item.durationOrShot}
                </div>
                <div className="font-semibold text-sm text-[var(--mc-arena)]">{item.title}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Past Tournament Archives Accordion */}
        <div className="space-y-3">
          <h3 className="mc-display text-2xl text-[var(--mc-arena)]">TOURNAMENT ARCHIVES</h3>
          {ARCHIVE_RECORDS.map((rec) => {
            const isOpen = openArchiveId === rec.id;
            return (
              <div key={rec.id} className="mc-card-light rounded-xl overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenArchiveId(isOpen ? null : rec.id)}
                  className="mc-focus w-full min-h-[48px] px-5 py-4 flex items-center justify-between gap-4 text-left"
                >
                  <div>
                    <span className="mc-mono text-xs text-[var(--mc-steel)]">{rec.season}</span>
                    <div className="font-semibold text-[var(--mc-arena)]">{rec.title}</div>
                  </div>
                  <ChevronDownIcon
                    className={`w-5 h-5 text-[var(--mc-steel)] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div className="mc-accordion-panel" data-open={isOpen ? "true" : "false"}>
                  <div className="mc-accordion-inner px-5 pb-4 text-sm text-[var(--mc-steel)] space-y-1">
                    <p>{rec.summary}</p>
                    <p className="mc-mono text-xs text-[var(--mc-arena)]">
                      17U Gold: {rec.champion17u} · 14U Elite: {rec.champion14u} · MVP: {rec.mvp}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Native <dialog> Lightbox */}
      <dialog
        ref={lightboxRef}
        onCancel={(e) => {
          e.preventDefault();
          setActiveMediaIndex(null);
        }}
        className="mc-dialog"
        aria-labelledby="mc-lightbox-title"
      >
        {activeItem && (
          <div className="p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="mc-mono text-xs text-[var(--mc-orange)]">
                  {activeItem.eventLabel} · {activeItem.durationOrShot}
                </span>
                <h2 id="mc-lightbox-title" className="mc-display text-2xl text-[var(--mc-white)] mt-1">
                  {activeItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveMediaIndex(null)}
                aria-label="Close media lightbox"
                className="mc-btn mc-btn-secondary-dark px-2.5"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-[var(--mc-border-dark)]">
              <Picture
                assetKey={activeItem.assetKey}
                alt={activeItem.title}
                label={activeItem.kind === "video" ? "OFFLINE STORYBOARD REEL" : activeItem.durationOrShot}
                sublabel={activeItem.title}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="text-sm text-[var(--mc-muted-dark)]">{activeItem.caption}</p>

            <div className="flex justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveMediaIndex((prev) =>
                    prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
                  )
                }
                className="mc-btn mc-btn-secondary-dark"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveMediaIndex((prev) =>
                    prev === null ? null : (prev + 1) % visibleItems.length
                  )
                }
                className="mc-btn mc-btn-primary"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
