'use client';

import { useMemo, useState } from 'react';
import { Check, Copy, Play, Terminal } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SDK_SNIPPETS, SdkLanguageId } from '../lib/simulation';

const EASE_CRISP: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SDK_HIGHLIGHTS = [
  {
    title: 'Zero-copy PyTorch & JAX tensors',
    detail: 'Stream GPU-resident observations directly into policy rollouts with zero host serialization.',
  },
  {
    title: 'Bit-exact deterministic seed replay',
    detail: 'Reproduce any collision edge case across clusters with SHA-256 trajectory verification.',
  },
  {
    title: 'Native ROS2 & Isaac Lab bridges',
    detail: 'Run lockstep /clock topics, CycloneDDS transport, and URDF/OpenUSD assets out of the box.',
  },
];

function renderHighlightedLine(line: string, lineIndex: number) {
  const tokens = line.split(/("[^"]*"|\b(?:import|from|as|def|return|for|in|range|assert|int|main|auto|const|True|False|world|albedo|alb)\b|#.*$|\$[ \t]+)/g);

  return (
    <div key={lineIndex} className="table-row">
      <span className="table-cell pr-4 text-right select-none text-[#9CA3AF] text-[12px] w-7">
        {lineIndex + 1}
      </span>
      <span className="table-cell whitespace-pre">
        {tokens.map((tok, i) => {
          if (!tok) return null;
          if (tok.startsWith('#') && !tok.startsWith('#include')) {
            return (
              <span key={i} className="text-[#6B7280]">
                {tok}
              </span>
            );
          }
          if (tok.startsWith('"')) {
            return (
              <span key={i} className="text-[#3B6FE8]">
                {tok}
              </span>
            );
          }
          if (
            /^(import|from|as|def|return|for|in|range|assert|int|main|auto|const|True|False)$/.test(
              tok
            )
          ) {
            return (
              <span key={i} className="text-[#17191C] font-medium">
                {tok}
              </span>
            );
          }
          if (/^(albedo|alb|world)$/.test(tok)) {
            return (
              <span key={i} className="text-[#2E5CD1] font-medium">
                {tok}
              </span>
            );
          }
          return (
            <span key={i} className="text-[#374151]">
              {tok}
            </span>
          );
        })}
      </span>
    </div>
  );
}

export default function SdkSection() {
  const [activeLang, setActiveLang] = useState<SdkLanguageId>('python');
  const [copied, setCopied] = useState(false);
  const [replayCount, setReplayCount] = useState(1);

  const snippet = useMemo(
    () => SDK_SNIPPETS.find((s) => s.id === activeLang) ?? SDK_SNIPPETS[0],
    [activeLang]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; still confirm UI state
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="sdk" className="bg-[#F4F6F9] py-20 lg:py-28 border-t border-black/[0.06]">
      <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left 5 Columns: Editorial Copy & Feature Bullets */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_CRISP }}
          className="lg:col-span-5"
        >
          <p className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#3B6FE8]">
            Developer SDK & Replay
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
            <span className="block text-[#17191C]">Drop into your</span>
            <span className="block text-[#6B7280]">training loop in minutes.</span>
          </h2>

          <p className="mt-4 text-[15px] text-[#555B65] leading-relaxed">
            Built for reinforcement learning, imitation learning, and closed-loop
            fleet validation without rewriting your existing middleware stack.
          </p>

          <ul className="mt-7 space-y-4">
            {SDK_HIGHLIGHTS.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 w-4 h-4 text-[#3B6FE8] shrink-0"
                />
                <div>
                  <p className="text-[14px] font-semibold text-[#17191C]">
                    {item.title}
                  </p>
                  <p className="text-[13px] text-[#555B65] mt-0.5 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right 7 Columns: Frosted Light-Mode Code Window */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE_CRISP }}
          className="lg:col-span-7 min-w-0"
        >
          <div className="bg-white rounded-2xl border border-black/[0.08] shadow-[0_12px_34px_-18px_rgba(23,25,28,0.14)] overflow-hidden">
            {/* Code Window Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#F8FAFC] border-b border-black/[0.06]">
              <div
                role="tablist"
                aria-label="SDK programming language"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-black/[0.04]"
              >
                {SDK_SNIPPETS.map((item) => {
                  const selected = item.id === activeLang;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveLang(item.id);
                        setCopied(false);
                      }}
                      className={`relative px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8] ${
                        selected
                          ? 'text-[#17191C]'
                          : 'text-[#555B65] hover:text-[#17191C]'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="sdk-lang-tab"
                          transition={{ duration: 0.24, ease: EASE_CRISP }}
                          className="absolute inset-0 rounded-lg bg-white shadow-xs border border-black/[0.06]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline font-mono text-[11px] text-[#6B7280]">
                  {snippet.filename}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={`Copy ${snippet.label} code snippet`}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-white hover:bg-[#F4F6F9] border border-black/[0.08] text-[12px] font-medium text-[#17191C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#3B6FE8]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#555B65]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Code Body */}
            <div className="p-5 sm:p-6 overflow-x-auto bg-white min-h-[290px]">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={snippet.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_CRISP }}
                  className="font-mono text-[12.5px] sm:text-[13px] leading-[1.7] table w-full"
                >
                  {snippet.code.split('\n').map((line, idx) =>
                    renderHighlightedLine(line, idx)
                  )}
                </motion.pre>
              </AnimatePresence>
            </div>

            {/* Compact Periwinkle-Tinted Stdout Telemetry Strip */}
            <div className="px-4 sm:px-5 py-3.5 bg-[#EFF5FE] border-t border-[#3B6FE8]/15 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <Terminal className="w-4 h-4 text-[#3B6FE8] shrink-0" aria-hidden="true" />
                <p
                  data-testid="sdk-stdout"
                  className="font-mono text-[11.5px] sm:text-[12px] text-[#17191C] tabular-nums truncate"
                >
                  {snippet.stdout}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReplayCount((c) => c + 1)}
                className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-white hover:bg-[#DCE8FD]/60 border border-[#3B6FE8]/25 font-mono text-[11px] font-medium text-[#2E5CD1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8]"
              >
                <Play className="w-3 h-3" aria-hidden="true" />
                <span>Replay #{replayCount}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
