'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import {
  BillingCadence,
  CrmPlatform,
  PRICING_TIERS,
  TIDEWELL_SPRINGS,
  calculateRoiMetrics,
  formatCurrency,
  getAnnualSavingsForTier,
  getTierDisplayPrice,
  validateBookingForm,
} from '../../lib/tidewell';
import {
  CheckBoxMark,
  EyebrowPill,
  HalftoneDivider,
  PrimaryPillAction,
  PrintImage,
  RevealSection,
} from './TidewellVisuals';
import {
  KineticCard,
  KineticText,
  MaskedWordHeading,
  ParallaxBackdrop,
  SlidingPillGroup,
  StaggerGroup,
} from './MotionPrimitives';

const BOOKING_DAYS = ['Tue 10', 'Wed 11', 'Thu 12'];
const BOOKING_TIMES = ['10:00 AM', '1:30 PM', '4:00 PM'];
const BOOKING_CRMS: CrmPlatform[] = ['HubSpot', 'Salesforce', 'Pipedrive'];

function useTweenNumber(target: number, duration = 260) {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.requestAnimationFrame(() => {
        currentRef.current = target;
        setDisplay(target);
      });
      return () => window.cancelAnimationFrame(id);
    }

    const from = currentRef.current;
    if (from === target) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const nextVal = Math.round(from + (target - from) * eased);
      currentRef.current = nextVal;
      setDisplay(nextVal);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  return display;
}

