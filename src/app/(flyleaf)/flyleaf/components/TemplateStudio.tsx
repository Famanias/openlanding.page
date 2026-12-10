'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Film, Monitor, Smartphone } from 'lucide-react';
import {
  EDITORIAL_TEMPLATES,
  GOOGLE_FLOW_MEDIA,
  type TemplateStyleId,
} from '../lib/flyleaf-data';
import {
  EDITORIAL_EASE,
  EditorialPhoto,
  SectionCurtain,
} from './EditorialMotion';
import { DemoMediaPlayer } from './ScenicMedia';

export function TemplateStudio() {
  const [activeTemplateId, setActiveTemplateId] =
    useState<TemplateStyleId>('product-digest');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile' | 'demo'>('desktop');

  const template =
    EDITORIAL_TEMPLATES.find((t) => t.id === activeTemplateId) ??
    EDITORIAL_TEMPLATES[0];
  const craftDemo = GOOGLE_FLOW_MEDIA.templateCraftDemo;

  return (
    <section id="templates" className="bg-[#FBFBF8] py-18 sm:py-22 scroll-mt-20">
      <SectionCurtain className="max-w-[1160px] mx-auto px-6">
        {/* Centered Distilled Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="text-center max-w-xl mx-auto"
        >
          <p className="font-mono text-[11px] tracking-[0.12em] text-[#5F736B] uppercase">
            03 · Editorial Template Studio
          </p>
          <h2 className="mt-3 font-serif text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] font-normal text-[#15362B] text-balance">
            Emails people actually{' '}
            <em className="italic font-normal text-[#5F736B]">want to read.</em>
          </h2>
          <p className="mt-3 text-[15px] leading-[1.55] text-[#43554D]">
            Zero bloated tables. Renders like a calm letter across every inbox.
          </p>
        </motion.div>

        {/* Controls Bar: Template Style Switcher + Desktop/Mobile/Demo Toggle */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <div
            role="tablist"
            aria-label="Email template styles"
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-white border border-[#DCE4DF] p-1"
          >
            {EDITORIAL_TEMPLATES.map((item) => {
              const isSelected = item.id === activeTemplateId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveTemplateId(item.id);
                    if (viewportMode === 'demo') setViewportMode('desktop');
                  }}
                  className={`relative px-4 py-2 rounded-full text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15362B]/40 ${
                    isSelected
                      ? 'text-[#FBFBF8]'
                      : 'text-[#4C6158] hover:text-[#15362B]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="template-tab"
                      transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-[#15362B]"
                    />
                  )}
                  <span className="relative z-10">{item.tabLabel}</span>
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Preview mode"
            className="inline-flex items-center gap-1 rounded-full bg-white border border-[#DCE4DF] p-1"
          >
            {(
              [
                { id: 'desktop', label: 'Desktop', Icon: Monitor },
                { id: 'mobile', label: 'Mobile', Icon: Smartphone },
                { id: 'demo', label: 'Craft Reel', Icon: Film },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={viewportMode === id}
                onClick={() => setViewportMode(id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  viewportMode === id
                    ? 'bg-[#EEF3F0] text-[#15362B]'
                    : 'text-[#5F736B] hover:text-[#15362B]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Preview Frame */}
        <div className="mt-9 max-w-4xl mx-auto sage-dot-grid rounded-2xl border border-[#D5E1DB] p-5 sm:p-9">
          {viewportMode === 'demo' ? (
            <DemoMediaPlayer
              videoSrc={craftDemo.videoSrc}
              posterSrc={craftDemo.posterSrc}
              alt={craftDemo.alt}
              caption={craftDemo.caption}
              durationLabel={craftDemo.durationLabel}
              mood={craftDemo.mood}
            />
          ) : (
            <div
              data-viewport={viewportMode}
              className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                viewportMode === 'mobile' ? 'max-w-[360px]' : 'max-w-full'
              }`}
            >
              <div className="bg-white rounded-xl border border-[#DCE4DF] shadow-[0_18px_40px_-14px_rgba(21,54,43,0.12)] overflow-hidden">
                {/* Email Client Header Chrome */}
                <div className="px-5 sm:px-7 py-3.5 bg-[#FBFBF8] border-b border-[#EAEFEA] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {template.senderAvatar && (
                      <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#DCE4DF] shrink-0">
                        <EditorialPhoto
                          src={template.senderAvatar}
                          alt={`Portrait of ${template.senderName}`}
                          fill
                          sizes="36px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-[#15362B] truncate">
                        {template.senderName}{' '}
                        <span className="font-mono text-[11.5px] font-normal text-[#5F736B]">
                          &lt;{template.senderEmail}&gt;
                        </span>
                      </p>
                      <p className="text-[12px] text-[#43554D] mt-0.5 truncate">
                        {template.subject}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-[#5F736B] whitespace-nowrap">
                    Primary · {template.readingTime}
                  </span>
                </div>

                {/* Email Composition Body */}
                <AnimatePresence mode="wait">
                  <motion.article
                    key={template.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className={viewportMode === 'mobile' ? 'p-5 sm:p-6' : 'p-6 sm:p-9'}
                  >
                    {template.headerImage && (
                      <div
                        className={`relative w-full rounded-xl overflow-hidden border border-[#E4E9E5] mb-5 bg-[#EEF3F0] ${
                          viewportMode === 'mobile'
                            ? 'aspect-[16/10]'
                            : 'aspect-[21/9]'
                        }`}
                      >
                        <EditorialPhoto
                          src={template.headerImage}
                          alt={template.headerAlt ?? template.heading}
                          fill
                          sizes="(max-width: 896px) 100vw, 800px"
                          className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                        />
                      </div>
                    )}

                    <p className="font-mono text-[10.5px] tracking-[0.12em] text-[#5F736B] uppercase">
                      {template.kicker}
                    </p>

                    <h3
                      className={`mt-2.5 font-serif font-normal tracking-[-0.02em] text-[#15362B] leading-[1.18] ${
                        viewportMode === 'mobile'
                          ? 'text-[22px]'
                          : 'text-[26px] sm:text-[30px]'
                      }`}
                    >
                      {template.heading}
                    </h3>

                    <div className="mt-3.5 space-y-3 text-[14.5px] leading-[1.65] text-[#354941]">
                      {template.paragraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>

                    {template.calloutTitle && template.calloutBody && (
                      <div className="mt-5 rounded-xl bg-[#F4F6F3] border border-[#E4E9E5] p-4">
                        <p className="font-mono text-[11px] font-medium text-[#15362B] tracking-[0.04em]">
                          {template.calloutTitle}
                        </p>
                        <p className="mt-1 text-[13px] leading-[1.55] text-[#43554D]">
                          {template.calloutBody}
                        </p>
                      </div>
                    )}

                    <div className="mt-5">
                      <span className="inline-flex items-center rounded-full bg-[#15362B] text-[#FBFBF8] text-[13px] font-medium px-5 py-2.5">
                        {template.ctaLabel}
                      </span>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#EAEFEA] flex items-center justify-between text-[12.5px]">
                      <span className="font-medium text-[#15362B]">
                        {template.signoffName}
                      </span>
                      <span className="text-[#5F736B]">{template.signoffRole}</span>
                    </div>
                  </motion.article>
                </AnimatePresence>

                {/* Bottom Metadata Strip */}
                <div className="px-5 sm:px-7 py-2.5 bg-[#FBFBF8] border-t border-[#EAEFEA] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#5F736B]">
                  <span>{template.htmlWeight} · Dark-Mode Safe</span>
                  <span className="uppercase">{viewportMode}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </SectionCurtain>
    </section>
  );
}
