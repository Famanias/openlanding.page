'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Check } from 'lucide-react';
import {
  BENTO_TILES,
  FILTER_OPTIONS,
  INITIAL_SWATCHES,
  KILN_STAGES,
  SPEC_DOSSIERS,
  TOLERANCE_LEDGER,
  type CollectionFilter,
  type GlazeId,
  type GroutId,
  type SampleSwatch,
  type SearchEntry,
  type ShapeId,
  type ShippingRegion,
  type SpecDossier,
  type TileScopeLot,
  type TileSpecimen,
  type VariationLevel,
} from '../../data/caleraData';
import { filterTilesByCollection } from '../../lib/caleraCalc';
import { FaqSection } from './FaqSection';
import { FooterSection } from './FooterSection';
import { HeaderNav } from './HeaderNav';
import {
  ApertureFrame,
  KILN_EASE,
  KILN_SPRING,
  MaskLineReveal,
  ParallaxPlate,
  VIEWPORT_ONCE,
} from './KilnMotion';
import { MediaSlot } from './MediaSlot';
import { SampleBoxDrawer } from './SampleBoxDrawer';
import { SpecificationDrawer } from './SpecificationDrawer';
import { SpecifierBench } from './SpecifierBench';
import { SpotlightFinder } from './SpotlightFinder';
import { TradeSection } from './TradeSection';

function mapTileGlazeToBenchGlaze(glazeId: GlazeId): GlazeId {
  if (glazeId === 'kiln-mist' || glazeId === 'specialty-mural') {
    return 'warm-alabaster';
  }
  return glazeId;
}

interface CaleraStorefrontProps {
  mediaMap: Record<string, string>;
}