export function PricingAndBookingSection() {
  const [cadence, setCadence] = useState<BillingCadence>('monthly');

  // ROI Calculator state
  const [leadsPerMonth, setLeadsPerMonth] = useState(320);
  const [closeRatePct, setCloseRatePct] = useState(14);
  const [avgDealSize, setAvgDealSize] = useState(12500);

  const roi = calculateRoiMetrics({ leadsPerMonth, closeRatePct, avgDealSize });
  const tweenPipeline = useTweenNumber(roi.monthlyPipelineRecovered);
  const tweenHours = useTweenNumber(roi.repHoursReturnedPerMonth);
  const tweenAnnualRoi = useTweenNumber(roi.projectedAnnualRoiPct);

  // Copy email state
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Inline booking widget state
  const [selectedDay, setSelectedDay] = useState(BOOKING_DAYS[0]);
  const [selectedTime, setSelectedTime] = useState(BOOKING_TIMES[1]);
  const [selectedCrm, setSelectedCrm] = useState<CrmPlatform>('HubSpot');
  const [workEmail, setWorkEmail] = useState('');
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText('hello@tidewell.co');
      }
    } catch {
      // Clipboard fallback still confirms interaction gracefully
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2600);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm({
      day: selectedDay,
      time: selectedTime,
      email: workEmail,
      crm: selectedCrm,
    });
    if (!validation.valid) {
      setBookingError(validation.error || 'Please check your booking details.');
      return;
    }
    setBookingError(null);
    setBookingConfirmed(true);
  };

  return (
    <>
      {/* 7. Pricing (3 Retainer Tiers + Interactive Animated ROI Calculator) */}
      <RevealSection
        id="pricing"
        className="mx-auto max-w-[var(--container)] px-4 py-14 sm:px-6 md:py-16"
      >
        <div className="mx-auto max-w-[600px] text-center">
          <KineticText delay={0.02} y={10}>
            <EyebrowPill>RETAINERS</EyebrowPill>
          </KineticText>
          <MaskedWordHeading
            text="Clear retainers. Less than one ops hire."
            as="h2"
            className="section-heading mt-3.5 text-[var(--ink)]"
          />
          <KineticText delay={0.12} y={12}>
            <p className="mt-2.5 text-[15px] leading-[23px] text-[var(--ink-soft)]">
              No lock-ins or setup fees. Switch tiers or pause any cycle.
            </p>
          </KineticText>

          {/* Centered Monthly / Quarterly Spring Sliding Toggle */}
          <KineticText delay={0.18} y={10} className="mt-7 flex justify-center">
            <SlidingPillGroup<BillingCadence>
              layoutId="pricing-cadence-pill"
              ariaLabel="Billing cadence"
              value={cadence}
              onChange={setCadence}
              options={[
                { value: 'monthly', label: 'Monthly' },
                { value: 'quarterly', label: 'Quarterly', badge: 'Save ~12%' },
              ]}
            />
          </KineticText>
        </div>

        {/* 3 Retainer Cards */}
        <StaggerGroup
          stagger={0.085}
          className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {PRICING_TIERS.map((tier) => {
            const price = getTierDisplayPrice(tier, cadence);
            const annualSavings = getAnnualSavingsForTier(tier);

            return (
              <KineticCard
                key={tier.id}
                data-testid={`pricing-tier-${tier.id}`}
                liftY={tier.featured ? -8 : -6}
                className={`flex flex-col justify-between rounded-[20px] border p-7 transition-colors duration-200 ${
                  tier.featured
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper-hero)]'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--line-strong)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`text-[22px] font-semibold tracking-[-0.015em] ${
                        tier.featured ? 'text-[var(--paper-hero)]' : 'text-[var(--ink)]'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="font-data rounded-full border border-[rgba(232,178,122,0.45)] bg-[rgba(232,178,122,0.18)] px-3 py-1 text-[11px] font-medium tracking-[0.06em] text-[var(--accent-bright)]">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2.5 text-[15px] leading-[23px] ${
                      tier.featured
                        ? 'text-[rgba(246,238,219,0.78)]'
                        : 'text-[var(--ink-soft)]'
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2 border-b border-current/15 pb-6">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={`${tier.id}-${cadence}`}
                        data-testid={`price-value-${tier.id}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={TIDEWELL_SPRINGS.snappy}
                        className="font-editorial inline-block tabular-nums text-[44px] font-medium leading-none tracking-[-0.03em]"
                      >
                        {formatCurrency(price)}
                      </motion.span>
                    </AnimatePresence>
                    <span
                      className={`font-data text-[12px] ${
                        tier.featured
                          ? 'text-[rgba(246,238,219,0.7)]'
                          : 'text-[var(--ink-soft)]'
                      }`}
                    >
                      / month
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {cadence === 'quarterly' && (
                      <motion.p
                        initial={{ opacity: 0, y: -4, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, y: -4, height: 0 }}
                        transition={TIDEWELL_SPRINGS.snappy}
                        className={`font-data mt-3 overflow-hidden text-[11px] ${
                          tier.featured
                            ? 'text-[var(--accent-bright)]'
                            : 'text-[var(--ink-mid)]'
                        }`}
                      >
                        Billed quarterly · saves {formatCurrency(annualSavings)}/yr
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <ul className="mt-5 flex flex-col gap-3 text-[14px]">
                    {tier.features.map((feat) => (
                      <li key={feat} className="group/item flex items-start gap-2.5">
                        <CheckBoxMark inverted={tier.featured} />
                        <span
                          className={
                            tier.featured
                              ? 'text-[rgba(246,238,219,0.92)]'
                              : 'text-[var(--ink-mid)]'
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  {tier.featured ? (
                    <PrimaryPillAction
                      href="#book"
                      inverted
                      className="w-full justify-between"
                    >
                      {tier.ctaLabel}
                    </PrimaryPillAction>
                  ) : (
                    <motion.a
                      href="#book"
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.97 }}
                      transition={TIDEWELL_SPRINGS.snappy}
                      className="inline-flex h-[44px] w-full items-center justify-center rounded-[10px] border border-[var(--line-strong)] px-5 text-[14px] font-medium text-[var(--ink)] transition-colors duration-150 hover:border-[var(--ink)] hover:bg-[rgba(31,61,43,0.06)]"
                    >
                      {tier.ctaLabel}
                    </motion.a>
                  )}
                </div>
              </KineticCard>
            );
          })}
        </StaggerGroup>

        {/* Interactive CRM Leak & ROI Calculator */}
        <motion.div
          data-testid="roi-calculator"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={TIDEWELL_SPRINGS.expressive}
          className="mt-8 grid grid-cols-1 gap-6 rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-6 md:grid-cols-12 md:p-8"
        >
          {/* Sliders Column */}
          <div className="flex flex-col justify-between md:col-span-6">
            <div>
              <EyebrowPill>CRM LEAK &amp; ROI CALCULATOR</EyebrowPill>
              <h3 className="font-editorial mt-3 text-[28px] font-medium leading-[1.18] tracking-[-0.02em] text-[var(--ink)]">
                See what sloppy data costs each month.
              </h3>
              <p className="mt-2 text-[14px] leading-[22px] text-[var(--ink-soft)]">
                Conservative estimate from faster routing, cleaner follow-ups,
                and zero duplicate splits.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-6">
              {/* Slider 1: Leads / month */}
              <div>
                <div className="mb-2 flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="roi-leads-slider"
                    className="text-[14px] font-medium text-[var(--ink)]"
                  >
                    Leads / month
                  </label>
                  <span
                    data-testid="roi-leads-readout"
                    className="font-data text-[14px] font-medium text-[var(--ink)]"
                  >
                    {leadsPerMonth.toLocaleString('en-US')}
                  </span>
                </div>
                <input
                  id="roi-leads-slider"
                  type="range"
                  min={60}
                  max={1500}
                  step={20}
                  value={leadsPerMonth}
                  onChange={(e) => setLeadsPerMonth(Number(e.target.value))}
                  className="tidewell-range"
                />
              </div>

              {/* Slider 2: Current close rate % */}
              <div>
                <div className="mb-2 flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="roi-close-slider"
                    className="text-[14px] font-medium text-[var(--ink)]"
                  >
                    Current close rate
                  </label>
                  <span
                    data-testid="roi-close-readout"
                    className="font-data text-[14px] font-medium text-[var(--ink)]"
                  >
                    {closeRatePct}%
                  </span>
                </div>
                <input
                  id="roi-close-slider"
                  type="range"
                  min={5}
                  max={38}
                  step={1}
                  value={closeRatePct}
                  onChange={(e) => setCloseRatePct(Number(e.target.value))}
                  className="tidewell-range"
                />
              </div>

              {/* Slider 3: Average deal size $ */}
              <div>
                <div className="mb-2 flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="roi-deal-slider"
                    className="text-[14px] font-medium text-[var(--ink)]"
                  >
                    Average deal size
                  </label>
                  <span
                    data-testid="roi-deal-readout"
                    className="font-data text-[14px] font-medium text-[var(--ink)]"
                  >
                    {formatCurrency(avgDealSize)}
                  </span>
                </div>
                <input
                  id="roi-deal-slider"
                  type="range"
                  min={2000}
                  max={60000}
                  step={500}
                  value={avgDealSize}
                  onChange={(e) => setAvgDealSize(Number(e.target.value))}
                  className="tidewell-range"
                />
              </div>
            </div>
          </div>

          {/* Inverted Deep-Forest Output Panel */}
          <div className="flex flex-col justify-between rounded-[16px] bg-[var(--ink)] p-6 text-[var(--paper-hero)] md:col-span-6">
            <div>
              <div className="font-data text-[11px] uppercase tracking-[0.06em] text-[var(--accent-bright)]">
                PROJECTED RECOVERY WITH TIDEWELL
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 border-b border-[rgba(246,238,219,0.16)] pb-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <div className="text-[13px] text-[rgba(246,238,219,0.74)]">
                    Estimated Monthly Pipeline Recovered
                  </div>
                  <div
                    data-testid="roi-pipeline-output"
                    className="font-editorial tabular-nums mt-1 text-[42px] font-medium leading-none tracking-[-0.03em] text-[var(--paper-hero)]"
                  >
                    {formatCurrency(tweenPipeline)}
                  </div>
                </div>

                <div>
                  <div className="text-[13px] text-[rgba(246,238,219,0.74)]">
                    Rep Hours Returned / Month
                  </div>
                  <div
                    data-testid="roi-hours-output"
                    className="font-data mt-1 text-[26px] font-medium leading-none text-[var(--paper-hero)]"
                  >
                    {tweenHours} hrs
                  </div>
                </div>

                <div>
                  <div className="text-[13px] text-[rgba(246,238,219,0.74)]">
                    Projected Annual ROI
                  </div>
                  <div
                    data-testid="roi-annual-output"
                    className="font-data mt-1 text-[26px] font-medium leading-none text-[var(--accent-bright)]"
                  >
                    {tweenAnnualRoi}%
                  </div>
                </div>
              </div>

              {/* Compact 5-bar solid + mist-fade comparison chart */}
              <div className="mt-5">
                <div className="mb-3 flex items-center justify-between font-data text-[11px] text-[rgba(246,238,219,0.72)]">
                  <span>5-MONTH RECOVERED TRAJECTORY</span>
                  <span>BASE + RECOVERED</span>
                </div>
                <div className="flex h-[96px] items-end justify-between gap-3">
                  {roi.comparisonBars.map((bar) => (
                    <motion.div
                      key={bar.label}
                      whileHover={{ y: -4 }}
                      transition={TIDEWELL_SPRINGS.snappy}
                      className="flex flex-1 cursor-default flex-col items-center gap-1.5"
                    >
                      <div className="flex h-[74px] w-full max-w-[34px] flex-col justify-end gap-[5px]">
                        <motion.span
                          className="block w-full rounded-t-[6px] rounded-b-[2px]"
                          animate={{ height: Math.round(bar.gainHeight * 0.72) }}
                          transition={TIDEWELL_SPRINGS.snappy}
                          style={{
                            background:
                              'linear-gradient(180deg, rgba(240,194,135,0.12) 0%, #F0C287 100%)',
                          }}
                        />
                        <motion.span
                          className="block w-full rounded-[6px] bg-[rgba(246,238,219,0.88)]"
                          animate={{ height: Math.round(bar.baseHeight * 0.72) }}
                          transition={TIDEWELL_SPRINGS.snappy}
                        />
                      </div>
                      <span className="font-data text-[10px] text-[rgba(246,238,219,0.74)]">
                        {bar.label}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </RevealSection>

      <HalftoneDivider />

      {/* 8. Final CTA Over ./footer-bg.jpg + Inline Booking Widget */}
      <RevealSection
        id="book"
        className="mx-auto max-w-[var(--container)] px-4 py-14 sm:px-6 md:py-16"
      >
        <div className="relative overflow-hidden rounded-[20px] border border-[var(--line)] px-4 py-8 sm:px-8 sm:py-12 md:py-14">
          {/* Full-bleed ./footer-bg.jpg background with smooth bounded scroll parallax */}
          <ParallaxBackdrop parallaxPx={22} className="z-0">
            <PrintImage
              src="/templates/tidewell/footer-bg_1b49b61c.jpg"
              alt="Risograph landscape of lined deep forest hills under a warm peach-gold horizon and cream sky"
              sizes="(max-width: 1440px) 100vw, 1440px"
              objectPosition="center bottom"
              fallbackLabel="Rolling Valley Print"
            />
          </ParallaxBackdrop>

          {/* Floating Centered Cream Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={TIDEWELL_SPRINGS.expressive}
            className="relative z-10 mx-auto max-w-[1160px] rounded-[20px] border border-[var(--line)] bg-[var(--paper-hero)] p-6 sm:p-8 md:p-10"
          >
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
              {/* Left Column */}
              <div className="md:col-span-5">
                <KineticText delay={0.04} y={10}>
                  <EyebrowPill>20-MINUTE CRM AUDIT</EyebrowPill>
                </KineticText>
                <MaskedWordHeading
                  text="Ready to like your CRM again?"
                  as="h2"
                  className="section-heading mt-3.5 text-[var(--ink)]"
                />
                <KineticText delay={0.14} y={12}>
                  <p className="mt-2.5 text-[15px] leading-[23px] text-[var(--ink-soft)]">
                    Share your messiest view for 20 minutes. Leave with three
                    quick wins and an honest take.
                  </p>
                </KineticText>

                <KineticText delay={0.2} y={10} className="mt-6">
                  <div className="font-data mb-2 text-[11px] uppercase tracking-[0.06em] text-[var(--ink-soft)]">
                    PREFER EMAIL?
                  </div>
                  <motion.button
                    type="button"
                    onClick={handleCopyEmail}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    transition={TIDEWELL_SPRINGS.snappy}
                    className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[var(--ink)] px-4 py-2.5 font-data text-[13px] font-medium text-[var(--paper-hero)] transition-colors hover:bg-[var(--ink-deep)]"
                  >
                    <span>hello@tidewell.co</span>
                    <AnimatePresence mode="wait" initial={false}>
                      {copiedEmail ? (
                        <motion.span
                          key="copied"
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                          transition={TIDEWELL_SPRINGS.snappy}
                          className="inline-flex"
                        >
                          <Check className="h-3.5 w-3.5 text-[var(--accent-bright)]" aria-hidden="true" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                          transition={TIDEWELL_SPRINGS.snappy}
                          className="inline-flex"
                        >
                          <Copy className="h-3.5 w-3.5 text-[var(--accent-bright)]" aria-hidden="true" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                  <div
                    aria-live="polite"
                    className="font-data mt-2 min-h-[18px] text-[11px] text-[var(--ink-mid)]"
                  >
                    <AnimatePresence>
                      {copiedEmail && (
                        <motion.span
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={TIDEWELL_SPRINGS.snappy}
                          className="inline-block"
                        >
                          Copied hello@tidewell.co to your clipboard.
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </KineticText>
              </div>

              {/* Right Column: Interactive Booking Widget */}
              <div className="rounded-[16px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 md:col-span-7">
                <AnimatePresence mode="wait" initial={false}>
                  {bookingConfirmed ? (
                    <motion.div
                      key="booking-confirmed"
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.98 }}
                      transition={TIDEWELL_SPRINGS.expressive}
                      aria-live="polite"
                      data-testid="booking-confirmation"
                      className="flex flex-col items-start py-4"
                    >
                      <EyebrowPill>SLOT HELD</EyebrowPill>
                      <h3 className="font-editorial mt-4 text-[28px] font-medium leading-[1.18] text-[var(--ink)]">
                        You&apos;re on the calendar for {selectedDay} at {selectedTime}.
                      </h3>
                      <p className="mt-3 text-[15px] leading-[23px] text-[var(--ink-soft)]">
                        Invite sent to{' '}
                        <span className="font-medium text-[var(--ink)]">
                          {workEmail.trim()}
                        </span>{' '}
                        with a quick{' '}
                        <span className="font-medium text-[var(--ink)]">
                          {selectedCrm}
                        </span>{' '}
                        checklist. Don&apos;t tidy up beforehand — we like seeing
                        the real thing.
                      </p>
                      <motion.button
                        type="button"
                        whileHover={{ y: -1.5 }}
                        whileTap={{ scale: 0.97 }}
                        transition={TIDEWELL_SPRINGS.snappy}
                        onClick={() => {
                          setBookingConfirmed(false);
                          setBookingError(null);
                        }}
                        className="mt-6 cursor-pointer rounded-[10px] border border-[var(--line-strong)] px-4 py-2 text-[13px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] hover:bg-[rgba(31,61,43,0.06)]"
                      >
                        Pick a different time
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="booking-form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={TIDEWELL_SPRINGS.snappy}
                      onSubmit={handleBookingSubmit}
                      noValidate
                    >
                      {/* Day Chips */}
                      <div>
                        <span className="font-data block text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink-soft)]">
                          1. Pick a day
                        </span>
                        <SlidingPillGroup
                          layoutId="booking-day-pill"
                          ariaLabel="Pick a day"
                          variant="grid3"
                          value={selectedDay}
                          onChange={setSelectedDay}
                          options={BOOKING_DAYS.map((day) => ({
                            value: day,
                            label: day,
                          }))}
                          className="mt-2"
                        />
                      </div>

                      {/* Time Chips */}
                      <div className="mt-4">
                        <span className="font-data block text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink-soft)]">
                          2. Pick a time (ET)
                        </span>
                        <SlidingPillGroup
                          layoutId="booking-time-pill"
                          ariaLabel="Pick a time"
                          variant="grid3"
                          value={selectedTime}
                          onChange={setSelectedTime}
                          options={BOOKING_TIMES.map((time) => ({
                            value: time,
                            label: time,
                          }))}
                          className="font-data mt-2"
                        />
                      </div>

                      {/* CRM Selector */}
                      <div className="mt-4">
                        <span className="font-data block text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink-soft)]">
                          3. Which CRM are we rescuing?
                        </span>
                        <SlidingPillGroup<CrmPlatform>
                          layoutId="booking-crm-pill"
                          ariaLabel="Which CRM are we rescuing?"
                          variant="chips"
                          value={selectedCrm}
                          onChange={setSelectedCrm}
                          options={BOOKING_CRMS.map((crm) => ({
                            value: crm,
                            label: crm,
                          }))}
                          className="mt-2"
                        />
                      </div>

                      {/* Work Email Input */}
                      <div className="mt-4">
                        <label
                          htmlFor="booking-work-email"
                          className="font-data block text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink-soft)]"
                        >
                          4. Work email
                        </label>
                        <input
                          id="booking-work-email"
                          type="email"
                          autoComplete="email"
                          placeholder="maya@northwoodlabs.co"
                          value={workEmail}
                          onChange={(e) => {
                            setWorkEmail(e.target.value);
                            if (bookingError) setBookingError(null);
                          }}
                          className="mt-2 h-[44px] w-full rounded-[10px] border border-[var(--line-strong)] bg-[var(--paper-hero)] px-3.5 text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-soft)]/70 transition-colors focus:border-[var(--ink)] focus:outline-none"
                        />
                      </div>

                      <AnimatePresence>
                        {bookingError && (
                          <motion.p
                            role="alert"
                            aria-live="polite"
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={TIDEWELL_SPRINGS.snappy}
                            className="mt-2.5 text-[13px] font-medium text-[#7C2D12]"
                          >
                            {bookingError}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      <div className="mt-5">
                        <PrimaryPillAction
                          type="submit"
                          icon="right"
                          className="w-full justify-between"
                        >
                          Reserve 20-min audit
                        </PrimaryPillAction>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </RevealSection>
    </>
  );
}

