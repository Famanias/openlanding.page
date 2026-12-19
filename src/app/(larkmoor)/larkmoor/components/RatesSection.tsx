'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BOOKING_FORMATS,
  BookingFormatId,
  HOLD_CALENDAR,
  HoldMonthId,
} from '../lib/larkmoor-data';
import { ContourRule, Reveal } from './Reveal';

interface RatesSectionProps {
  selectedFormat: BookingFormatId;
  selectedDate: string;
  onSelectFormat: (formatId: BookingFormatId) => void;
  onSelectDate: (isoDate: string) => void;
}

export function RatesSection({
  selectedFormat,
  selectedDate,
  onSelectFormat,
  onSelectDate,
}: RatesSectionProps) {
  const [month, setMonth] = useState<HoldMonthId>('may');
  const dates = HOLD_CALENDAR[month];

  return (
    <section
      id="rates"
      aria-labelledby="rates-heading"
      className="bg-[#FDFCF8] text-[#12231B] py-20 sm:py-24 lg:py-32 border-y border-[#D7D2C4]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 lg:pr-24">
        <ContourRule tone="light" className="mb-10 sm:mb-12" />

        <Reveal className="mb-12 sm:mb-16 max-w-2xl">
          <p className="font-mono-telemetry mb-3 text-[11px] sm:text-[12px] text-[#7C5A14]">
            RATES &amp; OPEN DATES
          </p>
          <h2 id="rates-heading" className="larkmoor-h2 text-[#12231B]">
            Clear rates. Live hold calendar.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          {/* Left: 3 Interactive Rate Buttons */}
          <Reveal delayMs={70}>
            <div className="divide-y divide-[#D7D2C4] border-y border-[#D7D2C4]">
              {BOOKING_FORMATS.map((item) => {
                const isActive = selectedFormat === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-active={isActive ? 'true' : 'false'}
                    onClick={() => onSelectFormat(item.id)}
                    aria-label={`${item.title}, ${item.rateDetail}, ${item.rateLabel}. Select and go to inquiry form`}
                    className={`larkmoor-rate-row group flex w-full items-center justify-between gap-4 py-6 pl-4 pr-2 text-left cursor-pointer ${
                      isActive ? 'bg-[#F5F2EA]/75' : 'hover:bg-[#F5F2EA]/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block font-display text-[26px] sm:text-[30px] leading-tight font-medium text-[#12231B]">
                        {item.title}
                      </span>
                      <span className="mt-1 block font-mono-telemetry text-[11px] text-[#475A50]">
                        {item.rateDetail}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-[15px] sm:text-[16px] font-medium tabular-nums text-[#12231B] whitespace-nowrap">
                        {item.rateLabel}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 text-[#7C5A14] transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right: Month Toggle + 8-Date Hold Strip */}
          <Reveal delayMs={140}>
            <div className="border border-[#D7D2C4] bg-[#F5F2EA]/55 p-5 sm:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono-telemetry text-[11px] sm:text-[12px] text-[#475A50]">
                  2027 SEASON HOLDS
                </span>

                {/* Month toggle with aria-pressed + sliding pill */}
                <div
                  role="group"
                  aria-label="Select hold calendar month"
                  className="relative grid grid-cols-2 border border-[#D7D2C4] bg-[#FDFCF8] p-1 w-[172px]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1 left-1 top-1 w-[calc((100%-8px)/2)] bg-[#1F5C3F] transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transform: `translate3d(${month === 'may' ? '0%' : '100%'}, 0, 0)`,
                    }}
                  />
                  {(['may', 'jun'] as const).map((m) => {
                    const active = month === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setMonth(m)}
                        className={`relative z-10 py-1.5 text-center font-mono-telemetry text-[11px] transition-colors duration-200 cursor-pointer ${
                          active
                            ? 'text-[#FDFCF8] font-medium'
                            : 'text-[#475A50] hover:text-[#12231B]'
                        }`}
                      >
                        {m === 'may' ? 'May' : 'Jun'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {dates.map((slot) => {
                  const isHeld = slot.status === 'Held';
                  const isSelected = selectedDate === slot.iso;
                  return (
                    <button
                      key={slot.iso}
                      type="button"
                      disabled={isHeld}
                      aria-pressed={!isHeld ? isSelected : undefined}
                      aria-label={`${slot.label} (${slot.dayOfWeek}) — ${slot.status}`}
                      onClick={() => onSelectDate(slot.iso)}
                      className={`larkmoor-tactile flex min-h-[78px] flex-col items-start justify-between border p-3.5 text-left ${
                        isHeld
                          ? 'border-[#D7D2C4]/70 bg-[#EAE5D8]/60 text-[#475A50]/65 cursor-not-allowed'
                          : isSelected
                            ? 'border-[#1F5C3F] bg-[#1F5C3F] text-[#FDFCF8] cursor-pointer'
                            : 'border-[#D7D2C4] bg-[#FDFCF8] text-[#12231B] hover:border-[#C99A3B] cursor-pointer'
                      }`}
                    >
                      <span className="font-mono text-[13px] font-medium tabular-nums whitespace-nowrap">
                        {slot.label}
                      </span>
                      <span
                        className={`font-mono-telemetry text-[10px] ${
                          isHeld
                            ? 'text-[#475A50]/75'
                            : isSelected
                              ? 'text-[#F4F1E8]'
                              : slot.status === 'Limited'
                                ? 'text-[#7C5A14]'
                                : 'text-[#1F5C3F]'
                        }`}
                      >
                        {slot.status}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
