'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { FOOTER_DIRECTORY, type CollectionFilter } from '../../data/caleraData';
import { validateEmail } from '../../lib/caleraCalc';
import { CaleraMark } from './CaleraMark';
import { KILN_EASE, MaskLineReveal } from './KilnMotion';

interface FooterSectionProps {
  onSelectCollection: (filter: CollectionFilter) => void;
  onOpenBag: () => void;
}

export function FooterSection({
  onSelectCollection,
  onOpenBag,
}: FooterSectionProps) {
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');
  const [previewReady, setPreviewReady] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationError = validateEmail(email);
    setTouched(true);
    setError(validationError);
    if (!validationError) {
      setPreviewReady(true);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="footer"
      className="surface-dark calera-footer scroll-band"
    >
      <div className="container-calera">
        <div className="footer-top-strip">
          <div className="flex flex-col gap-3 min-w-0">
            <div className="inline-flex items-center gap-2">
              <CaleraMark />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: '1.125rem',
                  color: 'var(--color-dark-ink)',
                }}
              >
                Calera Tileworks
              </span>
            </div>
            <div
              className="flex flex-wrap gap-x-5 gap-y-1 text-sm"
              style={{ color: 'var(--color-dark-ink-secondary)' }}
            >
              <span>521 Quarry Rd, Aromas, CA 95004</span>
              <span>Est. 1986</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 min-w-0">
            <span
              className="text-sm font-medium"
              style={{ color: 'var(--color-dark-ink)' }}
            >
              <MaskLineReveal lines={['2026 Glaze and Architectural Guide']} />
            </span>
            <AnimatePresence mode="wait" initial={false}>
            {previewReady ? (
              <motion.div
                key="guide-ready"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: KILN_EASE }}
                className="flex flex-wrap items-center justify-between gap-3 py-2"
                aria-live="polite"
                data-testid="footer-guide-preview"
              >
                <span
                  className="text-sm"
                  style={{ color: 'var(--color-dark-ink-secondary)' }}
                >
                  Guide request ready (demo preview, not sent)
                </span>
                <button
                  type="button"
                  className="btn btn-outline-dark btn-sm"
                  onClick={() => {
                    setPreviewReady(false);
                    setEmail('');
                    setTouched(false);
                    setError('');
                  }}
                >
                  <span>Reset</span>
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="guide-form"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: KILN_EASE }}
                data-endpoint=""
                noValidate
                onSubmit={handleSubmit}
                className="flex flex-col gap-1"
              >
                <label htmlFor="footer-guide-email" className="field-label-dark">
                  Email address
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="footer-guide-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      const next = event.target.value;
                      setEmail(next);
                      if (touched) setError(validateEmail(next));
                    }}
                    onBlur={() => {
                      setTouched(true);
                      setError(validateEmail(email));
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby="footer-guide-email-err"
                    placeholder="architect@studio.com"
                    className="field-input-dark flex-1"
                  />
                  <button
                    type="submit"
                    className="btn btn-primary-dark btn-lg shrink-0"
                  >
                    Request guide
                  </button>
                </div>
                <span
                  id="footer-guide-email-err"
                  className="field-error-slot-dark"
                  aria-live="polite"
                >
                  {error}
                </span>
              </motion.form>
            )}
            </AnimatePresence>
          </div>
        </div>

        <div className="footer-dir-grid">
          {FOOTER_DIRECTORY.map((col) => (
            <div key={col.heading} className="flex flex-col gap-2.5 min-w-0">
              <h3
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  fontSize: '0.9375rem',
                  letterSpacing: 0,
                  color: 'var(--color-dark-ink)',
                }}
              >
                {col.heading}
              </h3>
              <ul className="list-none m-0 p-0 flex flex-col gap-1">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href === '#open-bag' ? (
                      <button
                        type="button"
                        className="footer-link"
                        onClick={onOpenBag}
                      >
                        {link.label}
                      </button>
                    ) : link.filter ? (
                      <a
                        href={link.href}
                        className="footer-link"
                        onClick={() => onSelectCollection(link.filter!)}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <a href={link.href} className="footer-link">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom-strip">
          <div
            className="flex flex-wrap gap-x-6 gap-y-2 text-xs"
            style={{ color: 'var(--color-dark-ink-muted)' }}
          >
            <span>Locally sourced recycled California granite clay</span>
            <span>Lead-free mineral glazes</span>
          </div>
          <button
            type="button"
            className="btn btn-outline-dark btn-lg btn-back-top"
            onClick={handleBackToTop}
          >
            <ArrowUp size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
