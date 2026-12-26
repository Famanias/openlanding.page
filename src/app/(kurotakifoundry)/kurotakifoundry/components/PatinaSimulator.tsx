'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Sun } from 'lucide-react';
import {
  PATINA_FINISHES,
  computeDaylightStudy,
  type PatinaId,
} from '../lib/foundry';
import { MagneticButton } from './MotionPrimitives';

interface PatinaSimulatorProps {
  selectedPatina: PatinaId;
  onSelectPatina: (patina: PatinaId) => void;
  onRequestSample: (patina: PatinaId) => void;
}

const SIM_BLADES = [0, 1, 2, 3, 4, 5, 6];

export default function PatinaSimulator({
  selectedPatina,
  onSelectPatina,
  onRequestSample,
}: PatinaSimulatorProps) {
  const [hour, setHour] = useState<number>(10.5);
  const prefersReducedMotion = useReducedMotion();

  const finish = useMemo(
    () => PATINA_FINISHES.find((item) => item.id === selectedPatina) ?? PATINA_FINISHES[0],
    [selectedPatina]
  );

  const daylight = useMemo(
    () => computeDaylightStudy(hour, selectedPatina),
    [hour, selectedPatina]
  );

  return (
    <section
      id="patina"
      className="bg-transparent py-20 text-[#161412] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="border-b border-[#161412]/14 pb-8"
        >
          <p className="text-xs font-medium tracking-[0.16em] text-[#9a4b19] uppercase">
            03 · Patina &amp; Daylight Study
          </p>
          <h2
            className="mt-3 max-w-2xl font-display text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.06] font-normal text-[#161412]"
            style={{ textWrap: 'balance' }}
          >
            Alloy finish meets the sun arc.
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Opaque Daylight & Louver Chamber (blocks background petals cleanly) */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div
              data-testid="daylight-stage"
              data-patina={finish.id}
              data-hour={daylight.formattedTime}
              className="relative flex min-h-[340px] w-full flex-1 flex-col justify-between overflow-hidden border border-[#161412]/14 transition-colors duration-500 sm:min-h-[410px]"
              style={{ backgroundColor: daylight.ambientHex }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-10 border-b border-[#161412]/15 bg-[#161412]/[0.05]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-11 h-8 border-t border-[#161412]/12 bg-[#161412]/[0.04]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <div
                  className="flex h-full w-[140%] -translate-x-[15%] items-stretch justify-around transition-transform duration-300 ease-out"
                  style={{
                    transform: `translate3d(${daylight.shadowOffsetPx}px, 0, 0) skewX(${
                      daylight.bladePitchDeg * 0.42
                    }deg)`,
                    opacity: daylight.shadowOpacity,
                  }}
                >
                  {SIM_BLADES.map((blade) => (
                    <div
                      key={blade}
                      className="h-full w-12 sm:w-16"
                      style={{
                        background: `linear-gradient(180deg, ${daylight.beamHex} 0%, rgba(255,255,255,0) 88%)`,
                        boxShadow: `16px 0 32px ${finish.shadowTint}`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div
                className="relative z-10 flex flex-1 items-stretch justify-around px-6 py-10 pb-12 sm:px-12"
                style={{ perspective: '1200px' }}
              >
                {SIM_BLADES.map((blade) => (
                  <div
                    key={blade}
                    className="relative flex flex-col items-center justify-between"
                  >
                    <span aria-hidden="true" className="h-5 w-1.5 bg-[#161412]/70" />
                    <div
                      className="relative h-48 w-8 flex-1 transition-transform duration-300 ease-out sm:h-64 sm:w-11"
                      style={{
                        transform: `rotateY(${daylight.bladePitchDeg}deg)`,
                        transformStyle: 'preserve-3d',
                        background: finish.bladeGradient,
                        borderRight: `2px solid ${finish.bladeEdge}`,
                        boxShadow: `${Math.round(
                          daylight.shadowOffsetPx * 0.16
                        )}px 16px 26px ${finish.shadowTint}`,
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-4 left-1/3 w-px opacity-35"
                        style={{ backgroundColor: finish.highlightHex }}
                      />
                    </div>
                    <span aria-hidden="true" className="h-5 w-1.5 bg-[#161412]/70" />
                  </div>
                ))}
              </div>

              <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#161412]/12 bg-[#f3f0ea] px-5 py-3.5 text-xs sm:px-6">
                <div className="flex items-center gap-2.5 text-[#161412]">
                  <Sun className="h-3.5 w-3.5 text-[#9a4b19]" aria-hidden="true" />
                  <span className="font-mono font-medium tabular-nums">
                    {daylight.formattedTime}
                  </span>
                  <span aria-hidden="true" className="text-[#161412]/35">
                    ·
                  </span>
                  <span className="font-medium">{daylight.lightLabel}</span>
                </div>
                <div className="flex items-center gap-3 font-mono text-[#524b42] tabular-nums">
                  <span>{daylight.colorTempK.toLocaleString()} K</span>
                  <span aria-hidden="true">·</span>
                  <span>Elev {daylight.solarElevationDeg}°</span>
                </div>
              </div>
            </div>

            <div className="mt-7 border-b border-[#161412]/14 pb-6">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="solar-hour-slider"
                  className="text-xs font-medium tracking-[0.12em] text-[#524b42] uppercase"
                >
                  Solar Hour
                </label>
                <span className="font-mono text-sm font-medium text-[#161412] tabular-nums">
                  {daylight.formattedTime} · Pitch{' '}
                  {daylight.bladePitchDeg > 0
                    ? `+${daylight.bladePitchDeg}`
                    : daylight.bladePitchDeg}
                  °
                </span>
              </div>

              <div className="mt-4">
                <input
                  id="solar-hour-slider"
                  type="range"
                  min={6}
                  max={18}
                  step={0.5}
                  value={hour}
                  onChange={(e) => setHour(Number(e.target.value))}
                  className="foundry-slider"
                />
                <div className="mt-2.5 flex justify-between font-mono text-[11px] text-[#6a6258] tabular-nums">
                  <span>06:00</span>
                  <span>12:00</span>
                  <span>18:00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Opaque Finish Plates & Compact 3-Row Spec Table */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#524b42] uppercase">
                Patina Finish
              </p>

              <div
                role="tablist"
                aria-label="Bronze patina finishes"
                className="mt-4 grid grid-cols-2 gap-3"
              >
                {PATINA_FINISHES.map((item) => {
                  const active = item.id === selectedPatina;
                  return (
                    <motion.button
                      key={item.id}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      onClick={() => onSelectPatina(item.id)}
                      className={`relative flex items-center gap-3 overflow-hidden border px-3.5 py-3 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b] ${
                        active
                          ? 'border-[#161412] bg-[#161412] text-[#f3f0ea]'
                          : 'border-[#161412]/18 bg-[#f3f0ea] text-[#161412] hover:border-[#161412]/55'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="patina-active-plate"
                          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                          aria-hidden="true"
                          className="absolute inset-0 bg-[#161412]"
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className="relative z-10 h-7 w-7 shrink-0 border border-black/15"
                        style={{ background: item.bladeGradient }}
                      />
                      <span className="relative z-10 min-w-0">
                        <span className="block truncate text-sm font-medium">
                          {item.name}
                        </span>
                        <span
                          className={`block truncate font-mono text-[11px] ${
                            active ? 'text-[#c9b99e]' : 'text-[#6a6258]'
                          }`}
                        >
                          {item.japaneseName}
                        </span>
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={finish.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-8"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-3xl font-normal text-[#161412]">
                      {finish.name}
                    </h3>
                    <span className="font-mono text-xs text-[#6a6258]">
                      {finish.japaneseName}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#4b443c] sm:text-base">
                    {finish.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <dl className="mt-7 divide-y divide-[#161412]/14 border-y border-[#161412]/14 text-sm">
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#5d564d]">Alloy</dt>
                  <dd className="font-mono text-xs font-medium text-[#161412] tabular-nums sm:text-sm">
                    {finish.ratio}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#5d564d]">Transmission</dt>
                  <dd
                    data-testid="light-transmission"
                    className="font-mono text-xs font-medium text-[#161412] tabular-nums sm:text-sm"
                  >
                    {daylight.lightTransmissionPct}% at {daylight.formattedTime}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[#5d564d]">Coastal life</dt>
                  <dd className="font-mono font-medium text-[#161412] tabular-nums">
                    {finish.coastalLifespan}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
              <MagneticButton
                type="button"
                onClick={() => onRequestSample(finish.id)}
                className="w-full bg-[#161412] px-6 py-4 text-sm font-semibold text-[#f3f0ea] transition-colors duration-200 hover:bg-[#c46a2b] hover:text-[#0c0b0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
                rippleColor="rgba(196, 106, 43, 0.45)"
                strength={0.14}
                maxOffsetPx={7}
              >
                Request {finish.name} Plate
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
