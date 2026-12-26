'use client';

import { useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CARE_KIT_PRICE,
  LASTS,
  LEATHERS,
  OUTSOLES,
  TOE_OPTIONS,
} from '../../data/latahData';
import {
  calculateBagSubtotal,
  countBagUnits,
  formatWholeDollars,
  validateCheckoutForm,
  type BagState,
} from '../../lib/latahLogic';
import {
  AnimatedDollars,
  AnimatedInlineValue,
  EDITORIAL_EASE,
  SPRING_TACTILE,
} from './MotionPrimitives';
import { OverlayDialog } from './OverlayDialog';

interface WorkshopIndexDrawerProps {
  open: boolean;
  onClose: () => void;
  bagCount: number;
  onOpenBag: () => void;
  returnFocusRef: React.RefObject<HTMLElement | null>;
}

export function WorkshopIndexDrawer({
  open,
  onClose,
  bagCount,
  onOpenBag,
  returnFocusRef,
}: WorkshopIndexDrawerProps) {
  const reducedMotion = useReducedMotion();
  const jumpLinks = [
    { href: '#inside', label: '1.0 Inside Latah' },
    { href: '#builds', label: '2.0 Builds' },
    { href: '#spokane', label: '3.0 Fit sheet' },
    { href: '#resole', label: '4.0 Resole' },
  ];

  return (
    <OverlayDialog
      open={open}
      onClose={onClose}
      title="Workshop index"
      variant="drawer-dark"
      returnFocusRef={returnFocusRef}
    >
      <div className="flex flex-col gap-2">
        <motion.button
          type="button"
          onClick={() => {
            onClose();
            onOpenBag();
          }}
          initial={reducedMotion ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: EDITORIAL_EASE }}
          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
          className="btn-base btn-outline-dark justify-between w-full"
        >
          <span className="inline-flex items-center gap-2">
            <ShoppingBag size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Order bag ({bagCount})</span>
          </span>
        </motion.button>

        <nav aria-label="Workshop sections" className="flex flex-col mt-2">
          {jumpLinks.map((item, idx) => (
            <motion.a
              key={item.href}
              href={item.href}
              onClick={onClose}
              initial={reducedMotion ? false : { opacity: 0, x: 22 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.1 + idx * 0.055,
                ease: EDITORIAL_EASE,
              }}
              whileHover={reducedMotion ? undefined : { x: 6 }}
              className="footer-jump-link drawer-nav-link tabular py-2 rule-bottom-dark"
            >
              {item.label}
            </motion.a>
          ))}
        </nav>
      </div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.28, ease: EDITORIAL_EASE }}
        className="flex flex-col gap-2 pt-4 mt-auto rule-top-dark"
      >
        <p className="text-sm font-medium">6510 E Sprague Ave, Spokane Valley, WA</p>
        <p className="text-sm dark-muted">
          Showroom open Mon–Sat
        </p>
        <motion.a
          href="#builds"
          onClick={onClose}
          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
          transition={SPRING_TACTILE}
          className="btn-base btn-primary-dark w-full mt-2"
        >
          Configure a pair
        </motion.a>
      </motion.div>
    </OverlayDialog>
  );
}

interface OrderBagDrawerProps {
  open: boolean;
  onClose: () => void;
  bag: BagState;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onToggleFitSheet: () => void;
  onToggleCareKit: () => void;
  onConfigureBuilderPro: () => void;
  returnFocusRef: React.RefObject<HTMLElement | null>;
}

