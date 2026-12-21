'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ShieldCheck } from 'lucide-react';
import { COMMISSIONING_STEPS } from '../lib/fleet-data';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CommissioningStepper() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeStep = COMMISSIONING_STEPS[activeIndex] ?? COMMISSIONING_STEPS[0];
  const progressFraction = (activeIndex + 1) / COMMISSIONING_STEPS.length;

  return (
    <section
      id="safety"
      className="bg-[#F7F9FC] py-20 sm:py-24 border-t border-[#E5E9F0] scroll-mt-16"
    >
      <div className="max-w-[1320px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div>
            <p className="text-xs font-medium text-[#1D5BBF] tracking-wide mb-3">
              Commissioning &amp; Safety Architecture
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.025em] leading-[1.1] text-balance">
              <span className="block text-[#111827]">
                From site survey to live SCADA
              </span>
              <span className="block text-[#5B6E87]">
                in fourteen operational days.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.6] text-[#475569] max-w-[44ch]">
            Every deployment follows a verifiable four-stage safety protocol
            with dual-channel hardware interlocks and explicit operator
            sign-off.
          </p>
        </motion.div>

        {/* Animated Horizontal Hairline Rule */}
        <div className="mt-12 relative">
          <div
            aria-hidden="true"
            className="hidden lg:block h-px w-full bg-[#DCE3EE] relative mb-6 overflow-hidden"
          >
            <motion.div
              className="h-full w-full bg-[#1D5BBF] origin-left"
              initial={{ scaleX: 0.25 }}
              animate={{ scaleX: progressFraction }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            />
          </div>

          {/* 4-Column Horizontal Step Rail */}
          <div
            role="tablist"
            aria-label="Four-step commissioning process"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {COMMISSIONING_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              const isComplete = index < activeIndex;

              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`relative text-left rounded-2xl p-6 border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF] ${
                    isActive
                      ? 'bg-white border-[#1D5BBF] shadow-sm'
                      : 'bg-white/70 border-[#E5E9F0] hover:bg-white hover:border-[#CBD5E1]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-commissioning-step"
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="absolute inset-x-5 top-0 h-[3px] rounded-b-full bg-[#1D5BBF]"
                    />
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-medium tabular-nums ${
                        isActive || isComplete
                          ? 'text-[#1D5BBF]'
                          : 'text-[#64748B]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                      {step.window}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-normal text-[#111827] tracking-[-0.015em]">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.6] text-[#475569]">
                    {step.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Step Safety Guarantees & Deliverables Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="mt-6 bg-white rounded-2xl border border-[#E5E9F0] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-mono font-medium text-[#132D54]">
                    STAGE {activeStep.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStep.window}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#1D5BBF] font-medium">
                    {activeStep.deliverable}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-3">
                  <ShieldCheck
                    className="w-5 h-5 text-[#132D54] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-[#111827]">
                      Human-in-the-Loop Safety Guarantee
                    </h4>
                    <p className="mt-1.5 text-sm sm:text-[15px] leading-[1.65] text-[#475569]">
                      {activeStep.safetyGuarantee}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-[#E5E9F0] lg:pl-7">
                <p className="text-xs font-medium text-[#64748B] mb-3">
                  Verification checklist
                </p>
                <ul className="space-y-2.5">
                  {activeStep.checks.map((check) => (
                    <li
                      key={check}
                      className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                    >
                      <Check
                        className="w-4 h-4 text-[#1D5BBF] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
