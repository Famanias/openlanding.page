'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { GOOGLE_FLOW_MEDIA } from '../lib/flyleaf-data';
import { EDITORIAL_EASE } from './EditorialMotion';
import { DemoMediaPlayer } from './ScenicMedia';

/**
 * Full-bleed editorial visual showcase featuring the Google Flow sunlit studio desk
 * overlooking a misty pine forest, leaving the upper forest window completely unobstructed.
 */
export function EditorialInterlude() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const reel = GOOGLE_FLOW_MEDIA.showcaseReel;

  return (
    <section
      aria-label="Visual showcase"
      className="bg-[#FBFBF8] pb-16 sm:pb-24"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="relative rounded-2xl border border-[#DCE4DF] overflow-hidden bg-[#15362B] shadow-[0_24px_50px_-22px_rgba(21,54,43,0.24)]"
        >
          {/* Subtle scroll-linked parallax photographic stage */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: parallaxY }}
            className="w-full scale-[1.04]"
          >
            <DemoMediaPlayer
              videoSrc={reel.videoSrc}
              posterSrc={reel.posterSrc}
              alt={reel.alt}
              caption={reel.caption}
              durationLabel={reel.durationLabel}
              mood={reel.mood}
              aspectClass="aspect-[16/9] sm:aspect-[21/10]"
              className="rounded-none border-0"
              hideCaptionBar
            />
          </motion.div>

          {/* Bottom-only measured contrast scrim keeping the pine forest window crisp and clear */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#15362B]/88 via-[#15362B]/38 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 flex flex-col md:flex-row md:items-end justify-between gap-4 text-[#FBFBF8]">
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#D6E4DD]">
                Studio Craft
              </p>
              <p className="mt-1.5 font-serif text-[25px] sm:text-[34px] leading-[1.14] tracking-[-0.02em] font-normal">
                “Correspondence,{' '}
                <em className="italic font-normal text-[#DCE8E2]">
                  never campaigns.”
                </em>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11.5px] text-[#E6EFEA]">
              <span>11.4 KB avg</span>
              <span aria-hidden="true">·</span>
              <span>0.00% complaints</span>
              <span aria-hidden="true">·</span>
              <span>99.4% primary</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
