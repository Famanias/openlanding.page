'use client';

import React, { useEffect } from 'react';
import { ArrowRight, Minus, Plus, Trash2, X } from 'lucide-react';
import { SiteImage } from '../components/SiteImage';
import {
  BagItem,
  calculateBagSubtotal,
  calculateConfiguration,
  CladdingId,
  formatCurrency,
  getCabinById,
  SiteInstallation,
  SpecSheetDocument,
  StoveId,
} from '../lib/thermal-config';

interface DrawerShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow: string;
  children: React.ReactNode;
  testId: string;
}

function DrawerShell({
  open,
  onClose,
  title,
  eyebrow,
  children,
  testId,
}: DrawerShellProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div
      data-testid={testId}
      aria-hidden={!open}
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#121110]/72 backdrop-blur-xs"
        aria-hidden="true"
      />

      {/* Right Slide-Over Panel (--ease-wipe) */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="absolute right-0 top-0 bottom-0 w-full max-w-lg bg-[#121110] text-[#F6F2EB] border-l border-[#F6F2EB]/14 flex flex-col transition-transform duration-500"
        style={{
          transitionTimingFunction: 'var(--ease-wipe)',
          transform: open ? 'translateX(0%)' : 'translateX(100%)',
        }}
      >
        <div className="px-6 sm:px-8 py-6 border-b border-[#F6F2EB]/14 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#85807A]">
              {eyebrow}
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-light text-[#F6F2EB]">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="w-10 h-10 border border-[#F6F2EB]/20 flex items-center justify-center text-[#F6F2EB]/80 hover:text-[#F6F2EB] hover:border-[#F6F2EB] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">{children}</div>
      </aside>
    </div>
  );
}

interface BuildBagDrawerProps {
  open: boolean;
  onClose: () => void;
  items: BagItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onUpdateVariant: (
    key: string,
    patch: { cladding?: CladdingId; stove?: StoveId; includePlungeDeck?: boolean }
  ) => void;
  onRemoveItem: (key: string) => void;
  onProceedToReservation: () => void;
}

export function BuildBagDrawer({
  open,
  onClose,
  items,
  onUpdateQuantity,
  onUpdateVariant,
  onRemoveItem,
  onProceedToReservation,
}: BuildBagDrawerProps) {
  const subtotal = calculateBagSubtotal(items);

  return (
    <DrawerShell
      open={open}
      onClose={onClose}
      eyebrow="Reservation Schedule"
      title="Build Bag"
      testId="build-bag-drawer"
    >
      {items.length === 0 ? (
        <div className="py-16 text-center space-y-4">
          <p className="font-display text-2xl font-light text-[#F6F2EB]">
            Your build bag is empty.
          </p>
          <p className="text-[14px] text-[#85807A] max-w-xs mx-auto">
            Add a Kuru, Savu, or Sisu cabin from the Panoramic Series to compare finishes and stove
            configurations.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <ul className="divide-y divide-[#F6F2EB]/14">
            {items.map((item) => {
              const cabin = getCabinById(item.cabinId);
              const calc = calculateConfiguration({
                cabinId: item.cabinId,
                cladding: item.cladding,
                stove: item.stove,
                includePlungeDeck: item.includePlungeDeck,
              });

              return (
                <li key={item.key} className="py-5 first:pt-0 space-y-4">
                  <div className="flex gap-4">
                    <div className="w-20 h-24 shrink-0 overflow-hidden bg-[#1C1A18]">
                      <SiteImage
                        src={cabin.image}
                        alt={cabin.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-xl font-normal text-[#F6F2EB] leading-snug">
                          {cabin.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${cabin.name} from build bag`}
                          className="text-[#85807A] hover:text-[#F09A75] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-1 font-mono text-[12px] text-[#F09A75] tabular-nums">
                        {formatCurrency(calc.totalPrice)} each · {calc.ampDrawLabel}
                      </p>

                      {/* Quantity Stepper */}
                      <div className="mt-3 inline-flex items-center border border-[#F6F2EB]/20">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity of ${cabin.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#F6F2EB]/80 hover:bg-[#F6F2EB]/10 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-9 text-center font-mono text-[13px] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label={`Increase quantity of ${cabin.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#F6F2EB]/80 hover:bg-[#F6F2EB]/10 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Finish & Stove Selectors */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label
                        htmlFor={`bag-cladding-${item.key}`}
                        className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#85807A] mb-1"
                      >
                        Timber Finish
                      </label>
                      <select
                        id={`bag-cladding-${item.key}`}
                        value={item.cladding}
                        onChange={(e) =>
                          onUpdateVariant(item.key, {
                            cladding: e.target.value as CladdingId,
                          })
                        }
                        className="w-full bg-[#1C1A18] border border-[#F6F2EB]/18 px-2.5 py-2 text-[12px] text-[#F6F2EB]"
                      >
                        <option value="charred-spruce">Charred Spruce (Included)</option>
                        <option value="western-red-cedar">Clear Western Red Cedar (+$1,450)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={`bag-stove-${item.key}`}
                        className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#85807A] mb-1"
                      >
                        Stove Assembly
                      </label>
                      <select
                        id={`bag-stove-${item.key}`}
                        value={item.stove}
                        onChange={(e) =>
                          onUpdateVariant(item.key, {
                            stove: e.target.value as StoveId,
                          })
                        }
                        className="w-full bg-[#1C1A18] border border-[#F6F2EB]/18 px-2.5 py-2 text-[12px] text-[#F6F2EB]"
                      >
                        <option value="electric-9kw">9.0 kW Wi-Fi Electric</option>
                        <option value="harvia-wood">Harvia Wood-Fired (+$950)</option>
                      </select>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Subtotal & Checkout Handoff */}
          <div className="border-t border-[#F6F2EB]/14 pt-6 space-y-5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#85807A]">
                Estimated Subtotal
              </span>
              <span
                data-testid="bag-subtotal"
                className="font-display text-3xl font-light text-[#F6F2EB] tabular-nums"
              >
                {formatCurrency(subtotal)}
              </span>
            </div>
            <p className="text-[12px] text-[#85807A] leading-relaxed">
              Includes Duluth pre-assembly, crane rigging lugs, and satellite yard-check review.
              Final rigging quote confirmed by postal code.
            </p>
            <button
              type="button"
              onClick={onProceedToReservation}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#D45B2A] text-[#F6F2EB] text-[13px] font-medium hover:bg-[#F6F2EB] hover:text-[#121110] transition-colors cursor-pointer"
            >
              <span>Proceed to Site Check &amp; Ticket</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </DrawerShell>
  );
}

interface SiteDossierDrawerProps {
  site: SiteInstallation | null;
  onClose: () => void;
  onStartSimilarBuild: (site: SiteInstallation) => void;
}

export function SiteDossierDrawer({
  site,
  onClose,
  onStartSimilarBuild,
}: SiteDossierDrawerProps) {
  return (
    <DrawerShell
      open={Boolean(site)}
      onClose={onClose}
      eyebrow={site ? `Commissioned Build ${site.index} · ${site.location}` : 'Site Dossier'}
      title={site?.title ?? 'Site Dossier'}
      testId="site-dossier-drawer"
    >
      {site && (
        <div className="space-y-6">
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#1C1A18]">
            <SiteImage
              src={site.image}
              alt={site.imageAlt}
              className={`h-full w-full object-cover ${site.imageFocus}`}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
            <span>{site.modelName}</span>
            <span className="tabular-nums">{site.coordinates}</span>
          </div>

          <p className="text-[14px] leading-[1.7] text-[#F6F2EB]/82">{site.architectNote}</p>

          <dl className="grid grid-cols-2 gap-4 border-y border-[#F6F2EB]/14 py-5">
            {site.deliverables.map((row) => (
              <div key={row.label}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#85807A]">
                  {row.label}
                </dt>
                <dd className="mt-1 font-mono text-[13px] text-[#F6F2EB] tabular-nums">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#85807A]">
              Site Constraints Solved
            </h3>
            <ul className="space-y-2.5 text-[13px] leading-[1.6] text-[#F6F2EB]/80">
              {site.siteConstraints.map((constraint) => (
                <li key={constraint} className="flex gap-2.5">
                  <span className="text-[#D45B2A] font-mono">—</span>
                  <span>{constraint}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onStartSimilarBuild(site)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#D45B2A] text-[#F6F2EB] text-[13px] font-medium hover:bg-[#F6F2EB] hover:text-[#121110] transition-colors cursor-pointer"
          >
            <span>Configure Similar Yard Build</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </DrawerShell>
  );
}

interface SpecSheetDrawerProps {
  sheet: SpecSheetDocument | null;
  onClose: () => void;
}

export function SpecSheetDrawer({ sheet, onClose }: SpecSheetDrawerProps) {
  return (
    <DrawerShell
      open={Boolean(sheet)}
      onClose={onClose}
      eyebrow={sheet?.code ?? 'Technical Spec'}
      title={sheet?.title ?? 'Technical Specification'}
      testId="spec-sheet-drawer"
    >
      {sheet && (
        <div className="space-y-6">
          <p className="text-[14px] leading-[1.65] text-[#F6F2EB]/78">{sheet.subtitle}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7BC4D4]">
            {sheet.updated}
          </p>

          <div className="border-t border-[#F6F2EB]/14 divide-y divide-[#F6F2EB]/14">
            {sheet.rows.map((row) => (
              <div key={row.spec} className="py-4 space-y-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[14px] font-medium text-[#F6F2EB]">{row.spec}</h3>
                  <span className="font-mono text-[12px] text-[#F09A75] tabular-nums shrink-0">
                    {row.value}
                  </span>
                </div>
                <p className="text-[13px] leading-[1.6] text-[#85807A]">{row.note}</p>
              </div>
            ))}
          </div>

          <div className="p-4 bg-[#1C1A18] border border-[#F6F2EB]/14 text-[13px] leading-[1.6] text-[#F6F2EB]/82">
            {sheet.advisory}
          </div>
        </div>
      )}
    </DrawerShell>
  );
}