export function OrderBagDrawer({
  open,
  onClose,
  bag,
  onUpdateQty,
  onRemoveItem,
  onToggleFitSheet,
  onToggleCareKit,
  onConfigureBuilderPro,
  returnFocusRef,
}: OrderBagDrawerProps) {
  const reducedMotion = useReducedMotion();
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [touched, setTouched] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewOrder, setPreviewOrder] = useState<{
    email: string;
    notes: string;
    subtotal: number;
    units: number;
    includeFitSheet: boolean;
    includeCareKit: boolean;
  } | null>(null);

  const subtotal = calculateBagSubtotal(bag);
  const units = countBagUnits(bag);

  const handleCheckoutSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);
    const validation = validateCheckoutForm({ email, notes });
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setPreviewOrder({
      email: email.trim(),
      notes: notes.trim(),
      subtotal,
      units,
      includeFitSheet: bag.includeFitSheet,
      includeCareKit: bag.includeCareKit,
    });
  };

  const handleContinue = () => {
    setPreviewOrder(null);
    setEmail('');
    setNotes('');
    setTouched(false);
    setErrors({});
    onClose();
  };

  const viewKey = previewOrder
    ? 'summary'
    : bag.items.length === 0
      ? 'empty'
      : 'items';

  return (
    <OverlayDialog
      open={open}
      onClose={onClose}
      title={`Order bag (${units})`}
      variant="drawer-light"
      returnFocusRef={returnFocusRef}
    >
      <AnimatePresence mode="wait" initial={false}>
        {viewKey === 'summary' && previewOrder ? (
          <motion.div
            key="bag-summary"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.985 }}
            transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
            aria-live="polite"
            data-testid="bag-demo-summary"
            className="demo-summary-box"
          >
            <h3>Order summary (demo preview, not sent)</h3>
            <p className="ink-secondary">
              No order was sent because no backend endpoint is configured yet.
            </p>
            <dl className="m-0 flex flex-col gap-2 text-sm">
              <div className="flex justify-between gap-2 rule-top-light pt-2">
                <dt className="ink-muted">Pairs configured</dt>
                <dd className="m-0 font-medium tabular">{previewOrder.units}</dd>
              </div>
              <div className="flex justify-between gap-2 rule-top-light pt-2">
                <dt className="ink-muted">Mail-In Fit-Sheet Kit (+$0)</dt>
                <dd className="m-0 font-medium">
                  {previewOrder.includeFitSheet ? 'Included' : 'Not requested'}
                </dd>
              </div>
              <div className="flex justify-between gap-2 rule-top-light pt-2">
                <dt className="ink-muted">Horsehair and Grease Care Kit (+$38)</dt>
                <dd className="m-0 font-medium">
                  {previewOrder.includeCareKit ? 'Included' : 'Not requested'}
                </dd>
              </div>
              <div className="flex justify-between gap-2 rule-top-light pt-2">
                <dt className="ink-muted">Contact email</dt>
                <dd className="m-0 font-medium">{previewOrder.email}</dd>
              </div>
              <div className="flex justify-between gap-2 rule-top-light pt-2">
                <dt className="ink-muted">Estimated subtotal</dt>
                <dd className="m-0 font-medium tabular">
                  {formatWholeDollars(previewOrder.subtotal)}
                </dd>
              </div>
            </dl>
            <motion.button
              type="button"
              onClick={handleContinue}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              transition={SPRING_TACTILE}
              className="btn-base btn-primary-light w-full"
            >
              Continue browsing
            </motion.button>
          </motion.div>
        ) : viewKey === 'empty' ? (
          <motion.div
            key="bag-empty"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            className="flex flex-col gap-4 py-4"
          >
            <p className="ink-secondary">
              Your order bag is empty.
            </p>
            <motion.button
              type="button"
              onClick={() => {
                onClose();
                onConfigureBuilderPro();
              }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              transition={SPRING_TACTILE}
              className="btn-base btn-primary-light"
            >
              Configure BuilderPro
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="bag-items"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
            className="flex flex-col gap-6"
          >
            <ul className="m-0 p-0 list-none flex flex-col gap-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {bag.items.map((item) => {
                  const leather = LEATHERS[item.leatherId];
                  const last = LASTS[item.lastId];
                  const outsole = OUTSOLES.find((o) => o.id === item.outsoleId);
                  const toe = TOE_OPTIONS.find((t) => t.id === item.toeId);

                  return (
                    <motion.li
                      key={item.key}
                      layout={!reducedMotion}
                      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 26, scale: 0.95 }}
                      transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                      className="bag-item-card"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-medium">{item.buildName}</span>
                        <AnimatedDollars
                          amount={item.unitPrice * item.quantity}
                          className="boot-price"
                        />
                      </div>
                      <p className="text-sm ink-secondary">
                        {leather.name}, {outsole?.name}, {toe?.name} toe
                      </p>
                      <p className="tech-mono text-xs ink-muted">
                        {last.monoCode}, Size {item.size} {item.width}
                      </p>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="flex items-center gap-2">
                          <motion.button
                            type="button"
                            aria-label={`Decrease quantity for ${item.buildName}`}
                            onClick={() => onUpdateQty(item.key, -1)}
                            whileTap={reducedMotion ? undefined : { scale: 0.9 }}
                            transition={SPRING_TACTILE}
                            className="btn-base btn-outline-light btn-icon-square"
                          >
                            <Minus size={16} strokeWidth={1.5} aria-hidden="true" />
                          </motion.button>
                          <AnimatedInlineValue
                            valueKey={item.quantity}
                            className="tabular font-medium px-2"
                          >
                            {item.quantity}
                          </AnimatedInlineValue>
                          <motion.button
                            type="button"
                            aria-label={`Increase quantity for ${item.buildName}`}
                            onClick={() => onUpdateQty(item.key, 1)}
                            whileTap={reducedMotion ? undefined : { scale: 0.9 }}
                            transition={SPRING_TACTILE}
                            className="btn-base btn-outline-light btn-icon-square"
                          >
                            <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
                          </motion.button>
                        </div>

                        <motion.button
                          type="button"
                          aria-label={`Remove ${item.buildName} from order bag`}
                          onClick={() => onRemoveItem(item.key)}
                          whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                          transition={SPRING_TACTILE}
                          className="btn-base btn-outline-light"
                        >
                          Remove
                        </motion.button>
                      </div>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>

            <div className="flex flex-col gap-1">
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={bag.includeFitSheet}
                  onChange={onToggleFitSheet}
                />
                <span>Mail-In Fit-Sheet Kit (+$0)</span>
              </label>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={bag.includeCareKit}
                  onChange={onToggleCareKit}
                />
                <span>Horsehair and Grease Care Kit (+${CARE_KIT_PRICE})</span>
              </label>
            </div>

            <div className="flex items-baseline justify-between gap-2 pt-3 rule-top-light">
              <span className="font-medium">Estimated subtotal</span>
              <span
                aria-live="polite"
                data-testid="bag-subtotal"
                className="tabular text-2xl font-medium"
              >
                <AnimatedDollars amount={subtotal} />
              </span>
            </div>

            <form
              data-endpoint=""
              noValidate
              onSubmit={handleCheckoutSubmit}
              className="flex flex-col gap-3"
            >
              <AnimatePresence initial={false}>
                {errors.email && (
                  <motion.div
                    key="bag-email-alert"
                    role="alert"
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="overflow-hidden"
                  >
                    <div className="alert-box">
                      {errors.email}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="field-group">
                <label htmlFor="bag-email" className="field-label">
                  Email address
                </label>
                <input
                  id="bag-email"
                  type="email"
                  required
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'bag-email-help' : undefined}
                  placeholder="fitter@example.com"
                  onBlur={() => {
                    setTouched(true);
                    setErrors(validateCheckoutForm({ email, notes }));
                  }}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (touched) {
                      setErrors(validateCheckoutForm({ email: e.target.value, notes }));
                    }
                  }}
                  className="field-input"
                />
                <AnimatePresence initial={false}>
                  {errors.email && (
                    <motion.span
                      key="bag-email-help"
                      id="bag-email-help"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="field-helper-slot field-error-text"
                    >
                      {errors.email}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              <div className="field-group">
                <label htmlFor="bag-notes" className="field-label">
                  Sizing notes (optional)
                </label>
                <textarea
                  id="bag-notes"
                  value={notes}
                  placeholder="Instep height, mismatched widths, or build notes"
                  onChange={(e) => setNotes(e.target.value)}
                  className="field-textarea"
                />
              </div>

              <motion.button
                type="submit"
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                transition={SPRING_TACTILE}
                className="btn-base btn-primary-light w-full"
              >
                Prepare order summary
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </OverlayDialog>
  );
}
