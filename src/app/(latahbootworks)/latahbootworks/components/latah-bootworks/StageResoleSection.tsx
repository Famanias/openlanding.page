'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Pause, Play, RotateCcw, Wrench } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { REPAIR_LEDGER, type RepairTierId } from '../../data/latahData';
import { FILM_MANIFEST, MEDIA_MANIFEST } from '../../data/latahMedia';
import {
  calculateRepairEstimate,
  formatWholeDollars,
  validateRepairForm,
  type RepairFormInput,
} from '../../lib/latahLogic';
import {
  AnimatedDollars,
  AnimatedInlineValue,
  CurtainRevealFrame,
  EDITORIAL_EASE,
  EDITORIAL_ITEM_VARIANTS,
  EDITORIAL_STAGGER_VARIANTS,
  EditorialReveal,
  HairlineRule,
  MaskedHeadline,
  SPRING_TACTILE,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

type FlowStep = 1 | 2 | 3;
type FilmPlaybackState = 'idle' | 'playing' | 'paused' | 'ended';

function RepairCraftFilm() {
  const reducedMotion = useReducedMotion();
  const film = FILM_MANIFEST['repair-bench-slide'];
  const poster = MEDIA_MANIFEST[film.posterId];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoUnavailable, setVideoUnavailable] = useState(false);
  const [playbackState, setPlaybackState] = useState<FilmPlaybackState>('idle');

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !reducedMotion) return;
    if (!video.paused) {
      video.pause();
    }
  }, [reducedMotion]);

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video || videoUnavailable) return;

    if (playbackState === 'playing') {
      video.pause();
      setPlaybackState('paused');
      return;
    }

    if (playbackState === 'ended' || video.ended) {
      video.currentTime = 0;
    }

    video
      .play()
      .then(() => {
        setVideoReady(true);
        setPlaybackState('playing');
      })
      .catch(() => {
        setPlaybackState('paused');
      });
  };

  const overlayHeading =
    playbackState === 'playing'
      ? 'Now playing · Pause'
      : playbackState === 'ended'
        ? 'Replay craft film'
        : 'Watch the craft';

  return (
    <figure className="m-0 flex flex-col gap-2.5">
      <CurtainRevealFrame veilSurface="paper" className="resole-film-curtain">
        <div className="resole-film-frame">
          <img
            src={poster.src}
            alt={poster.alt}
            width={poster.width}
            height={poster.height}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            className="resole-film-poster"
          />

          {!videoUnavailable && (
            <video
              ref={videoRef}
              muted
              playsInline
              disablePictureInPicture
              preload="metadata"
              aria-label={film.ariaLabel}
              onLoadedData={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
              onEnded={() => setPlaybackState('ended')}
              onError={() => setVideoUnavailable(true)}
              className={`resole-film-video ${videoReady && playbackState !== 'idle' ? 'is-visible' : ''}`}
            >
              <source src={film.srcDesktop} type="video/mp4" />
            </video>
          )}

          <div className="resole-film-scrim" aria-hidden="true" />

          {!videoUnavailable && (
            <motion.button
              type="button"
              onClick={handleTogglePlayback}
              aria-pressed={playbackState === 'playing'}
              whileHover={reducedMotion ? undefined : { y: -1 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              transition={SPRING_TACTILE}
              className="resole-film-trigger"
            >
              <span className="resole-film-play-icon" aria-hidden="true">
                {playbackState === 'playing' ? (
                  <Pause size={15} strokeWidth={2} />
                ) : playbackState === 'ended' ? (
                  <RotateCcw size={15} strokeWidth={2} />
                ) : (
                  <Play size={15} strokeWidth={2} className="translate-x-[1px]" />
                )}
              </span>
              <span className="resole-film-trigger-copy">
                <span className="resole-film-trigger-kicker">{overlayHeading}</span>
                <span className="resole-film-trigger-title">The Standard Rebuild Process</span>
              </span>
            </motion.button>
          )}
        </div>
      </CurtainRevealFrame>
      <figcaption className="resole-film-caption">{film.caption}</figcaption>
    </figure>
  );
}

export function StageResoleSection() {
  const reducedMotion = useReducedMotion();
  const [formData, setFormData] = useState<RepairFormInput>({
    bootModel: '',
    serviceTier: 'resole',
    sizeWidth: '',
    includeGusset: false,
    email: '',
    returnNotes: '',
  });
  const [activeStep, setActiveStep] = useState<FlowStep>(1);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedSummary, setSubmittedSummary] = useState<RepairFormInput | null>(null);

  const serviceGridRef = useRef<HTMLDivElement | null>(null);
  const bootModelInputRef = useRef<HTMLInputElement | null>(null);
  const returnNotesInputRef = useRef<HTMLTextAreaElement | null>(null);

  const baseServices = REPAIR_LEDGER.filter((row) => !row.isAddon);
  const gussetAddon = REPAIR_LEDGER.find((row) => row.isAddon);

  const estimatedTotal = calculateRepairEstimate(
    formData.serviceTier,
    formData.includeGusset,
  );
  const selectedTierRow =
    baseServices.find((r) => r.id === formData.serviceTier) ?? baseServices[0];

  const handleSelectBaseService = (tierId: RepairTierId) => {
    setFormData((prev) => ({ ...prev, serviceTier: tierId }));
    setActiveStep(1);
    setSubmittedSummary(null);
  };

  const handleToggleGussetAddon = () => {
    setFormData((prev) => ({ ...prev, includeGusset: !prev.includeGusset }));
    setActiveStep(1);
    setSubmittedSummary(null);
  };

  const handleJumpStep = (step: FlowStep) => {
    setActiveStep(step);
    if (step === 1) {
      serviceGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else if (step === 2) {
      bootModelInputRef.current?.focus({ preventScroll: false });
    } else {
      returnNotesInputRef.current?.focus({ preventScroll: false });
    }
  };

  const updateField = <K extends keyof RepairFormInput>(
    field: K,
    value: RepairFormInput[K],
  ) => {
    const next = { ...formData, [field]: value };
    setFormData(next);
    if (touched[field]) {
      setErrors(validateRepairForm(next));
    }
  };

  const handleBlur = (field: keyof RepairFormInput) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateRepairForm(formData));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateRepairForm(formData);
    setTouched({
      bootModel: true,
      sizeWidth: true,
      email: true,
    });
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setActiveStep(2);
      if (validation.bootModel) {
        bootModelInputRef.current?.focus();
      }
      return;
    }
    setActiveStep(3);
    setSubmittedSummary({ ...formData });
  };

  const handleReset = () => {
    setFormData({
      bootModel: '',
      serviceTier: 'resole',
      sizeWidth: '',
      includeGusset: false,
      email: '',
      returnNotes: '',
    });
    setActiveStep(1);
    setTouched({});
    setErrors({});
    setSubmittedSummary(null);
  };

  const errorList = Object.values(errors);
  const hasModelInput = Boolean(formData.bootModel.trim() || formData.sizeWidth.trim());
  const modelPreviewLabel = hasModelInput
    ? [
        formData.bootModel.trim() || 'Boot model',
        formData.sizeWidth.trim() ? `(${formData.sizeWidth.trim()})` : '',
      ]
        .filter(Boolean)
        .join(' ')
    : 'BuilderPro 10″ (10.5 EE)';

  const flowSteps: { id: FlowStep; label: string }[] = [
    { id: 1, label: '01. Select Service' },
    { id: 2, label: '02. Boot Details' },
    { id: 3, label: '03. Return Info' },
  ];

  return (
    <section id="resole" className="anchored-section surface-paper stage-band">
      <div className="latah-container">
        <div className="stage-rule-animated">
          <HairlineRule tone="light" thickness={2} />

          <div className="resole-layout">
            {/* LEFT PRIMARY WORKSPACE */}
            <div className="resole-main-col">
              <header className="resole-header">
                <EditorialReveal y={10}>
                  <p className="resole-kicker">
                    <span>4.0</span>
                    <span aria-hidden="true">·</span>
                    <span>PNW repair &amp; craftsmanship</span>
                  </p>
                </EditorialReveal>
                <MaskedHeadline as="h2" lines={['Factory Resoles & Full Rebuilds']} />
                <EditorialReveal delay={0.12} y={14}>
                  <p className="resole-lead prose-measure">
                    Handcrafted restoration for Latah and qualifying Pacific Northwest boots.
                  </p>
                </EditorialReveal>
              </header>

              {/* 3-Step Interactive Progress Strip */}
              <nav aria-label="Repair ticket steps" className="resole-stepper">
                {flowSteps.map((step, index) => {
                  const isActive = activeStep === step.id;
                  return (
                    <div key={step.id} className="resole-step-item">
                      <button
                        type="button"
                        onClick={() => handleJumpStep(step.id)}
                        aria-current={isActive ? 'step' : undefined}
                        className="resole-step-btn"
                        data-active={isActive ? 'true' : 'false'}
                      >
                        <span>{step.label}</span>
                        {isActive && (
                          <motion.span
                            layoutId="resole-step-underline"
                            transition={reducedMotion ? { duration: 0.1 } : SPRING_TACTILE}
                            className="resole-step-underline"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                      {index < flowSteps.length - 1 && (
                        <ArrowRight
                          size={14}
                          strokeWidth={1.6}
                          aria-hidden="true"
                          className="resole-step-arrow"
                        />
                      )}
                    </div>
                  );
                })}
              </nav>

              {/* STEP 1: SERVICE CARDS */}
              <div ref={serviceGridRef} className="resole-block">
                <div className="resole-block-head">
                  <h3 className="resole-step-heading">Step 1: Select repair service</h3>
                </div>

                <motion.div
                  className="resole-service-grid"
                  variants={EDITORIAL_STAGGER_VARIANTS}
                  initial={reducedMotion ? false : 'hidden'}
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                >
                  {baseServices.map((service) => {
                    const isSelected = formData.serviceTier === service.id;
                    return (
                      <motion.button
                        key={service.id}
                        type="button"
                        variants={EDITORIAL_ITEM_VARIANTS}
                        aria-pressed={isSelected}
                        data-selected={isSelected ? 'true' : 'false'}
                        onClick={() => handleSelectBaseService(service.id as RepairTierId)}
                        whileHover={reducedMotion ? undefined : { y: -3 }}
                        whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                        transition={SPRING_TACTILE}
                        className="resole-service-card"
                      >
                        <div className="resole-card-media">
                          <img
                            src={service.imageSrc}
                            alt={service.imageAlt}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="resole-card-img"
                          />
                          <AnimatePresence>
                            {isSelected && (
                              <motion.span
                                key="selected-tag"
                                initial={
                                  reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.92 }
                                }
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={
                                  reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.92 }
                                }
                                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                                className="resole-card-selected-tag"
                              >
                                Selected
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>

                        <div className="resole-card-body">
                          <span className="resole-card-title">{service.name}</span>
                          <span className="resole-card-scope">{service.scope}</span>
                        </div>

                        <div className="resole-card-footer">
                          <span className="resole-card-price tabular">{service.priceDisplay}</span>
                          <AnimatePresence mode="wait" initial={false}>
                            {isSelected ? (
                              <motion.span
                                key="checked"
                                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.65 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.65 }}
                                transition={SPRING_TACTILE}
                                className="resole-card-check"
                                aria-hidden="true"
                              >
                                <Check size={14} strokeWidth={2.4} />
                              </motion.span>
                            ) : (
                              <motion.span
                                key="select-label"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.16 }}
                                className="resole-card-select-chip"
                              >
                                Select
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>
                      </motion.button>
                    );
                  })}
                </motion.div>

                {/* ADD-ON: GUSSET REPLACEMENT (+$40) WITH ATTACHED PHOTO */}
                {gussetAddon && (
                  <EditorialReveal delay={0.12} y={16}>
                    <motion.button
                      type="button"
                      role="switch"
                      aria-checked={formData.includeGusset}
                      data-selected={formData.includeGusset ? 'true' : 'false'}
                      onClick={handleToggleGussetAddon}
                      whileTap={reducedMotion ? undefined : { scale: 0.992 }}
                      transition={SPRING_TACTILE}
                      className="resole-addon-bar"
                    >
                      <div className="resole-addon-thumb">
                        <img
                          src={gussetAddon.imageSrc}
                          alt={gussetAddon.imageAlt}
                          loading="eager"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="resole-addon-img"
                        />
                      </div>

                      <div className="resole-addon-copy">
                        <span className="resole-addon-title">
                          Add-on: {gussetAddon.name}{' '}
                          <span className="tabular">({gussetAddon.priceDisplay})</span>
                        </span>
                        <span className="resole-addon-scope">{gussetAddon.scope}</span>
                      </div>

                      <span
                        className="resole-switch-track"
                        data-checked={formData.includeGusset ? 'true' : 'false'}
                        aria-hidden="true"
                      >
                        <motion.span
                          layout
                          transition={reducedMotion ? { duration: 0.1 } : SPRING_TACTILE}
                          className="resole-switch-thumb"
                        />
                      </span>
                    </motion.button>
                  </EditorialReveal>
                )}
              </div>

              {/* STEP 2: MAIL-IN REPAIR TICKET FORM */}
              <div className="resole-block">
                <div className="resole-block-head">
                  <h3 className="resole-step-heading">Step 2: Mail-in repair ticket</h3>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  {submittedSummary ? (
                    <motion.div
                      key="repair-summary"
                      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.985 }}
                      transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                      aria-live="polite"
                      data-testid="repair-demo-summary"
                      className="demo-summary-box"
                    >
                      <div className="flex items-center gap-2">
                        <Wrench size={16} strokeWidth={1.6} aria-hidden="true" />
                        <h3>Repair ticket summary (demo preview, not sent)</h3>
                      </div>
                      <p className="ink-secondary">
                        No order or repair ticket was sent because no backend endpoint is configured yet.
                      </p>
                      <dl className="m-0 flex flex-col gap-2 text-sm">
                        <div className="flex justify-between gap-4 rule-top-light pt-2">
                          <dt className="ink-muted">Boot model or make</dt>
                          <dd className="m-0 font-medium">{submittedSummary.bootModel}</dd>
                        </div>
                        <div className="flex justify-between gap-4 rule-top-light pt-2">
                          <dt className="ink-muted">Service tier</dt>
                          <dd className="m-0 font-medium">{selectedTierRow.name}</dd>
                        </div>
                        <div className="flex justify-between gap-4 rule-top-light pt-2">
                          <dt className="ink-muted">Gusset Replacement (+$40)</dt>
                          <dd className="m-0 font-medium">
                            {submittedSummary.includeGusset ? 'Included' : 'Not requested'}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 rule-top-light pt-2">
                          <dt className="ink-muted">Size and width</dt>
                          <dd className="m-0 font-medium">{submittedSummary.sizeWidth}</dd>
                        </div>
                        <div className="flex justify-between gap-4 rule-top-light pt-2">
                          <dt className="ink-muted">Contact email</dt>
                          <dd className="m-0 font-medium">{submittedSummary.email}</dd>
                        </div>
                        {submittedSummary.returnNotes.trim() && (
                          <div className="flex justify-between gap-4 rule-top-light pt-2">
                            <dt className="ink-muted">Return notes</dt>
                            <dd className="m-0 font-medium text-right">
                              {submittedSummary.returnNotes.trim()}
                            </dd>
                          </div>
                        )}
                        <div className="flex justify-between gap-4 rule-top-light pt-2">
                          <dt className="ink-muted">Estimated repair total</dt>
                          <dd className="m-0 font-medium tabular">
                            {formatWholeDollars(
                              calculateRepairEstimate(
                                submittedSummary.serviceTier,
                                submittedSummary.includeGusset,
                              ),
                            )}
                          </dd>
                        </div>
                      </dl>
                      <div>
                        <motion.button
                          type="button"
                          onClick={handleReset}
                          whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                          transition={SPRING_TACTILE}
                          className="btn-base btn-outline-light"
                        >
                          Reset ticket
                        </motion.button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      id="resole-ticket-form"
                      key="repair-form"
                      data-endpoint=""
                      noValidate
                      onSubmit={handleSubmit}
                      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                      transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                      className="resole-form"
                    >
                      <AnimatePresence initial={false}>
                        {errorList.length > 0 && (
                          <motion.div
                            key="repair-alert"
                            role="alert"
                            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }}
                            animate={{ opacity: 1, height: 'auto', y: 0 }}
                            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }}
                            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="alert-box">
                              <p className="font-medium">Complete the required fields below.</p>
                              <ul className="m-0 mt-1 pl-5">
                                {errorList.map((msg) => (
                                  <li key={msg}>{msg}</li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="resole-form-row">
                        <div className="field-group">
                          <label htmlFor="repair-model" className="field-label">
                            Boot model or make
                          </label>
                          <input
                            ref={bootModelInputRef}
                            id="repair-model"
                            type="text"
                            required
                            value={formData.bootModel}
                            aria-invalid={Boolean(errors.bootModel)}
                            aria-describedby={errors.bootModel ? 'repair-model-help' : undefined}
                            placeholder="BuilderPro 10″ or PNW make"
                            onFocus={() => setActiveStep(2)}
                            onBlur={() => handleBlur('bootModel')}
                            onChange={(e) => updateField('bootModel', e.target.value)}
                            className="field-input resole-field-surface"
                          />
                          {errors.bootModel && (
                            <span id="repair-model-help" className="field-helper-slot field-error-text">
                              {errors.bootModel}
                            </span>
                          )}
                        </div>

                        <div className="field-group">
                          <label htmlFor="repair-size" className="field-label">
                            Size &amp; width
                          </label>
                          <input
                            id="repair-size"
                            type="text"
                            required
                            value={formData.sizeWidth}
                            aria-invalid={Boolean(errors.sizeWidth)}
                            aria-describedby={errors.sizeWidth ? 'repair-size-help' : undefined}
                            placeholder="10.5 EE"
                            onFocus={() => setActiveStep(2)}
                            onBlur={() => handleBlur('sizeWidth')}
                            onChange={(e) => updateField('sizeWidth', e.target.value)}
                            className="field-input resole-field-surface"
                          />
                          {errors.sizeWidth && (
                            <span id="repair-size-help" className="field-helper-slot field-error-text">
                              {errors.sizeWidth}
                            </span>
                          )}
                        </div>

                        <div className="field-group">
                          <label htmlFor="repair-tier" className="field-label">
                            Service tier
                          </label>
                          <select
                            id="repair-tier"
                            value={formData.serviceTier}
                            onFocus={() => setActiveStep(2)}
                            onChange={(e) =>
                              updateField('serviceTier', e.target.value as RepairTierId)
                            }
                            className="field-select resole-field-surface"
                          >
                            {baseServices.map((r) => (
                              <option key={r.id} value={r.id}>
                                {r.name} ({r.priceDisplay})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="field-group">
                          <label htmlFor="repair-email" className="field-label">
                            Email address
                          </label>
                          <input
                            id="repair-email"
                            type="email"
                            required
                            value={formData.email}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'repair-email-help' : undefined}
                            placeholder="owner@example.com"
                            onFocus={() => setActiveStep(2)}
                            onBlur={() => handleBlur('email')}
                            onChange={(e) => updateField('email', e.target.value)}
                            className="field-input resole-field-surface"
                          />
                          {errors.email && (
                            <span id="repair-email-help" className="field-helper-slot field-error-text">
                              {errors.email}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="field-group">
                        <label htmlFor="repair-notes" className="field-label">
                          Return notes (optional)
                        </label>
                        <textarea
                          ref={returnNotesInputRef}
                          id="repair-notes"
                          value={formData.returnNotes}
                          placeholder="Sole preference, heel pitch, or specific instructions..."
                          onFocus={() => setActiveStep(3)}
                          onChange={(e) => updateField('returnNotes', e.target.value)}
                          className="field-textarea resole-field-surface"
                        />
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* RIGHT STICKY COLUMN: CRAFT FILM + LIVE REPAIR TICKET SUMMARY */}
            <aside className="resole-side-col" aria-label="Craft showcase and repair estimate">
              <div className="resole-side-sticky">
                <RepairCraftFilm />

                <EditorialReveal delay={0.14} y={20}>
                  <div className="resole-summary-card">
                    <h3 className="resole-summary-title">Mail-in repair ticket</h3>

                    <dl className="resole-summary-list">
                      <div className="resole-summary-row">
                        <dt>Service:</dt>
                        <dd className="tabular font-medium">
                          <AnimatedInlineValue
                            valueKey={`${selectedTierRow.id}-${selectedTierRow.price}`}
                          >
                            {selectedTierRow.name} — {selectedTierRow.priceDisplay}
                          </AnimatedInlineValue>
                        </dd>
                      </div>

                      <AnimatePresence initial={false}>
                        {formData.includeGusset && gussetAddon && (
                          <motion.div
                            key="summary-gusset-row"
                            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="resole-summary-row pt-1">
                              <dt>Add-on:</dt>
                              <dd className="tabular font-medium">
                                {gussetAddon.name} ({gussetAddon.priceDisplay})
                              </dd>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="resole-summary-row">
                        <dt>Model:</dt>
                        <dd className={hasModelInput ? 'font-medium' : 'ink-muted'}>
                          {modelPreviewLabel}
                        </dd>
                      </div>

                      <div className="resole-summary-row">
                        <dt>Estimated turnaround:</dt>
                        <dd className="tabular font-medium">
                          <AnimatedInlineValue valueKey={selectedTierRow.turnaround}>
                            {selectedTierRow.turnaround}
                          </AnimatedInlineValue>
                        </dd>
                      </div>
                    </dl>

                    <div className="resole-summary-total">
                      <span className="resole-summary-total-label">Estimated total:</span>
                      <span
                        aria-live="polite"
                        data-testid="repair-estimate-total"
                        className="resole-summary-total-value tabular"
                      >
                        <AnimatedDollars amount={estimatedTotal} />
                      </span>
                    </div>

                    {submittedSummary ? (
                      <motion.button
                        type="button"
                        onClick={handleReset}
                        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                        transition={SPRING_TACTILE}
                        className="resole-submit-btn"
                      >
                        <span className="resole-submit-primary">
                          <span>Start another repair ticket</span>
                          <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className="resole-submit-sub">
                          Demo preview active in step 2
                        </span>
                      </motion.button>
                    ) : (
                      <motion.button
                        type="submit"
                        form="resole-ticket-form"
                        whileTap={reducedMotion ? undefined : { scale: 0.975 }}
                        transition={SPRING_TACTILE}
                        className="resole-submit-btn btn-arrow-link"
                      >
                        <span className="resole-submit-primary">
                          <span>Request repair ticket</span>
                          <ArrowRight
                            size={16}
                            strokeWidth={1.75}
                            aria-hidden="true"
                            className="btn-arrow-right"
                          />
                        </span>
                        <span className="resole-submit-sub">
                          Free inbound shipping instructions provided
                        </span>
                      </motion.button>
                    )}

                    <div className="resole-summary-footer">
                      <motion.a
                        href="#builds"
                        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                        transition={SPRING_TACTILE}
                        className="resole-back-link"
                      >
                        <ArrowLeft
                          size={15}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="resole-back-arrow"
                        />
                        <span>Back to 2.0 Builds</span>
                      </motion.a>

                      <p className="resole-provenance">
                        <span>Official Vibram Soles</span>
                        <span aria-hidden="true">·</span>
                        <span>270° Lock-Stitch</span>
                        <span aria-hidden="true">·</span>
                        <span>Handcrafted in the PNW</span>
                      </p>
                    </div>
                  </div>
                </EditorialReveal>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
