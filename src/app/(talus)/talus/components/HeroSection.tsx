'use client';

import React, { useState, useEffect, useRef, useImperativeHandle } from 'react';
import {
  Cpu,
  Lock,
  ShieldCheck,
  Terminal,
  Database,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  HERO_PRESETS,
  LOCAL_MODELS,
  resolveLocalInferenceResponse,
  type LocalInferenceResult,
} from '../lib/talus-data';

export interface HeroSectionHandle {
  focusConsole: () => void;
  runExternalPrompt: (promptText: string) => void;
}

interface HeroSectionProps {
  sectionRef: React.RefObject<HeroSectionHandle | null>;
}

const PRECISION_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function renderAnswerWithCitations(text: string) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return parts.map((part, idx) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={idx}
          className="inline-block font-mono text-[11px] text-[#93C5FD] bg-[#1E3A8A]/45 border border-[#60A5FA]/30 rounded px-1.5 py-0.5 mx-0.5 align-baseline"
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function HeroSection({ sectionRef }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [modelIdx, setModelIdx] = useState(0);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [result, setResult] = useState<LocalInferenceResult | null>(null);
  const [streamedText, setStreamedText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [egressPulseKey, setEgressPulseKey] = useState(0);
  const [inputError, setInputError] = useState<string | null>(null);
  const streamTimerRef = useRef<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const selectedModel = LOCAL_MODELS[modelIdx];

  const stopStream = () => {
    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
  };

  const executeLocalQuery = (promptText: string, presetId: string | null = null) => {
    const cleaned = promptText.trim();
    if (!cleaned) {
      setInputError('Enter a query or pick a preset corpus below to run local inference.');
      textareaRef.current?.focus();
      return;
    }

    setInputError(null);
    setActivePresetId(presetId);
    stopStream();

    const nextResult = resolveLocalInferenceResponse(cleaned, selectedModel.id);
    setResult(nextResult);

    if (prefersReduced) {
      setStreamedText(nextResult.answer);
      setIsStreaming(false);
      setEgressPulseKey((k) => k + 1);
      return;
    }

    setStreamedText('');
    setIsStreaming(true);

    const tokens = nextResult.answer.split(' ');
    let cursor = 0;

    streamTimerRef.current = window.setInterval(() => {
      cursor += 3;
      if (cursor >= tokens.length) {
        setStreamedText(nextResult.answer);
        setIsStreaming(false);
        setEgressPulseKey((k) => k + 1);
        stopStream();
      } else {
        setStreamedText(tokens.slice(0, cursor).join(' '));
      }
    }, 28);
  };

  useEffect(() => {
    return () => stopStream();
  }, []);

  useImperativeHandle(sectionRef, () => ({
    focusConsole: () => {
      textareaRef.current?.focus();
    },
    runExternalPrompt: (promptText: string) => {
      setQuery(promptText);
      executeLocalQuery(promptText, null);
      textareaRef.current?.focus();
    },
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeLocalQuery(query, activePresetId);
  };

  const handlePresetClick = (preset: (typeof HERO_PRESETS)[number]) => {
    setQuery(preset.prompt);
    executeLocalQuery(preset.prompt, preset.id);
  };

  const handleCycleModel = () => {
    const nextIdx = (modelIdx + 1) % LOCAL_MODELS.length;
    setModelIdx(nextIdx);
    if (result) {
      const updated = resolveLocalInferenceResponse(result.query, LOCAL_MODELS[nextIdx].id);
      setResult(updated);
      setStreamedText(updated.answer);
      setIsStreaming(false);
      setEgressPulseKey((k) => k + 1);
      stopStream();
    }
  };

  const handleClearDrawer = () => {
    stopStream();
    setResult(null);
    setStreamedText('');
    setIsStreaming(false);
    setActivePresetId(null);
  };

  return (
    <section
      id="top"
      className="relative pt-14 sm:pt-20 pb-20 overflow-hidden"
    >
      {/* Subtle overhead ambient top haze */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[340px] bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.14)_0%,rgba(5,7,10,0)_70%)]"
      />

      <div className="relative z-10 max-w-[1140px] mx-auto px-6">
        {/* Top Micro Pill */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0, ease: PRECISION_EASE }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.10] text-[11px] font-medium text-slate-300 tracking-[0.01em]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
            <span>Air-gapped local inference — zero cloud leakage</span>
          </div>
        </motion.div>

        {/* Two-Line Editorial H1 with Masked Slide-Up Stagger (0.06s cadence) */}
        <h1 className="mt-6 text-center max-w-3xl mx-auto">
          <span className="block overflow-hidden">
            <motion.span
              initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.52, delay: 0.06, ease: PRECISION_EASE }}
              className="block font-sans text-4xl sm:text-5xl lg:text-[64px] font-medium tracking-[-0.035em] text-white leading-[1.08]"
            >
              Private AI Models at
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.56, delay: 0.12, ease: PRECISION_EASE }}
              className="block font-serif italic text-5xl sm:text-6xl lg:text-[74px] font-normal tracking-[-0.01em] text-slate-100 leading-[1.08] mt-0.5"
            >
              Sub-40ms Speed
            </motion.span>
          </span>
        </h1>

        {/* Subcopy */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.18, ease: PRECISION_EASE }}
          className="max-w-xl mx-auto text-center text-sm sm:text-base text-slate-400 mt-5 leading-relaxed"
        >
          Deploy fine-tuned small models and local RAG pipelines inside your own
          rack — giving your team instant, citation-locked AI without sending a
          single byte to public APIs.
        </motion.p>

        {/* Compact 3-Column Hero Stat Strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.24, ease: PRECISION_EASE }}
          className="max-w-lg mx-auto grid grid-cols-3 gap-4 sm:gap-6 mt-8 text-center"
        >
          <div className="flex flex-col items-center">
            <span className="font-mono tabular-nums text-lg sm:text-xl font-medium text-white tracking-tight">
              38ms
            </span>
            <span className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-slate-400">
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#2563EB]/20 border border-[#60A5FA]/35"
              >
                <motion.span
                  animate={
                    prefersReduced
                      ? undefined
                      : { opacity: [0.55, 1, 0.55], scale: [0.92, 1.15, 0.92] }
                  }
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] shadow-[0_0_8px_#60A5FA]"
                />
              </span>
              <span>Median Local Latency</span>
            </span>
          </div>

          <div className="flex flex-col items-center">
            <span className="font-mono tabular-nums text-lg sm:text-xl font-medium text-white tracking-tight">
              100%
            </span>
            <span className="mt-1.5 text-[11px] text-slate-400">
              Air-Gapped Residency
            </span>
          </div>

          <div className="flex flex-col items-center">
            <span className="font-mono tabular-nums text-lg sm:text-xl font-medium text-white tracking-tight">
              12x
            </span>
            <span className="mt-1.5 text-[11px] text-slate-400">
              Lower API TCO
            </span>
          </div>
        </motion.div>
      </div>

      {/* Volumetric Steel-Blue Light Curtain Stage + Interactive Command Box */}
      <div className="relative mt-10 pt-8 pb-10">
        {/* Symmetrical Volumetric Light Beams behind the Command Box */}
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.16, ease: PRECISION_EASE }}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[380px] sm:h-[430px] overflow-hidden"
        >
          {/* Wide deep cobalt horizontal horizon halo */}
          <div
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[290px]"
            style={{
              background:
                'radial-gradient(62% 52% at 50% 50%, rgba(59,130,246,0.52) 0%, rgba(30,58,138,0.42) 48%, rgba(5,7,10,0) 86%)',
            }}
          />

          {/* Symmetrical fluted vertical steel-blue & ice-white light curtain */}
          <div className="talus-beam-pulse absolute inset-0 max-w-[1360px] mx-auto">
            {/* Left Symmetrical Vertical Beams */}
            <div
              className="absolute top-2 bottom-2 left-[4%] sm:left-[7%] w-[70px] sm:w-[110px] blur-[22px]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(5,7,10,0) 0%, rgba(30,58,138,0.55) 28%, rgba(147,197,253,0.75) 54%, rgba(37,99,235,0.45) 78%, rgba(5,7,10,0) 100%)',
              }}
            />
            <div
              className="absolute top-0 bottom-0 left-[12%] sm:left-[15%] w-[90px] sm:w-[140px] blur-[20px]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(5,7,10,0) 0%, rgba(59,130,246,0.75) 26%, rgba(224,242,254,0.95) 52%, rgba(59,130,246,0.7) 78%, rgba(5,7,10,0) 100%)',
              }}
            />
            <div
              className="absolute top-4 bottom-4 left-[22%] sm:left-[24%] w-[64px] sm:w-[95px] blur-[16px]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(5,7,10,0) 0%, rgba(37,99,235,0.65) 30%, rgba(219,234,254,0.88) 55%, rgba(30,58,138,0.5) 82%, rgba(5,7,10,0) 100%)',
              }}
            />

            {/* Right Symmetrical Vertical Beams (exact mirror) */}
            <div
              className="absolute top-4 bottom-4 right-[22%] sm:right-[24%] w-[64px] sm:w-[95px] blur-[16px]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(5,7,10,0) 0%, rgba(37,99,235,0.65) 30%, rgba(219,234,254,0.88) 55%, rgba(30,58,138,0.5) 82%, rgba(5,7,10,0) 100%)',
              }}
            />
            <div
              className="absolute top-0 bottom-0 right-[12%] sm:right-[15%] w-[90px] sm:w-[140px] blur-[20px]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(5,7,10,0) 0%, rgba(59,130,246,0.75) 26%, rgba(224,242,254,0.95) 52%, rgba(59,130,246,0.7) 78%, rgba(5,7,10,0) 100%)',
              }}
            />
            <div
              className="absolute top-2 bottom-2 right-[4%] sm:right-[7%] w-[70px] sm:w-[110px] blur-[22px]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(5,7,10,0) 0%, rgba(30,58,138,0.55) 28%, rgba(147,197,253,0.75) 54%, rgba(37,99,235,0.45) 78%, rgba(5,7,10,0) 100%)',
              }}
            />

            {/* Symmetrical shoulder flares behind left & right edges of the command box */}
            <div
              className="absolute left-[14%] sm:left-[18%] top-1/2 -translate-y-1/2 w-[300px] sm:w-[420px] h-[220px] blur-[38px]"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(224,242,254,0.72) 0%, rgba(59,130,246,0.52) 42%, rgba(30,58,138,0.18) 72%, rgba(5,7,10,0) 100%)',
              }}
            />
            <div
              className="absolute right-[14%] sm:right-[18%] top-1/2 -translate-y-1/2 w-[300px] sm:w-[420px] h-[220px] blur-[38px]"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(224,242,254,0.72) 0%, rgba(59,130,246,0.52) 42%, rgba(30,58,138,0.18) 72%, rgba(5,7,10,0) 100%)',
              }}
            />
          </div>

          {/* Feathered optical fluted glass light-curtain SVG overlay */}
          <svg
            className="absolute inset-0 w-full h-full opacity-65 mix-blend-screen"
            preserveAspectRatio="none"
            viewBox="0 0 1440 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="beam-soft-blur" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="14" />
              </filter>
              <linearGradient id="beam-vert-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#05070A" stopOpacity="0" />
                <stop offset="22%" stopColor="#3B82F6" stopOpacity="0.52" />
                <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.92" />
                <stop offset="78%" stopColor="#2563EB" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#05070A" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="beam-soft-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#05070A" stopOpacity="0" />
                <stop offset="28%" stopColor="#1E3A8A" stopOpacity="0.4" />
                <stop offset="52%" stopColor="#93C5FD" stopOpacity="0.68" />
                <stop offset="82%" stopColor="#1E3A8A" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#05070A" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g filter="url(#beam-soft-blur)">
              <rect x="120" y="30" width="38" height="360" rx="19" fill="url(#beam-soft-fade)" />
              <rect x="196" y="10" width="56" height="400" rx="28" fill="url(#beam-vert-fade)" />
              <rect x="278" y="25" width="40" height="370" rx="20" fill="url(#beam-soft-fade)" />
              <rect x="342" y="42" width="26" height="336" rx="13" fill="url(#beam-vert-fade)" />
              <rect x="1072" y="42" width="26" height="336" rx="13" fill="url(#beam-vert-fade)" />
              <rect x="1122" y="25" width="40" height="370" rx="20" fill="url(#beam-soft-fade)" />
              <rect x="1188" y="10" width="56" height="400" rx="28" fill="url(#beam-vert-fade)" />
              <rect x="1282" y="30" width="38" height="360" rx="19" fill="url(#beam-soft-fade)" />
            </g>
          </svg>

          {/* Seamless top, bottom, and lateral obsidian vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #05070A 0%, rgba(5,7,10,0) 24%, rgba(5,7,10,0) 76%, #05070A 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #05070A 0%, rgba(5,7,10,0) 14%, rgba(5,7,10,0) 86%, #05070A 100%)',
            }}
          />
        </motion.div>

        {/* Dark Interactive Local Inference Command Box (Terminal Boot Reveal) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.24, ease: PRECISION_EASE }}
          className="relative z-10 max-w-[680px] mx-auto px-4 sm:px-0"
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-[#070A0F]/95 backdrop-blur-md border border-white/15 shadow-[0_25px_80px_-15px_rgba(37,99,235,0.42)] p-4 sm:p-5 transition-colors focus-within:border-[#60A5FA]/45"
          >
            {/* Subtle Live Node Status Micro-Header */}
            <div className="mb-3 pb-2.5 border-b border-white/[0.06] flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
              <div className="inline-flex items-center gap-2 min-w-0">
                <motion.span
                  aria-hidden="true"
                  animate={
                    prefersReduced
                      ? undefined
                      : { opacity: [0.45, 1, 0.45], scale: [0.9, 1.15, 0.9] }
                  }
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] shadow-[0_0_8px_#60A5FA] shrink-0"
                />
                <span className="truncate text-slate-400">
                  talus-node-01 // local:11434
                </span>
              </div>
              <span className="text-slate-500 shrink-0">
                {isStreaming ? 'Streaming local weights...' : 'Ready'}
              </span>
            </div>

            <label htmlFor="talus-local-query" className="sr-only">
              Local inference query
            </label>
            <div className="flex items-start gap-2.5">
              <Terminal
                className="w-4 h-4 text-[#60A5FA] mt-1 shrink-0"
                aria-hidden="true"
              />
              <textarea
                ref={textareaRef}
                id="talus-local-query"
                rows={3}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (inputError) setInputError(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    executeLocalQuery(query, activePresetId);
                  }
                }}
                placeholder='Query your air-gapped corpus locally (e.g., "Audit Q4 vendor contracts for auto-renewal clauses")...'
                className="w-full resize-none bg-transparent text-sm sm:text-[15px] text-slate-100 placeholder:text-slate-500 focus:outline-none leading-relaxed"
              />
            </div>

            {inputError && (
              <p role="alert" className="mt-2 text-xs text-[#93C5FD] pl-6">
                {inputError}
              </p>
            )}

            {/* Bottom Toolbar Inside Command Box */}
            <div className="mt-4 pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCycleModel}
                  title="Switch local quantized model"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.10] text-[11px] font-mono text-slate-300 transition-colors cursor-pointer"
                >
                  <Cpu className="w-3 h-3 text-[#60A5FA]" aria-hidden="true" />
                  <span>{selectedModel.label}</span>
                </button>

                {/* 0B Egress Verification Badge — Pulses Once Upon Stream Completion */}
                <motion.span
                  key={egressPulseKey}
                  data-testid="egress-badge"
                  initial={false}
                  animate={
                    egressPulseKey > 0 && !prefersReduced
                      ? {
                          scale: [1, 1.09, 1],
                          boxShadow: [
                            '0 0 0px rgba(96,165,250,0)',
                            '0 0 22px rgba(96,165,250,0.65)',
                            '0 0 0px rgba(96,165,250,0)',
                          ],
                          borderColor: [
                            'rgba(96,165,250,0.25)',
                            'rgba(191,219,254,0.85)',
                            'rgba(96,165,250,0.25)',
                          ],
                        }
                      : undefined
                  }
                  transition={{ duration: 0.6, ease: PRECISION_EASE }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1E3A8A]/25 border border-[#60A5FA]/25 text-[11px] font-mono text-[#BFDBFE]"
                >
                  <Lock className="w-3 h-3 text-[#60A5FA]" aria-hidden="true" />
                  <span>0B Egress</span>
                </motion.span>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15, ease: PRECISION_EASE }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#60A5FA] hover:from-[#1D4ED8] hover:to-[#93C5FD] text-white text-xs sm:text-sm font-medium px-5 py-2 rounded-full shadow-[0_0_24px_rgba(59,130,246,0.48)] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C5FD]"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Run Local Query</span>
              </motion.button>
            </div>

            {/* Expandable Inline Local RAG Terminal Response Drawer */}
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.36, ease: PRECISION_EASE }}
                  className="overflow-hidden"
                >
                  <div
                    data-testid="local-rag-output"
                    className="mt-4 pt-4 border-t border-[#60A5FA]/20"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-[#93C5FD]">
                        <Database className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {result.modelId} ·{' '}
                          {result.indexedChunks.toLocaleString('en-US')} local
                          chunks indexed
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleClearDrawer}
                        aria-label="Clear inference output"
                        className="inline-flex items-center justify-center w-6 h-6 rounded-full text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="rounded-xl bg-[#05070A]/90 border border-white/[0.08] p-3.5 text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                      {renderAnswerWithCitations(streamedText)}
                      {isStreaming && (
                        <span
                          aria-hidden="true"
                          className="inline-block w-1.5 h-3.5 ml-1 bg-[#60A5FA] align-middle animate-pulse"
                        />
                      )}
                    </div>

                    {/* Telemetry Verification Strip */}
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-slate-400">
                      <span>
                        <strong className="text-[#DBEAFE] font-medium">
                          {result.ttftMs}ms TTFT
                        </strong>{' '}
                        ·{' '}
                        <strong className="text-[#DBEAFE] font-medium">
                          {result.tokPerSec} tok/s
                        </strong>{' '}
                        · External Egress:{' '}
                        <strong className="text-[#93C5FD] font-medium">
                          {result.egressBytes} Bytes
                        </strong>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#93C5FD]">
                        <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                        <span>Air-Gap Verified</span>
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          {/* 3 Preset Chips Directly Beneath Box */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.34, ease: PRECISION_EASE }}
            className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mt-4 relative z-10"
          >
            {HERO_PRESETS.map((preset) => {
              const isActive = activePresetId === preset.id;
              return (
                <motion.button
                  key={preset.id}
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.14 }}
                  onClick={() => handlePresetClick(preset)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#2563EB]/25 border border-[#60A5FA]/60 text-white shadow-[0_0_18px_rgba(59,130,246,0.3)]'
                      : 'bg-[#070A0F]/80 border border-white/[0.12] text-slate-300 hover:text-white hover:border-white/25 hover:bg-white/[0.06]'
                  }`}
                >
                  <Terminal className="w-3 h-3 text-[#60A5FA]" aria-hidden="true" />
                  <span>{preset.label}</span>
                </motion.button>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
