'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Mail,
  RotateCcw,
} from 'lucide-react';
import {
  INQUIRY_SCOPE_OPTIONS,
  NAV_LINKS,
  SERVICE_SCOPES,
  STUDIO_EMAIL,
  STUDIO_LOCKUP,
  STUDIO_NAME,
  type InquiryScopeValue,
  type ServiceId,
} from '../../data/elevateData';
import {
  hasInquiryErrors,
  validateInquiryField,
  validateInquiryForm,
  type InquiryFieldName,
  type InquiryFormErrors,
  type InquiryFormValues,
} from '../../lib/elevateLogic';
import { SPRING_SNAP, STAGGER } from '../../lib/motionTokens';
import { AtmosphericBackdrop } from './AtmosphericBackdrop';
import { ElevateLogo } from './ElevateLogo';
import { Reveal } from './motion/Reveal';
import { useSafeReducedMotion } from './motion/useSafeReducedMotion';

interface DuskInquiryFooterProps {
  selectedScope: InquiryScopeValue;
  onChangeScope: (scope: InquiryScopeValue) => void;
  scopeAnnouncement: string;
  onNavigateSection: (href: string) => void;
  onSelectServiceAndJump: (id: ServiceId) => void;
  onBackToTop: () => void;
}

/**
 * Reference Image 4 inspired full-bleed twilight mountain & wildflower horizon closing band:
 * Centered closing CTA -> Floating white rounded-3xl Direct Project Inquiry panel ->
 * Floating white rounded-3xl Footer sheet seated cleanly over the dusk meadow.
 */
