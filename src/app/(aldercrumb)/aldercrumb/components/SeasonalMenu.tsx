'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import SafeImage from './SafeImage';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  ParallaxImageFrame,
  TACTILE_SPRING,
} from './MotionPrimitives';
import {
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from '../lib/bakery-data';
import {
  filterMenuItems,
  type MenuFilterCategory,
  type MenuFilterDietary,
} from '../lib/bakery';

interface SeasonalMenuProps {
  onSelectForCatering: (item: MenuItem) => void;
}

const CATEGORY_TABS: Array<{ id: MenuFilterCategory; label: string }> = [
  { id: 'all', label: 'All items' },
  { id: 'pastries', label: 'Pastries' },
  { id: 'sourdough', label: 'Sourdough loaves' },
  { id: 'espresso', label: 'Espresso drinks' },
];

const DIETARY_TABS: Array<{ id: MenuFilterDietary; label: string }> = [
  { id: 'all', label: 'Any dietary' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'nut-free', label: 'Nut-free' },
];

const CATEGORY_LABELS: Record<MenuCategory, string> = {
  pastries: 'Pastry',
  sourdough: 'Sourdough',
  espresso: 'Espresso',
};

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export default function SeasonalMenu({ onSelectForCatering }: SeasonalMenuProps) {
  const [category, setCategory] = useState<MenuFilterCategory>('all');
  const [dietary, setDietary] = useState<MenuFilterDietary>('all');
  const [query, setQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const drawerOverlayRef = useRef<HTMLDivElement | null>(null);
  const drawerPanelRef = useRef<HTMLDivElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);
  const skipReturnFocusRef = useRef(false);

  const isDrawerOpen = selectedItem !== null;

  const filteredItems = useMemo(
    () => filterMenuItems(MENU_ITEMS, category, dietary, query),
    [category, dietary, query]
  );

  const featuredVisuals = useMemo(
    () => filteredItems.filter((item) => item.featured && item.image),
    [filteredItems]
  );

  // Derive active preview item cleanly so it never points to a filtered-out item
  const previewItem = useMemo(() => {
    if (filteredItems.length === 0) return null;
    return (
      filteredItems.find((item) => item.id === hoveredItemId) ??
      filteredItems[0]
    );
  }, [filteredItems, hoveredItemId]);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const prevFocus = document.activeElement as HTMLElement | null;
    skipReturnFocusRef.current = false;
    const overlay = drawerOverlayRef.current;
    const panel = drawerPanelRef.current;

    const restores: Array<() => void> = [];
    if (overlay) {
      let cur: HTMLElement | null = overlay;
      while (cur && cur !== document.body) {
        const parent: HTMLElement | null = cur.parentElement;
        if (!parent) break;
        for (const sibling of Array.from(parent.children)) {
          if (sibling === cur || !(sibling instanceof HTMLElement)) continue;
          const el = sibling as HTMLElement & { inert: boolean };
          const prevInert = el.inert;
          const prevAriaHidden = el.getAttribute('aria-hidden');
          el.inert = true;
          el.setAttribute('aria-hidden', 'true');
          restores.push(() => {
            el.inert = prevInert;
            if (prevAriaHidden === null) el.removeAttribute('aria-hidden');
            else el.setAttribute('aria-hidden', prevAriaHidden);
          });
        }
        cur = parent;
      }
    }

    const focusTimer = window.setTimeout(() => {
      (drawerCloseRef.current ?? drawerPanelRef.current)?.focus();
    }, 20);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSelectedItem(null);
        return;
      }
      if (event.key === 'Tab' && panel) {
        const focusables = Array.from(
          panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => !el.hasAttribute('disabled') && el.tabIndex !== -1);
        if (focusables.length === 0) {
          event.preventDefault();
          panel.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (event.shiftKey) {
          if (!active || active === first || !panel.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !panel.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      for (const restore of restores) restore();
      if (!skipReturnFocusRef.current) {
        prevFocus?.focus?.();
      }
    };
  }, [isDrawerOpen]);

  const resetFilters = () => {
    setCategory('all');
    setDietary('all');
    setQuery('');
  };

  return (
    <section id="menu" className="scroll-mt-20 bg-canvas py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Heading */}
        <EditorialReveal className="flex flex-col justify-between gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sage">Winter seasonal menu</p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-tight text-ink [text-wrap:balance]">
              Pastries, hearth loaves, and seasonal espresso.
            </h2>
          </div>
          <p className="text-sm tabular-nums text-muted" data-testid="menu-count">
            Showing {filteredItems.length} of {MENU_ITEMS.length} items
          </p>
        </EditorialReveal>

        {/* Filter Controls with Sliding Active Indicator */}
        <EditorialReveal
          delay={0.05}
          className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-linen p-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`relative min-h-[40px] whitespace-nowrap shrink-0 rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-sage ${
                    active ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="menu-category-pill"
                      transition={TACTILE_SPRING}
                      className="absolute inset-0 rounded-md bg-canvas shadow-xs"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <label htmlFor="menu-search" className="sr-only">
                Search menu items
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search loaves or drinks..."
                className="min-h-[42px] w-full rounded-md border border-rule bg-canvas py-2 pr-3 pl-9 text-sm text-ink placeholder:text-muted/80 transition-colors focus:border-sage focus:outline-none sm:w-56"
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="dietary-filter" className="sr-only">
                Filter by dietary preference
              </label>
              <select
                id="dietary-filter"
                value={dietary}
                onChange={(e) => setDietary(e.target.value as MenuFilterDietary)}
                className="min-h-[42px] rounded-md border border-rule bg-canvas px-3 py-2 text-sm font-medium text-ink transition-colors focus:border-sage focus:outline-none"
              >
                {DIETARY_TABS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </EditorialReveal>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 rounded-lg border border-rule bg-linen/50 px-6 py-14 text-center"
          >
            <h3 className="font-display text-xl font-medium text-ink">
              No menu items match those filters
            </h3>
            <p className="mt-2 text-sm text-muted">
              Clear your search or choose another dietary option.
            </p>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-md bg-sage px-5 py-2.5 text-sm font-medium text-canvas hover:bg-sage-hover"
            >
              Reset filters
            </motion.button>
          </motion.div>
        ) : (
          <>
            {/* Featured Photography Grid with Scroll Parallax & Zoom Settle */}
            {featuredVisuals.length > 0 && (
              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-6">
                <AnimatePresence mode="popLayout">
                  {featuredVisuals.map((item, idx) => {
                    const total = featuredVisuals.length;
                    let colSpan = 'md:col-span-2';
                    let aspectClass = 'aspect-[4/3]';
                    if (total === 1) {
                      colSpan = 'md:col-span-4 md:col-start-2';
                      aspectClass = 'aspect-[16/10]';
                    } else if (total === 2 || total === 4) {
                      colSpan = 'md:col-span-3';
                      aspectClass = 'aspect-[16/10]';
                    } else if (total === 5 && idx >= 3) {
                      colSpan = 'md:col-span-3';
                      aspectClass = 'aspect-[16/10]';
                    }

                    return (
                      <motion.article
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{
                          duration: 0.45,
                          delay: Math.min(idx * 0.05, 0.2),
                          ease: EDITORIAL_EASE,
                        }}
                        className={`group flex h-full flex-col ${colSpan}`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage"
                        >
                          <div className={`w-full overflow-hidden rounded-lg bg-linen ${aspectClass}`}>
                            {item.image && (
                              <ParallaxImageFrame
                                src={item.image}
                                alt={item.imageAlt ?? item.name}
                                sizes="(max-width: 768px) 100vw, 50vw"
                                driftPx={18}
                                className="h-full w-full"
                                imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                                fallbackLabel={item.name}
                              />
                            )}
                          </div>

                          <div className="mt-4 flex flex-1 flex-col">
                            <p className="text-xs font-medium text-muted">
                              {CATEGORY_LABELS[item.category]}
                              <span className="mx-1.5 opacity-60" aria-hidden="true">
                                ·
                              </span>
                              {item.seasonNote}
                            </p>
                            <div className="mt-1.5 flex items-baseline justify-between gap-4">
                              <h3 className="font-display text-lg font-medium leading-snug text-ink transition-colors duration-150 group-hover:text-sage">
                                {item.name}
                              </h3>
                              <span className="shrink-0 text-sm font-semibold tabular-nums text-ink">
                                ${item.price.toFixed(2)}
                              </span>
                            </div>
                            <p className="mt-1.5 text-sm leading-snug text-muted">
                              {item.description}
                            </p>
                            <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-sage">
                              Details &amp; pairing
                              <ArrowUpRight
                                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </button>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}

            {/* Redesigned Full Counter List — Interactive Sticky Photo Preview */}
            <div className="mt-16 border-t border-rule pt-12">
              <EditorialReveal className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <h3 className="font-display text-2xl font-medium tracking-tight text-ink">
                  Full Counter List
                </h3>
                <p className="text-xs text-muted">
                  Hover to preview · Click for ingredients &amp; pairings
                </p>
              </EditorialReveal>

              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left Column: Crisp Single-Column Interactive Ledger */}
                <div
                  className="divide-y divide-rule border-y border-rule lg:col-span-7"
                  data-testid="menu-ledger"
                  onMouseLeave={() => setHoveredItemId(null)}
                >
                  <AnimatePresence initial={false}>
                    {filteredItems.map((item) => {
                      const isActive = previewItem?.id === item.id;
                      return (
                        <motion.button
                          key={item.id}
                          layout="position"
                          type="button"
                          onMouseEnter={() => setHoveredItemId(item.id)}
                          onFocus={() => setHoveredItemId(item.id)}
                          onClick={() => setSelectedItem(item)}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                          className="group relative flex w-full items-center justify-between gap-4 px-3 py-4 text-left focus-visible:outline-2 focus-visible:outline-sage sm:px-4 sm:py-5"
                        >
                          {/* Sliding hover/active background highlight */}
                          {isActive && (
                            <motion.span
                              layoutId="counter-active-row"
                              transition={TACTILE_SPRING}
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 rounded-md bg-linen/80"
                            />
                          )}

                          <div className="relative z-10 min-w-0 pr-2">
                            <div className="flex flex-wrap items-baseline gap-x-2">
                              <span
                                className={`font-display text-lg font-medium transition-colors duration-150 ${
                                  isActive ? 'text-sage' : 'text-ink'
                                }`}
                              >
                                {item.name}
                              </span>
                              {item.weekendOnly && (
                                <span className="text-xs font-medium text-sage">
                                  Weekends
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-muted">
                              <span>{CATEGORY_LABELS[item.category]}</span>
                              <span className="mx-1.5 opacity-60" aria-hidden="true">
                                ·
                              </span>
                              <span>{item.bakeWindow}</span>
                              {item.dietary.includes('vegan') && (
                                <>
                                  <span className="mx-1.5 opacity-60" aria-hidden="true">
                                    ·
                                  </span>
                                  <span>Vegan</span>
                                </>
                              )}
                            </p>
                          </div>

                          <div className="relative z-10 flex shrink-0 items-center gap-3">
                            <span className="text-sm font-semibold tabular-nums text-ink">
                              ${item.price.toFixed(2)}
                            </span>
                            <ArrowRight
                              className={`h-4 w-4 transition-all duration-200 ${
                                isActive
                                  ? 'translate-x-0.5 text-sage opacity-100'
                                  : '-translate-x-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                        </motion.button>
                      );
                    })}
                  </AnimatePresence>
                </div>

                {/* Right Column: Sticky Swapping Photo Preview */}
                {previewItem && (
                  <aside
                    aria-label="Selected menu item preview"
                    className="hidden lg:col-span-5 lg:block"
                  >
                    <div
                      className="sticky top-24 overflow-hidden rounded-lg border border-rule bg-linen"
                      data-testid="counter-preview-card"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-linen-deep">
                        <AnimatePresence initial={false}>
                          <motion.div
                            key={`${previewItem.id}-${previewItem.previewImage}`}
                            initial={{ opacity: 0, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                            className="absolute inset-0 will-change-transform"
                          >
                            <SafeImage
                              src={previewItem.previewImage}
                              alt={previewItem.previewAlt}
                              fill
                              sizes="440px"
                              className="object-cover"
                              fallbackLabel={previewItem.name}
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      <div className="p-6">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={previewItem.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                          >
                            <div className="flex items-baseline justify-between gap-4">
                              <p className="text-xs font-medium text-sage">
                                {CATEGORY_LABELS[previewItem.category]}
                                <span className="mx-1.5 opacity-60" aria-hidden="true">
                                  ·
                                </span>
                                {previewItem.seasonNote}
                              </p>
                              <span className="text-sm font-semibold tabular-nums text-ink">
                                ${previewItem.price.toFixed(2)}
                              </span>
                            </div>

                            <h4 className="mt-2 font-display text-2xl font-medium leading-tight text-ink">
                              {previewItem.name}
                            </h4>
                            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                              {previewItem.description}
                            </p>

                            <dl className="mt-4 space-y-1.5 border-t border-rule pt-4 text-xs">
                              <div className="flex justify-between gap-4">
                                <dt className="text-muted">Baked</dt>
                                <dd className="font-medium text-ink">
                                  {previewItem.bakeWindow}
                                </dd>
                              </div>
                              <div className="flex justify-between gap-4">
                                <dt className="text-muted">Pair with</dt>
                                <dd className="font-medium text-ink text-right">
                                  {previewItem.pairing}
                                </dd>
                              </div>
                            </dl>

                            <motion.button
                              type="button"
                              whileHover={{ y: -1 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setSelectedItem(previewItem)}
                              className="group mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-sage px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-sage-hover focus-visible:outline-2 focus-visible:outline-sage"
                            >
                              Ingredients &amp; catering
                              <ArrowUpRight
                                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </motion.button>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </aside>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Item Detail Drawer */}
      <AnimatePresence>
        {selectedItem && (
          <div
            ref={drawerOverlayRef}
            className="fixed inset-0 z-50 flex items-center justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-item-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-[#1A1410]/55 backdrop-blur-xs"
            />

            <motion.div
              ref={drawerPanelRef}
              tabIndex={-1}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
              className="relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto bg-canvas p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
                <div>
                  <p className="text-xs font-medium text-sage">
                    {CATEGORY_LABELS[selectedItem.category]}
                    <span className="mx-1.5 opacity-60" aria-hidden="true">
                      ·
                    </span>
                    {selectedItem.seasonNote}
                  </p>
                  <h3
                    id="drawer-item-title"
                    className="mt-1 font-display text-2xl font-medium text-ink"
                  >
                    {selectedItem.name}
                  </h3>
                </div>
                <motion.button
                  ref={drawerCloseRef}
                  type="button"
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close item details"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-ink hover:bg-linen focus-visible:outline-2 focus-visible:outline-sage"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </motion.button>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: 0.08, ease: EDITORIAL_EASE }}
                className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-lg bg-linen"
              >
                <SafeImage
                  src={selectedItem.previewImage}
                  alt={selectedItem.previewAlt}
                  fill
                  sizes="420px"
                  className="object-cover"
                  fallbackLabel={selectedItem.name}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.12, ease: EDITORIAL_EASE }}
                className="mt-6 flex items-baseline justify-between border-b border-rule pb-4"
              >
                <span className="text-sm text-muted">Counter price</span>
                <span className="text-lg font-semibold tabular-nums text-ink">
                  ${selectedItem.price.toFixed(2)}
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15, ease: EDITORIAL_EASE }}
                className="mt-5 text-sm leading-relaxed text-ink-soft"
              >
                {selectedItem.description}
              </motion.p>

              <motion.dl
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: 0.18, ease: EDITORIAL_EASE }}
                className="mt-6 space-y-4 border-t border-rule pt-5 text-sm"
              >
                <div>
                  <dt className="font-medium text-ink">Bake window</dt>
                  <dd className="mt-0.5 text-muted">{selectedItem.bakeWindow}</dd>
                </div>
                <div>
                  <dt className="font-medium text-ink">Recommended pairing</dt>
                  <dd className="mt-0.5 text-muted">{selectedItem.pairing}</dd>
                </div>
                <div>
                  <dt className="font-medium text-ink">Ingredients</dt>
                  <dd className="mt-0.5 text-muted">
                    {selectedItem.ingredients.join(', ')}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-ink">Allergens</dt>
                  <dd className="mt-0.5 text-muted">
                    {selectedItem.allergens.length > 0
                      ? selectedItem.allergens.join(', ')
                      : 'None listed'}
                  </dd>
                </div>
              </motion.dl>

              <div className="mt-auto pt-8">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    skipReturnFocusRef.current = true;
                    onSelectForCatering(selectedItem);
                    setSelectedItem(null);
                  }}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-sage px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-sage-hover focus-visible:outline-2 focus-visible:outline-sage"
                >
                  Inquire about this for catering
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
