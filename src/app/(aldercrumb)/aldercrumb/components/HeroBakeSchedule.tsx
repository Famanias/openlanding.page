'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import SafeImage from './SafeImage';
import { EDITORIAL_EASE, TACTILE_SPRING } from './MotionPrimitives';
import { BAKE_SCHEDULES, STORE_INFO } from '../lib/bakery-data';
import {
  formatTime12Hour,
  getBakeSlotStatus,
  type BakeSlotStatus,
} from '../lib/bakery';

const STATUS_LABEL: Record<BakeSlotStatus, string> = {
  out_of_oven: 'Out of oven',
  baking_now: 'Baking now',
  upcoming: 'Later today',
};

const emptySubscribe = () => () => {};

export default function HeroBakeSchedule() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  // Gentle vertical parallax drift and zoom settle on scroll
  const bgY = useTransform(smoothScroll, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(smoothScroll, [0, 1], [1.06, 1.0]);
  const copyY = useTransform(smoothScroll, [0, 1], [0, -24]);

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [userSelectedDay, setUserSelectedDay] = useState<'weekday' | 'weekend' | null>(null);

  const clientNow = isClient ? new Date() : null;
  const defaultDay: 'weekday' | 'weekend' =
    clientNow && (clientNow.getDay() === 0 || clientNow.getDay() === 6)
      ? 'weekend'
      : 'weekday';
  const scheduleDay = userSelectedDay ?? defaultDay;
  const currentMinutes = clientNow
    ? clientNow.getHours() * 60 + clientNow.getMinutes()
    : 9 * 60 + 15;

  const slots = BAKE_SCHEDULES[scheduleDay];

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[88vh] w-full flex-col justify-end overflow-hidden bg-ink"
    >
      {/* Full-bleed parallax background photography */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <SafeImage
          src="/templates/aldercrumb/hero-bakery.jpg"
          alt="Sunlit interior of Alder & Crumb artisan bakery with sourdough loaves, golden croissants, and espresso bar"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          fallbackLabel="Alder & Crumb Bakery"
        />
      </motion.div>

      {/* Measured contrast scrim ensuring >= 4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#17120E]/88 via-[#17120E]/60 to-[#17120E]/42"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#17120E]/85 via-transparent to-[#17120E]/35"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-12 lg:px-10 lg:pt-36 lg:pb-16">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Focal Headline */}
          <motion.div style={{ y: copyY }} className="lg:col-span-7 will-change-transform">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="mb-4 text-sm font-medium tracking-wide text-canvas/85"
            >
              {STORE_INFO.neighborhood}
              <span className="mx-2 opacity-60" aria-hidden="true">
                ·
              </span>
              Baked fresh daily
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EDITORIAL_EASE }}
              className="max-w-2xl font-display text-[clamp(2.4rem,4.6vw,4.1rem)] font-medium leading-[1.06] tracking-tight text-canvas [text-wrap:balance]"
            >
              Slow-fermented bread and espresso, warm off the hearth.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EDITORIAL_EASE }}
              className="mt-5 max-w-lg text-base leading-relaxed text-canvas/85 sm:text-lg"
            >
              Heritage-grain sourdough, flaky seasonal pastries, and small-batch coffee pulled fresh through midday.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.22, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-6"
            >
              <motion.a
                href="#menu"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-canvas px-6 py-3 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-linen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas"
              >
                Explore seasonal menu
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>
              <a
                href="#visit"
                className="group relative inline-flex min-h-[44px] items-center text-sm font-medium text-canvas/95 hover:text-canvas"
              >
                <span>Hours &amp; directions</span>
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-2.5 left-0 h-[1px] bg-canvas/55 transition-colors duration-200 group-hover:bg-canvas"
                />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Fresh Bake Schedule Card */}
          <motion.aside
            id="schedule"
            aria-label="Today's fresh bake schedule"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: EDITORIAL_EASE }}
            className="scroll-mt-24 rounded-lg border border-white/15 bg-[#1B1511]/84 p-6 text-canvas backdrop-blur-md lg:col-span-5"
          >
            <div className="flex flex-col gap-3 border-b border-white/15 pb-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div>
                <h2 className="font-display text-xl font-medium tracking-tight text-canvas">
                  Today&apos;s Fresh Bake Schedule
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-canvas/75">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Deck oven pulls
                </p>
              </div>

              {/* Sliding Tab Switcher */}
              <div
                role="tablist"
                aria-label="Bake schedule day"
                className="relative inline-flex w-fit shrink-0 rounded-md bg-white/10 p-0.5 text-xs font-medium"
              >
                {(['weekday', 'weekend'] as const).map((dayKey) => {
                  const active = scheduleDay === dayKey;
                  return (
                    <button
                      key={dayKey}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setUserSelectedDay(dayKey)}
                      className={`relative min-h-[32px] whitespace-nowrap rounded px-3 py-1 capitalize transition-colors ${
                        active ? 'text-ink' : 'text-canvas/80 hover:text-canvas'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="schedule-day-pill"
                          transition={TACTILE_SPRING}
                          className="absolute inset-0 rounded bg-canvas"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{dayKey}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.ul
                key={scheduleDay}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                className="divide-y divide-white/10"
                data-testid="bake-schedule-list"
              >
                {slots.map((slot, idx) => {
                  const status = getBakeSlotStatus(slot.time, currentMinutes);
                  return (
                    <motion.li
                      key={slot.id}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: idx * 0.04,
                        ease: EDITORIAL_EASE,
                      }}
                      className="grid grid-cols-[74px_1fr] gap-3 rounded py-3.5 transition-colors first:pt-4 last:pb-1 hover:bg-white/5 sm:px-1.5"
                    >
                      <div className="font-sans text-sm font-semibold tabular-nums text-canvas">
                        {formatTime12Hour(slot.time)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium leading-snug text-canvas">
                          {slot.item}
                        </p>
                        <p className="mt-0.5 text-xs text-canvas/70">
                          <span>{slot.batchSize}</span>
                          <span className="mx-1.5 opacity-60" aria-hidden="true">
                            ·
                          </span>
                          <span
                            className={
                              status === 'baking_now'
                                ? 'font-medium text-[#E8C587]'
                                : status === 'out_of_oven'
                                ? 'text-canvas/90'
                                : 'text-canvas/65'
                            }
                          >
                            {STATUS_LABEL[status]}
                          </span>
                        </p>
                      </div>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </AnimatePresence>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
