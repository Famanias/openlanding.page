'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import {
  CAPABILITY_LEDGER,
  UNIT_SPEC_PROFILES,
  type UnitModelId,
} from '../lib/fleet-data';
import { TickSparkline } from './TickSparkline';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CapabilityLedger() {
  const [selectedModel, setSelectedModel] = useState<UnitModelId>('m4');

  const activeSpec =
    UNIT_SPEC_PROFILES.find((item) => item.id === selectedModel) ??
    UNIT_SPEC_PROFILES[0];

  return (
    <section id="fleet" className="bg-white py-20 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-6">
        {/* Centered Editorial Eyebrow & Serif H2 */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs font-medium text-[#1D5BBF] tracking-wide mb-3">
            Field Capabilities
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.025em] leading-[1.1] text-balance">
            <span className="block text-[#111827]">
              Precision sensing across
            </span>
            <span className="block text-[#5B6E87]">
              every kilometer of infrastructure.
            </span>
          </h2>
        </motion.div>

        {/* 3-Column Bordered Ledger */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 border border-[#E5E9F0] rounded-2xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[#E5E9F0] bg-white">
          {CAPABILITY_LEDGER.map((cap, index) => (
            <motion.article
              key={cap.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: EDITORIAL_EASE,
              }}
              className="p-7 sm:p-9 flex flex-col justify-between bg-white"
            >
              <div>
                {/* Upper Telemetry Tick-Bar Graphic */}
                <div className="pb-6 mb-6 border-b border-[#E5E9F0]">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B] mb-4 tabular-nums">
                    <span>{cap.index}</span>
                    <span className="text-[#132D54] font-medium">
                      {cap.metric}
                    </span>
                  </div>
                  <TickSparkline
                    values={cap.ticks}
                    height={56}
                    accentIndices={cap.accentIndices}
                    variant="cobalt"
                    ariaLabel={`${cap.title} telemetry distribution`}
                  />
                </div>

                <h3 className="font-serif text-2xl font-normal tracking-[-0.015em] text-[#111827] leading-snug">
                  {cap.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#475569]">
                  {cap.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Interactive Hardware Specifications Ledger (id="specs") */}
        <div
          id="specs"
          className="mt-16 pt-14 border-t border-[#E5E9F0] scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#1D5BBF] tracking-wide mb-2">
                Platform Architecture
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#111827]">
                Field-verified hardware specifications
              </h3>
            </div>

            {/* Interactive Model Switcher */}
            <div
              role="tablist"
              aria-label="Cairn hardware models"
              className="inline-flex items-center p-1 rounded-full bg-[#F7F9FC] border border-[#E5E9F0] self-start lg:self-auto"
            >
              {UNIT_SPEC_PROFILES.map((model) => {
                const isActive = model.id === selectedModel;
                return (
                  <button
                    key={model.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedModel(model.id)}
                    className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF] ${
                      isActive
                        ? 'text-white'
                        : 'text-[#475569] hover:text-[#132D54]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-spec-tab"
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 bg-[#132D54] rounded-full"
                      />
                    )}
                    <span className="relative z-10">{model.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpec.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl border border-[#E5E9F0] bg-[#F7F9FC] p-6 sm:p-8"
            >
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-[#254D85] mb-2">
                    {activeSpec.category}
                  </p>
                  <h4 className="font-serif text-2xl sm:text-[28px] font-normal text-[#111827] tracking-[-0.02em]">
                    {activeSpec.name}
                  </h4>
                  <p className="mt-3 text-sm sm:text-[15px] leading-[1.6] text-[#475569]">
                    {activeSpec.tagline}
                  </p>
                </div>

                <ul className="mt-6 pt-5 border-t border-[#E5E9F0] space-y-2.5">
                  {activeSpec.sensors.map((sensor) => (
                    <li
                      key={sensor}
                      className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                    >
                      <Check
                        className="w-4 h-4 text-[#1D5BBF] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{sensor}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeSpec.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-white rounded-xl border border-[#E5E9F0] p-5 flex flex-col justify-between"
                  >
                    <span className="text-xs font-medium text-[#64748B]">
                      {metric.label}
                    </span>
                    <span className="mt-3 font-mono text-base sm:text-lg font-medium text-[#132D54] tabular-nums">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