export function DuskInquiryFooter({
  selectedScope,
  onChangeScope,
  scopeAnnouncement,
  onNavigateSection,
  onSelectServiceAndJump,
  onBackToTop,
}: DuskInquiryFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [currentUrl, setCurrentUrl] = useState('');
  const [note, setNote] = useState('');
  const [touched, setTouched] = useState<Partial<Record<InquiryFieldName, boolean>>>({});
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [submittedValues, setSubmittedValues] = useState<InquiryFormValues | null>(null);
  const [copyMessage, setCopyMessage] = useState('');
  const prefersReducedMotion = useSafeReducedMotion();

  const currentValues: InquiryFormValues = {
    name,
    email,
    currentUrl,
    scope: selectedScope,
    note,
  };

  const handleFieldBlur = (field: InquiryFieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateInquiryField(field, currentValues[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleFieldChange = (field: InquiryFieldName, value: string) => {
    if (field === 'name') setName(value);
    if (field === 'email') setEmail(value);
    if (field === 'currentUrl') setCurrentUrl(value);
    if (field === 'note') setNote(value);

    if (touched[field]) {
      const err = validateInquiryField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const allErrors = validateInquiryForm(currentValues);
    setTouched({
      name: true,
      email: true,
      currentUrl: true,
      scope: true,
      note: true,
    });
    setErrors(allErrors);

    if (hasInquiryErrors(allErrors)) {
      return;
    }

    setSubmittedValues({ ...currentValues });
  };

  const handleReset = () => {
    setSubmittedValues(null);
    setName('');
    setEmail('');
    setCurrentUrl('');
    setNote('');
    setTouched({});
    setErrors({});
  };

  const handleCopyEmail = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(STUDIO_EMAIL);
        setCopyMessage(`Copied ${STUDIO_EMAIL}`);
      } else {
        setCopyMessage(`Copy unavailable in preview; use ${STUDIO_EMAIL}`);
      }
    } catch {
      setCopyMessage(`Copy unavailable in preview; use ${STUDIO_EMAIL}`);
    }
  };

  return (
    <div className="relative overflow-hidden bg-white">
      <AtmosphericBackdrop
        slotId="dusk-closing-horizon"
        parallaxRange={28}
        scaleRange={[1.08, 1]}
        fadeTop="strong"
        fadeBottom="none"
        skyTint="dusk"
        imageOpacity={0.95}
        objectPosition="50% 78%"
      />

      {/* Closing CTA + Direct Project Inquiry Section */}
      <section
        id="contact"
        className="relative z-10 mx-auto max-w-6xl px-5 pt-24 pb-12 sm:px-8 sm:pt-32 sm:pb-16"
      >
        {/* Centered Closing Statement matching Reference Image 4 */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--navy)]">
            Ready to build direct?
          </h2>
          <p className="mx-auto mt-3.5 max-w-[44ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Tell us what you are building. You hear straight back from the builders.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="group btn-pill-navy inline-flex h-11 items-center gap-2.5 rounded-full pl-5 pr-2 text-xs sm:text-sm font-semibold leading-none whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4 text-[var(--accent-bright)]" strokeWidth={1.75} />
              <span>{STUDIO_EMAIL}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-pill-light inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs sm:text-sm font-semibold leading-none whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Copy email</span>
            </button>
          </div>

          <p
            aria-live="polite"
            className="mt-2.5 min-h-[20px] text-xs font-medium text-[var(--navy)]"
          >
            {copyMessage}
          </p>
        </div>

        {/* Floating White Rounded-3xl Direct Project Inquiry Sheet */}
        <Reveal
          className="mt-8 w-full rounded-[28px] border border-white/85 bg-white/96 p-6 sm:p-10"
          style={{ boxShadow: 'var(--shadow-floating)' }}
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--navy)]">
              Start a project
            </h3>
            <p
              aria-live="polite"
              className="text-xs font-medium text-[var(--accent-deep)]"
            >
              {scopeAnnouncement}
            </p>
          </div>

          {submittedValues ? (
            <div
              aria-live="polite"
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-frost)] p-6"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--navy)] text-[var(--accent-bright)]">
                  <Check className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <div>
                  <h4 className="font-display text-lg font-bold text-[var(--navy)]">
                    Inquiry Summary (Demo Preview: Not Sent)
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    No inquiry was sent because no backend endpoint is configured yet. Email{' '}
                    <a
                      href={`mailto:${STUDIO_EMAIL}`}
                      className="font-semibold text-[var(--navy)] underline"
                    >
                      {STUDIO_EMAIL}
                    </a>{' '}
                    directly to start a conversation.
                  </p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[var(--border-hairline)] pt-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-[var(--ink-muted)]">Name</dt>
                  <dd className="mt-0.5 font-medium text-[var(--navy)]">
                    {submittedValues.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--ink-muted)]">Email</dt>
                  <dd className="mt-0.5 font-medium text-[var(--navy)]">
                    {submittedValues.email}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--ink-muted)]">Project scope</dt>
                  <dd className="mt-0.5 font-medium text-[var(--navy)]">
                    {submittedValues.scope}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--ink-muted)]">Current website</dt>
                  <dd className="mt-0.5 font-medium text-[var(--navy)]">
                    {submittedValues.currentUrl.trim() || 'Not provided'}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-[var(--ink-muted)]">Project note</dt>
                  <dd className="mt-0.5 leading-relaxed text-[var(--navy)]">
                    {submittedValues.note}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-pill-light inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>Reset form</span>
                </button>
              </div>
            </div>
          ) : (
            <form
              noValidate
              data-endpoint=""
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Field 1: Name */}
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold text-[var(--navy)]"
                  >
                    Name
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby="inquiry-name-error"
                    value={name}
                    onBlur={() => handleFieldBlur('name')}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder="Jordan Alvarez"
                    className={`mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[var(--navy)] placeholder:text-[var(--ink-muted)]/60 ${
                      errors.name
                        ? 'border-[var(--error)] bg-[var(--error-bg)]/40'
                        : 'border-[var(--border-control)]'
                    }`}
                  />
                  <p
                    id="inquiry-name-error"
                    aria-live="polite"
                    className="mt-1 min-h-[20px] flex items-center gap-1.5 text-xs text-[var(--error)]"
                  >
                    {errors.name && (
                      <>
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </>
                    )}
                  </p>
                </div>

                {/* Field 2: Email */}
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-semibold text-[var(--navy)]"
                  >
                    Email
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby="inquiry-email-error"
                    value={email}
                    onBlur={() => handleFieldBlur('email')}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="jordan@company.com"
                    className={`mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[var(--navy)] placeholder:text-[var(--ink-muted)]/60 ${
                      errors.email
                        ? 'border-[var(--error)] bg-[var(--error-bg)]/40'
                        : 'border-[var(--border-control)]'
                    }`}
                  />
                  <p
                    id="inquiry-email-error"
                    aria-live="polite"
                    className="mt-1 min-h-[20px] flex items-center gap-1.5 text-xs text-[var(--error)]"
                  >
                    {errors.email && (
                      <>
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Field 3: Optional Current URL */}
              <div>
                <label
                  htmlFor="inquiry-url"
                  className="block text-xs font-semibold text-[var(--navy)]"
                >
                  Current website <span className="text-[var(--ink-muted)] font-normal">(optional)</span>
                </label>
                <input
                  id="inquiry-url"
                  name="currentUrl"
                  type="url"
                  inputMode="url"
                  aria-invalid={Boolean(errors.currentUrl)}
                  aria-describedby="inquiry-url-error"
                  value={currentUrl}
                  onBlur={() => handleFieldBlur('currentUrl')}
                  onChange={(e) => handleFieldChange('currentUrl', e.target.value)}
                  placeholder="yourbusiness.com"
                  className={`mt-1.5 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-[var(--navy)] placeholder:text-[var(--ink-muted)]/60 ${
                    errors.currentUrl
                      ? 'border-[var(--error)] bg-[var(--error-bg)]/40'
                      : 'border-[var(--border-control)]'
                  }`}
                />
                <p
                  id="inquiry-url-error"
                  aria-live="polite"
                  className="mt-1 min-h-[20px] flex items-center gap-1.5 text-xs text-[var(--error)]"
                >
                  {errors.currentUrl && (
                    <>
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.currentUrl}</span>
                    </>
                  )}
                </p>
              </div>

              {/* Field 4: Project Scope Radio Selector (In-flow inputs to prevent scroll jumps) */}
              <fieldset>
                <legend className="block text-xs font-semibold text-[var(--navy)]">
                  Project type
                </legend>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {INQUIRY_SCOPE_OPTIONS.map((option) => {
                    const checked = selectedScope === option;
                    return (
                      <label
                        key={option}
                        className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                          checked
                            ? 'border-[var(--navy)] bg-[var(--navy)] text-white'
                            : 'border-[var(--border-control)] bg-[var(--surface-frost)] text-[var(--navy)] hover:bg-white'
                        }`}
                      >
                        <input
                          type="radio"
                          name="scope"
                          value={option}
                          checked={checked}
                          onChange={() => onChangeScope(option)}
                          className="h-4 w-4 shrink-0 accent-[var(--accent)]"
                        />
                        <span className="whitespace-nowrap">{option}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Field 5: Project Note */}
              <div>
                <label
                  htmlFor="inquiry-note"
                  className="block text-xs font-semibold text-[var(--navy)]"
                >
                  Project brief
                </label>
                <textarea
                  id="inquiry-note"
                  name="note"
                  rows={4}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.note)}
                  aria-describedby="inquiry-note-error"
                  value={note}
                  onBlur={() => handleFieldBlur('note')}
                  onChange={(e) => handleFieldChange('note', e.target.value)}
                  placeholder="What are you building, and what should it accomplish?"
                  className={`mt-1.5 min-h-[112px] w-full resize-y rounded-xl border bg-white px-3.5 py-3 text-sm text-[var(--navy)] placeholder:text-[var(--ink-muted)]/60 ${
                    errors.note
                      ? 'border-[var(--error)] bg-[var(--error-bg)]/40'
                      : 'border-[var(--border-control)]'
                  }`}
                />
                <p
                  id="inquiry-note-error"
                  aria-live="polite"
                  className="mt-1 min-h-[20px] flex items-center gap-1.5 text-xs text-[var(--error)]"
                >
                  {errors.note && (
                    <>
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.note}</span>
                    </>
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[var(--ink-muted)]">
                  Direct to the builders. Zero spam.
                </p>

                <motion.button
                  type="submit"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  transition={SPRING_SNAP}
                  className="group btn-pill-amber inline-flex h-12 items-center gap-3 rounded-full pl-6 pr-2 text-sm font-semibold leading-none whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Send inquiry</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--navy)] text-white transition-transform duration-150 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </span>
                </motion.button>
              </div>
            </form>
          )}
        </Reveal>
      </section>

      {/* Reference Image 4 Floating White Rounded-3xl Footer Sheet over Dusk Meadow */}
      <footer className="relative z-10 mx-auto max-w-6xl px-5 pb-12 sm:px-8 sm:pb-16">
        <Reveal
          delay={STAGGER}
          className="rounded-[28px] border border-white/85 bg-white/96 p-7 sm:p-10"
          style={{ boxShadow: 'var(--shadow-floating)' }}
        >
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Left Brand + Direct Email Pill */}
            <div className="md:col-span-5">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  onBackToTop();
                }}
                className="inline-flex items-center gap-2.5 text-[var(--navy)] no-underline"
              >
                <ElevateLogo height={22} tone="dark-ink" />
                <span className="font-display text-base font-bold tracking-[-0.02em]">
                  {STUDIO_LOCKUP}
                </span>
              </a>

              <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                Websites, redesigns, and landing pages built directly with you—launched done-for-you and 100% client-owned.
              </p>

              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="btn-pill-navy mt-5 inline-flex h-11 items-center rounded-full px-5 text-xs font-semibold leading-none whitespace-nowrap"
              >
                {STUDIO_EMAIL}
              </a>
            </div>

            {/* Right Clean Link Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              <div>
                <h4 className="font-display text-xs font-bold text-[var(--navy)]">
                  Explore
                </h4>
                <ul className="mt-3.5 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                  {NAV_LINKS.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateSection(item.href);
                        }}
                        className="transition-colors hover:text-[var(--navy)]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-xs font-bold text-[var(--navy)]">
                  Services
                </h4>
                <ul className="mt-3.5 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                  {SERVICE_SCOPES.map((scope) => (
                    <li key={scope.id}>
                      <button
                        type="button"
                        onClick={() => onSelectServiceAndJump(scope.id)}
                        className="text-left transition-colors hover:text-[var(--navy)] cursor-pointer"
                      >
                        {scope.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h4 className="font-display text-xs font-bold text-[var(--navy)]">
                  Guarantees
                </h4>
                <ul className="mt-3.5 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                  <li>Done-for-you launch</li>
                  <li>100% client ownership</li>
                  <li>Early live previews</li>
                  <li>Direct with builders</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--ink-muted)]">
            <p>© 2026 {STUDIO_NAME}</p>
            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--navy)] transition-colors hover:text-[var(--accent-deep)] cursor-pointer whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}
