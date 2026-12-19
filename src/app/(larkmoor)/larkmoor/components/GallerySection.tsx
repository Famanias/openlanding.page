'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, X } from 'lucide-react';
import { GALLERY_PLATES } from '../lib/larkmoor-data';
import { useMediaQuery } from '../hooks/use-media-query';
import { AssetFrame } from './AssetFrame';
import { ContourRule, Reveal } from './Reveal';

interface GallerySectionProps {
  images: Record<string, string>;
  socialReelVideoSrc?: string;
}

export function GallerySection({ images, socialReelVideoSrc }: GallerySectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showReel, setShowReel] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', false);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastTriggerIdxRef = useRef<number | null>(null);

  const openLightbox = (index: number) => {
    lastTriggerIdxRef.current = index;
    setShowReel(false);
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setShowReel(false);
    const idx = lastTriggerIdxRef.current;
    if (idx !== null) {
      window.setTimeout(() => {
        triggerRefs.current[idx]?.focus();
      }, 20);
    }
  }, []);

  const stepLightbox = useCallback((delta: number) => {
    setShowReel(false);
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + GALLERY_PLATES.length) % GALLERY_PLATES.length;
    });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, closeLightbox, stepLightbox]);

  const leftPlates = GALLERY_PLATES.filter((p) => p.column === 'left');
  const rightPlates = GALLERY_PLATES.filter((p) => p.column === 'right');
  const activePlate = lightboxIndex !== null ? GALLERY_PLATES[lightboxIndex] : null;
  const canShowReel = Boolean(socialReelVideoSrc && !reducedMotion);

  const renderPlate = (plate: (typeof GALLERY_PLATES)[number], delayMs: number) => {
    const globalIndex = GALLERY_PLATES.findIndex((p) => p.id === plate.id);
    return (
      <Reveal key={plate.id} delayMs={delayMs}>
        <figure
          data-reticle="view"
          className="larkmoor-card group relative flex flex-col"
        >
          <div
            aria-hidden="true"
            className="card-top-rule mb-3 h-[1.5px] w-full bg-[#C99A3B]"
          />
          <button
            ref={(el) => {
              triggerRefs.current[globalIndex] = el;
            }}
            type="button"
            onClick={() => openLightbox(globalIndex)}
            aria-label={`Open ${plate.caption} (${plate.indexLabel}) in gallery lightbox`}
            className="block w-full overflow-hidden border border-[#244839] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C99A3B]"
          >
            <AssetFrame
              filename={plate.asset}
              src={images[plate.asset]}
              alt={plate.alt}
              aspect={plate.aspectRatio}
              tone="dark"
              plateLabel={`PLATE ${plate.indexLabel}`}
              sizes="(max-width: 768px) 100vw, 48vw"
              imgClassName="card-media-zoom"
            />
          </button>
          <figcaption className="mt-3.5 flex items-baseline justify-between gap-4">
            <span className="font-display text-[22px] text-[#F4F1E8]">
              {plate.caption}
            </span>
            <span className="font-mono-telemetry text-[11px] text-[#A9BDB2]">
              {plate.indexLabel}
            </span>
          </figcaption>
        </figure>
      </Reveal>
    );
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#0E241C] text-[#F4F1E8] py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 lg:pr-24">
        <ContourRule tone="dark" className="mb-10 sm:mb-12" />

        <Reveal className="mb-14 sm:mb-20 max-w-xl">
          <p className="font-mono-telemetry mb-3 text-[11px] sm:text-[12px] text-[#C99A3B]">
            LIGHT &amp; TURF
          </p>
          <h2 id="gallery-heading" className="larkmoor-h2 text-[#F4F1E8]">
            Dawn mist to last light.
          </h2>
        </Reveal>

        {/* 4-Plate Staggered Editorial Grid with Opposing Vertical Parallax */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14 items-start">
          <div
            data-parallax="gallery-left"
            className="flex flex-col gap-10 lg:gap-16 will-change-transform"
          >
            {leftPlates.map((plate, i) => renderPlate(plate, i * 110))}
          </div>

          <div
            data-parallax="gallery-right"
            className="flex flex-col gap-10 lg:mt-20 lg:gap-16 will-change-transform"
          >
            {rightPlates.map((plate, i) => renderPlate(plate, 70 + i * 110))}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePlate && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery plate ${activePlate.indexLabel}: ${activePlate.caption}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081510]/94 p-4 sm:p-8 backdrop-blur-md"
        >
          <div className="relative flex w-full max-w-4xl flex-col gap-5">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-baseline gap-4">
                <span className="font-mono-telemetry text-[12px] text-[#C99A3B]">
                  {activePlate.indexLabel}
                </span>
                <span className="font-display text-[26px] text-[#F4F1E8]">
                  {activePlate.caption}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {canShowReel && (
                  <button
                    type="button"
                    onClick={() => setShowReel((prev) => !prev)}
                    className="larkmoor-tactile inline-flex items-center gap-2 border border-[#244839] bg-[#163529] px-3 py-2 font-mono-telemetry text-[11px] text-[#F4F1E8] hover:border-[#C99A3B] cursor-pointer"
                  >
                    <Film className="h-3.5 w-3.5 text-[#C99A3B]" aria-hidden="true" />
                    <span>{showReel ? 'Still Plate' : 'Vertical Reel'}</span>
                  </button>
                )}

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery lightbox"
                  className="larkmoor-tactile flex h-11 w-11 items-center justify-center border border-[#244839] bg-[#163529] text-[#F4F1E8] hover:border-[#C99A3B] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Active Plate Frame */}
            <div className="relative mx-auto w-full max-h-[72vh] overflow-hidden border border-[#244839] bg-[#0E241C]">
              {showReel && socialReelVideoSrc ? (
                <video
                  src={socialReelVideoSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="mx-auto max-h-[70vh] w-auto object-contain"
                />
              ) : (
                <div
                  key={activePlate.id}
                  className={`animate-hole-crossfade mx-auto ${
                    activePlate.aspectRatio === '4/5' ? 'max-w-[520px]' : 'w-full'
                  }`}
                >
                  <AssetFrame
                    filename={activePlate.asset}
                    src={images[activePlate.asset]}
                    alt={activePlate.alt}
                    aspect={activePlate.aspectRatio}
                    tone="dark"
                    plateLabel={`PLATE ${activePlate.indexLabel}`}
                    sizes="(max-width: 1024px) 95vw, 900px"
                  />
                </div>
              )}
            </div>

            {/* Bottom Prev / Next Controls */}
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous gallery plate"
                className="larkmoor-tactile inline-flex items-center gap-2 border border-[#244839] bg-[#163529] px-4 py-2.5 font-mono-telemetry text-[11px] text-[#F4F1E8] hover:border-[#C99A3B] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4 text-[#C99A3B]" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <p className="hidden sm:block font-mono-telemetry text-[11px] text-[#A9BDB2]">
                ARROW KEYS TO NAVIGATE · ESC TO CLOSE
              </p>

              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label="Next gallery plate"
                className="larkmoor-tactile inline-flex items-center gap-2 border border-[#244839] bg-[#163529] px-4 py-2.5 font-mono-telemetry text-[11px] text-[#F4F1E8] hover:border-[#C99A3B] cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4 text-[#C99A3B]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