export function CaleraStorefront({ mediaMap }: CaleraStorefrontProps) {
  const [activeFilter, setActiveFilter] = useState<CollectionFilter>('all');
  const [swatches, setSwatches] = useState<SampleSwatch[]>(INITIAL_SWATCHES);
  const [scopeLots, setScopeLots] = useState<TileScopeLot[]>([]);
  const [groutReleaseQty, setGroutReleaseQty] = useState(0);
  const [shippingRegion, setShippingRegion] =
    useState<ShippingRegion>('continental-us');

  // Specifier Bench State
  const [specShapeId, setSpecShapeId] = useState<ShapeId>('field-3x6');
  const [specGlazeId, setSpecGlazeId] = useState<GlazeId>('monterey-celadon');
  const [specVariation, setSpecVariation] = useState<VariationLevel>(3);
  const [specGroutId, setSpecGroutId] = useState<GroutId>('warm-alabaster');
  const [wallWidthFt, setWallWidthFt] = useState('4');
  const [wallHeightFt, setWallHeightFt] = useState('4');

  // Overlays
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDossier, setActiveDossier] = useState<SpecDossier | null>(null);

  // Global Cmd+K / Ctrl+K shortcut (ignored when typing inside fields)
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        const target = event.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        if (
          tag === 'input' ||
          tag === 'textarea' ||
          tag === 'select' ||
          target?.isContentEditable
        ) {
          return;
        }
        event.preventDefault();
        setIsBagOpen(false);
        setIsMobileMenuOpen(false);
        setActiveDossier(null);
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const visibleTiles = useMemo(
    () => filterTilesByCollection(activeFilter, BENTO_TILES),
    [activeFilter]
  );

  const activeFilterMeta =
    FILTER_OPTIONS.find((item) => item.id === activeFilter) ?? FILTER_OPTIONS[0];

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const addSwatch = (swatch: SampleSwatch) => {
    setSwatches((prev) => {
      if (
        prev.some(
          (item) =>
            item.id === swatch.id ||
            (item.glazeId === swatch.glazeId && item.shapeLabel === swatch.shapeLabel)
        )
      ) {
        return prev;
      }
      return [...prev, swatch];
    });
  };

  const handleTileAction = (tile: TileSpecimen) => {
    if (tile.actionKind === 'trade') {
      scrollToSection('#trade');
      return;
    }
    setSpecShapeId(tile.shapeId);
    setSpecGlazeId(mapTileGlazeToBenchGlaze(tile.glazeId));
    setSpecVariation(tile.variationDefault);
    setSpecGroutId(tile.defaultGrout);
    scrollToSection('#specifier');
  };

  const handleSelectSearchEntry = (entry: SearchEntry) => {
    setIsSearchOpen(false);
    if (entry.loadSpec) {
      setSpecShapeId(entry.loadSpec.shapeId);
      setSpecGlazeId(entry.loadSpec.glazeId);
      setSpecVariation(entry.loadSpec.variation);
      setSpecGroutId(entry.loadSpec.groutId);
    }
    window.setTimeout(() => scrollToSection(entry.targetSection), 40);
  };

  const handleAddScope = (lot: TileScopeLot) => {
    setScopeLots((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === lot.id);
      if (existingIdx >= 0) {
        return prev;
      }
      return [...prev, lot];
    });
    setIsBagOpen(true);
  };

  const handleAddGroutRelease = () => {
    setGroutReleaseQty((prev) => prev + 1);
    setIsBagOpen(true);
  };

  const handleLoadDossierSamples = (dossier: SpecDossier) => {
    setSwatches((prev) => {
      const next = [...prev];
      dossier.swatches.forEach((swatch) => {
        const exists = next.some(
          (item) =>
            item.id === swatch.id ||
            (item.glazeId === swatch.glazeId && item.shapeLabel === swatch.shapeLabel)
        );
        if (!exists) next.push(swatch);
      });
      return next;
    });
    setActiveDossier(null);
    setIsBagOpen(true);
  };

  const rowADossiers = SPEC_DOSSIERS.filter((item) => item.rowGroup === 'a');
  const rowBDossiers = SPEC_DOSSIERS.filter((item) => item.rowGroup === 'b');

  return (
    <MotionConfig reducedMotion="user">
      <HeaderNav
        sampleCount={swatches.length}
        onOpenSearch={() => {
          setIsBagOpen(false);
          setIsMobileMenuOpen(false);
          setActiveDossier(null);
          setIsSearchOpen(true);
        }}
        onOpenBag={() => {
          setIsSearchOpen(false);
          setIsMobileMenuOpen(false);
          setActiveDossier(null);
          setIsBagOpen(true);
        }}
        isMobileMenuOpen={isMobileMenuOpen}
        onOpenMobileMenu={() => {
          setIsSearchOpen(false);
          setIsBagOpen(false);
          setActiveDossier(null);
          setIsMobileMenuOpen(true);
        }}
        onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
      />

      <main id="main">
        {/* Band 1: Compact Left-Biased Hero with Framed 16:9 Studio Banner */}
        <section
          id="top"
          className="surface-paper bento-fold scroll-band"
          aria-labelledby="hero-heading"
        >
          <div className="container-calera">
            <div className="bento-fold-grid">
              <div className="flex flex-col gap-3 min-w-0">
                <h1 id="hero-heading">
                  <MaskLineReveal
                    mount
                    lines={[
                      'Handmade California tile,',
                      'fired to live with light',
                    ]}
                    duration={0.78}
                    stagger={0.1}
                  />
                </h1>
                <motion.p
                  className="text-base"
                  initial={{ y: 14, opacity: 0.001 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.62, delay: 0.18, ease: KILN_EASE }}
                  style={{
                    color: 'var(--color-ink-secondary)',
                    maxWidth: '52ch',
                  }}
                >
                  Extruded in Aromas from recycled granite clay and fired to
                  Cone 5 at 2,185 °F.
                </motion.p>
              </div>

              <motion.div
                className="flex flex-col gap-4 min-w-0 lg:items-end"
                initial={{ y: 14, opacity: 0.001 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.62, delay: 0.24, ease: KILN_EASE }}
              >
                <div
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm lg:justify-end"
                  style={{ color: 'var(--color-ink-muted)' }}
                >
                  <span>Aromas, CA</span>
                  <span>Est. 1986</span>
                  <span>San Francisco, Los Angeles, Austin</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    className="btn btn-primary-light btn-lg"
                    onClick={() => setIsBagOpen(true)}
                  >
                    <span>Order free samples</span>
                  </button>
                  <a href="#specifier" className="btn btn-outline-light btn-lg">
                    <span>Calculate sq ft</span>
                  </a>
                </div>
              </motion.div>
            </div>

            <div className="hero-banner-frame">
              <ApertureFrame mount direction="bottom" delay={0.14} duration={0.92}>
                <ParallaxPlate range={22}>
                  <MediaSlot
                    plateId="hero-aromas-kiln-studio"
                    ariaLabel="Sunlit Aromas tile studio worktable showing stacked Monterey Celadon 3 by 6 field tiles, Aromas Terracotta glazed thin brick, Salinas Cobalt Ogee Drop tiles, and raw bisque granite clay slabs"
                    imagePrompt="Wide 16:9 editorial daylight photograph inside the Aromas, California ceramic tile studio showing Monterey Celadon 3x6 tile stacks, Aromas Terracotta glazed thin brick, Salinas Cobalt Ogee Drop tiles, and raw granite clay slabs beside a steel-framed factory window, no text."
                    mediaMap={mediaMap}
                    priority
                  />
                </ParallaxPlate>
              </ApertureFrame>
            </div>
          </div>
        </section>

        {/* Band 2: F1 Asymmetric 7-Tile Ceramic Specimen Bento Grid */}
        <section
          id="glazes"
          className="surface-paper-2 bento-section scroll-band"
          aria-labelledby="glazes-heading"
        >
          <div className="container-calera flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <h2 id="glazes-heading">
                <MaskLineReveal lines={['Glazes, shapes, and Quick Ship stock']} />
              </h2>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div
                  className="filter-bar"
                  role="group"
                  aria-label="Filter tile collections"
                >
                  {FILTER_OPTIONS.map((option) => {
                    const isActive = activeFilter === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        className="filter-btn"
                        aria-pressed={isActive}
                        onClick={() => setActiveFilter(option.id)}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="collection-glider"
                            className="filter-glider"
                            transition={KILN_SPRING}
                            aria-hidden="true"
                          />
                        )}
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
                <div
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm"
                  aria-live="polite"
                  data-testid="filter-summary"
                  style={{ color: 'var(--color-ink-muted)' }}
                >
                  <span className="tabular font-medium" style={{ color: 'var(--color-ink)' }}>
                    Showing {visibleTiles.length}{' '}
                    {visibleTiles.length === 1 ? 'tile' : 'tiles'}
                  </span>
                  <span className="tabular">{activeFilterMeta.rangeLabel}</span>
                </div>
              </div>
            </div>

            <motion.div
              layout
              className={`bento-grid ${
                activeFilter === 'all' ? 'is-all' : 'is-filtered'
              }`}
              data-testid="bento-grid"
            >
              <AnimatePresence mode="popLayout">
                {visibleTiles.map((tile, index) => {
                  const swatchId = `swatch-${tile.glazeId}-${tile.shapeId}`;
                  const inBox = swatches.some(
                    (item) =>
                      item.id === swatchId ||
                      (item.glazeId === tile.glazeId &&
                        item.shapeLabel === tile.shapeLabel)
                  );

                  return (
                    <motion.article
                      layout
                      key={tile.id}
                      initial={{ opacity: 0.001, scale: 0.96, y: 14 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18 } }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.56,
                        delay: Math.min(index * 0.05, 0.25),
                        ease: KILN_EASE,
                        layout: KILN_SPRING,
                      }}
                      className={`bento-card ${
                        activeFilter === 'all' ? tile.spanClass : ''
                      }`.trim()}
                      data-tile-id={tile.id}
                    >
                      <div className="bento-plate-wrap">
                        <ApertureFrame
                          direction="bottom"
                          delay={Math.min(index * 0.045, 0.24)}
                          duration={0.76}
                        >
                          <MediaSlot
                            plateId={tile.plateId}
                            ariaLabel={tile.ariaLabel}
                            imagePrompt={tile.imagePrompt}
                            mediaMap={mediaMap}
                          />
                        </ApertureFrame>
                      </div>
                      <div className="bento-card-body">
                        <div className="flex flex-col gap-0.5 min-w-0">
                          <h3 className="min-w-0">{tile.name}</h3>
                          <p
                            className="text-sm"
                            style={{ color: 'var(--color-ink-muted)' }}
                          >
                            {tile.shapeLabel}
                          </p>
                        </div>

                        <div
                          className="flex flex-wrap gap-x-3 gap-y-1 text-xs tabular"
                          style={{ color: 'var(--color-ink-secondary)' }}
                        >
                          {tile.notes.map((note) => (
                            <span key={note}>{note}</span>
                          ))}
                        </div>

                        <div className="bento-actions">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            className="btn btn-outline-light btn-sm"
                            onClick={() =>
                              addSwatch({
                                id: swatchId,
                                glazeId: tile.glazeId,
                                glazeName: tile.name,
                                shapeLabel: tile.shapeLabel,
                                colorLevelCode:
                                  tile.colorLevel === 1
                                    ? 'L1'
                                    : tile.colorLevel === 2
                                      ? 'L2'
                                      : tile.colorLevel === 3
                                        ? 'L3'
                                        : 'Custom',
                              })
                            }
                          >
                            {inBox && (
                              <motion.span
                                className="inline-flex"
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={KILN_SPRING}
                              >
                                <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                              </motion.span>
                            )}
                            <span>{inBox ? 'In box' : 'Add sample'}</span>
                          </motion.button>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            className="btn btn-text-light btn-sm"
                            onClick={() => handleTileAction(tile)}
                          >
                            <span>
                              {tile.actionKind === 'trade'
                                ? 'Inquire trade'
                                : 'Spec tile'}
                            </span>
                          </motion.button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Band 3: Interactive V1 to V4 Glaze Variation & Sq.-Ft. Specifier Bench */}
        <SpecifierBench
          mediaMap={mediaMap}
          shapeId={specShapeId}
          glazeId={specGlazeId}
          variation={specVariation}
          groutId={specGroutId}
          widthFt={wallWidthFt}
          heightFt={wallHeightFt}
          swatches={swatches}
          onChangeShape={setSpecShapeId}
          onChangeGlaze={setSpecGlazeId}
          onChangeVariation={setSpecVariation}
          onChangeGrout={setSpecGroutId}
          onChangeWidth={setWallWidthFt}
          onChangeHeight={setWallHeightFt}
          onAddScope={handleAddScope}
          onAddSample={addSwatch}
          onAddGroutRelease={handleAddGroutRelease}
        />

        {/* Band 4: F4 Four-Stage Aromas Kiln Process + F3 Tolerance Ledger */}
        <section
          id="kiln"
          className="surface-paper kiln-section scroll-band"
          aria-labelledby="kiln-heading"
        >
          <div className="container-calera flex flex-col gap-12">
            <h2 id="kiln-heading">
              <MaskLineReveal lines={['Extruded in Aromas, fired to Cone 5']} />
            </h2>

            <div className="kiln-steps-grid">
              {KILN_STAGES.map((stage, idx) => (
                <motion.article
                  key={stage.number}
                  className="kiln-stage-card flex flex-col gap-3 min-w-0"
                  initial={{ y: 18, opacity: 0.001 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.09,
                    ease: KILN_EASE,
                  }}
                >
                  <div
                    className="kiln-plate-wrap w-full overflow-hidden rounded"
                    style={{
                      aspectRatio: '4 / 3',
                      border: '1px solid var(--color-rule-light)',
                    }}
                  >
                    <ApertureFrame
                      direction="left"
                      delay={idx * 0.1}
                      duration={0.78}
                    >
                      <MediaSlot
                        plateId={stage.plateId}
                        ariaLabel={stage.ariaLabel}
                        imagePrompt={stage.imagePrompt}
                        mediaMap={mediaMap}
                      />
                    </ApertureFrame>
                  </div>
                  <span
                    className="text-sm font-medium tabular"
                    style={{ color: 'var(--color-ink-muted)' }}
                  >
                    {stage.number}
                  </span>
                  <h3>{stage.title}</h3>
                  <p
                    className="text-sm"
                    style={{ color: 'var(--color-ink-secondary)' }}
                  >
                    {stage.detail}
                  </p>
                </motion.article>
              ))}
            </div>

            {/* F3 Tabular Ceramic Tolerance & Pricing Ledger */}
            <div className="flex flex-col gap-4">
              <h3>Ceramic tolerances and pricing ledger</h3>

              <table className="ledger-desktop">
                <thead>
                  <tr>
                    <th scope="col">Parameter</th>
                    <th scope="col">Specification</th>
                    <th scope="col">Unit or tier</th>
                    <th scope="col">Installation note</th>
                  </tr>
                </thead>
                <tbody>
                  {TOLERANCE_LEDGER.map((row) => (
                    <tr key={row.parameter}>
                      <td
                        className="font-medium"
                        style={{ color: 'var(--color-ink)' }}
                      >
                        {row.parameter}
                      </td>
                      <td
                        className={
                          row.specificationIsMono
                            ? 'font-mono-tech text-sm'
                            : 'font-medium tabular'
                        }
                        style={{ color: 'var(--color-ink)' }}
                      >
                        {row.specification}
                      </td>
                      <td className="tabular">{row.unitOrTier}</td>
                      <td>{row.installationNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="ledger-mobile">
                {TOLERANCE_LEDGER.map((row) => (
                  <dl
                    key={row.parameter}
                    className="m-0 py-3 flex flex-col gap-1"
                    style={{ borderBottom: '1px solid var(--color-rule-light)' }}
                  >
                    <dt
                      className="text-xs font-medium"
                      style={{ color: 'var(--color-ink-muted)' }}
                    >
                      {row.parameter}
                    </dt>
                    <dd
                      className={`m-0 text-sm font-medium ${
                        row.specificationIsMono ? 'font-mono-tech' : 'tabular'
                      }`}
                      style={{ color: 'var(--color-ink)' }}
                    >
                      {row.specification}
                    </dd>
                    <dd
                      className="m-0 text-sm tabular"
                      style={{ color: 'var(--color-ink-secondary)' }}
                    >
                      {row.unitOrTier}
                    </dd>
                    <dd
                      className="m-0 text-xs"
                      style={{ color: 'var(--color-ink-muted)' }}
                    >
                      {row.installationNote}
                    </dd>
                  </dl>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Band 5: Representative Architectural Specification Lookbook */}
        <section
          id="installations"
          className="surface-paper-2 lookbook-section scroll-band"
          aria-labelledby="installations-heading"
        >
          <div className="container-calera flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 id="installations-heading">
                <MaskLineReveal lines={['Representative studio specifications']} />
              </h2>
              <p
                className="prose-limit"
                style={{ color: 'var(--color-ink-secondary)' }}
              >
                Reference wall schedules across residential and hospitality rooms.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="lookbook-row-a">
                {rowADossiers.map((dossier, idx) => (
                  <div
                    key={dossier.id}
                    role="button"
                    tabIndex={0}
                    className="lookbook-card"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveDossier(dossier)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setActiveDossier(dossier);
                      }
                    }}
                  >
                    <div
                      className="lookbook-plate-wrap w-full overflow-hidden"
                      style={{
                        aspectRatio: dossier.id === 'pacific-heights-kitchen' ? '16 / 10' : '6 / 5',
                        borderBottom: '1px solid var(--color-rule-light)',
                      }}
                    >
                      <ApertureFrame
                        direction="bottom"
                        delay={idx * 0.1}
                        duration={0.86}
                      >
                        <ParallaxPlate range={14}>
                          <MediaSlot
                            plateId={dossier.plateId}
                            ariaLabel={dossier.ariaLabel}
                            imagePrompt={dossier.imagePrompt}
                            mediaMap={mediaMap}
                          />
                        </ParallaxPlate>
                      </ApertureFrame>
                    </div>
                    <div className="p-4 flex flex-col gap-2">
                      <h3>{dossier.title}</h3>
                      <div
                        className="flex flex-wrap gap-x-4 gap-y-1 text-xs"
                        style={{ color: 'var(--color-ink-muted)' }}
                      >
                        {dossier.summaryTags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lookbook-row-b">
                {rowBDossiers.map((dossier, idx) => (
                  <div
                    key={dossier.id}
                    role="button"
                    tabIndex={0}
                    className="lookbook-card"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveDossier(dossier)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setActiveDossier(dossier);
                      }
                    }}
                  >
                    <div
                      className="lookbook-plate-wrap w-full overflow-hidden"
                      style={{
                        aspectRatio: dossier.id === 'sf-tasting-bar' ? '16 / 10' : '6 / 5',
                        borderBottom: '1px solid var(--color-rule-light)',
                      }}
                    >
                      <ApertureFrame
                        direction="bottom"
                        delay={idx * 0.1}
                        duration={0.86}
                      >
                        <ParallaxPlate range={14}>
                          <MediaSlot
                            plateId={dossier.plateId}
                            ariaLabel={dossier.ariaLabel}
                            imagePrompt={dossier.imagePrompt}
                            mediaMap={mediaMap}
                          />
                        </ParallaxPlate>
                      </ApertureFrame>
                    </div>
                    <div className="p-4 flex flex-col gap-2">
                      <h3>{dossier.title}</h3>
                      <div
                        className="flex flex-wrap gap-x-4 gap-y-1 text-xs"
                        style={{ color: 'var(--color-ink-muted)' }}
                      >
                        {dossier.summaryTags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Band 6: 5/7 Aromas Open-Air Factory & Free Architectural Trade Program */}
        <TradeSection mediaMap={mediaMap} />

        {/* Band 7: Kiln & Installation FAQ Accordion */}
        <FaqSection />
      </main>

      {/* Band 8: Ft3 3-Column Footer */}
      <FooterSection
        onSelectCollection={(filter) => setActiveFilter(filter)}
        onOpenBag={() => setIsBagOpen(true)}
      />

      {/* Accessible Overlays */}
      <SpotlightFinder
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectEntry={handleSelectSearchEntry}
      />

      <SpecificationDrawer
        dossier={activeDossier}
        mediaMap={mediaMap}
        onClose={() => setActiveDossier(null)}
        onLoadSamples={handleLoadDossierSamples}
      />

      <SampleBoxDrawer
        isOpen={isBagOpen}
        swatches={swatches}
        scopeLots={scopeLots}
        groutReleaseQty={groutReleaseQty}
        shippingRegion={shippingRegion}
        onClose={() => setIsBagOpen(false)}
        onRemoveSwatch={(id) =>
          setSwatches((prev) => prev.filter((item) => item.id !== id))
        }
        onRemoveScopeLot={(id) =>
          setScopeLots((prev) => prev.filter((item) => item.id !== id))
        }
        onChangeGroutReleaseQty={setGroutReleaseQty}
        onChangeShippingRegion={setShippingRegion}
      />
    </MotionConfig>
  );
}
