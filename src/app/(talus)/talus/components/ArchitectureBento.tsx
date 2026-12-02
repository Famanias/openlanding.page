'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SpecularCard } from './SpecularCard';

const PRECISION_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const LATENCY_BARS = [
  { x: 24, y: 54, h: 20, fill: 'rgba(148,163,184,0.22)', active: false },
  { x: 46, y: 42, h: 32, fill: 'rgba(148,163,184,0.3)', active: false },
  { x: 68, y: 24, h: 50, fill: '#3B82F6', active: true },
  { x: 90, y: 14, h: 60, fill: '#60A5FA', active: true },
  { x: 112, y: 28, h: 46, fill: '#2563EB', active: true },
  { x: 134, y: 48, h: 26, fill: 'rgba(148,163,184,0.28)', active: false },
  { x: 156, y: 60, h: 14, fill: 'rgba(148,163,184,0.18)', active: false },
  { x: 178, y: 66, h: 8, fill: 'rgba(148,163,184,0.12)', active: false },
];

function LatencyDiagram({ reduced }: { reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 260 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-[84px]"
    >
      <line x1="12" y1="74" x2="248" y2="74" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
      <line x1="12" y1="44" x2="248" y2="44" stroke="rgba(148,163,184,0.08)" strokeDasharray="3 3" />
      <line x1="12" y1="16" x2="248" y2="16" stroke="rgba(148,163,184,0.08)" strokeDasharray="3 3" />

      {LATENCY_BARS.map((bar, idx) => (
        <motion.rect
          key={bar.x}
          x={bar.x}
          y={bar.y}
          width="14"
          height={bar.h}
          rx="2"
          fill={bar.fill}
          style={{ transformOrigin: `${bar.x + 7}px 74px` }}
          initial={reduced ? false : { scaleY: 0.2, opacity: 0.4 }}
          whileInView={{ scaleY: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          animate={
            !reduced && bar.active
              ? { scaleY: [1, 1.06, 0.97, 1] }
              : undefined
          }
          transition={
            !reduced && bar.active
              ? {
                  scaleY: {
                    duration: 3.4,
                    delay: idx * 0.22,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  opacity: { duration: 0.45, delay: idx * 0.04, ease: PRECISION_EASE },
                }
              : { duration: 0.45, delay: idx * 0.04, ease: PRECISION_EASE }
          }
        />
      ))}

      <line x1="97" y1="6" x2="97" y2="74" stroke="#DBEAFE" strokeWidth="1" strokeDasharray="2 2" />
      {!reduced && (
        <motion.circle
          cx="97"
          r="2.4"
          fill="#DBEAFE"
          animate={{ cy: [14, 70, 14], opacity: [0.95, 0.35, 0.95] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
      <text x="198" y="24" fill="#93C5FD" fontSize="9.5" fontFamily="monospace">
        p50 34ms
      </text>
      <text x="198" y="38" fill="#64748B" fontSize="8.5" fontFamily="monospace">
        p99 39ms
      </text>
    </svg>
  );
}

function AirGapDiagram({ reduced }: { reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 260 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-[84px]"
    >
      {/* Internal LAN Node */}
      <rect x="12" y="22" width="84" height="44" rx="6" fill="#05070A" stroke="rgba(148,163,184,0.3)" />
      <text x="24" y="41" fill="#F8FAFC" fontSize="9" fontFamily="monospace">
        LAN ENCLAVE
      </text>
      <text x="24" y="55" fill="#93C5FD" fontSize="8" fontFamily="monospace">
        10.40.0.14
      </text>

      {/* Connector to Air-Gap Barrier */}
      <line x1="96" y1="44" x2="122" y2="44" stroke="#60A5FA" strokeWidth="1.4" />
      <motion.circle
        cx="122"
        cy="44"
        r="2.5"
        fill="#60A5FA"
        animate={reduced ? undefined : { opacity: [0.5, 1, 0.5], r: [2.2, 3.2, 2.2] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Physical Air-Gap Double Wall + Quiet Sweeping Scanline */}
      <line x1="130" y1="12" x2="130" y2="74" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="138" y1="12" x2="138" y2="74" stroke="rgba(148,163,184,0.25)" strokeWidth="1" />
      {!reduced && (
        <motion.line
          x1="126"
          x2="142"
          stroke="#DBEAFE"
          strokeWidth="1.6"
          strokeLinecap="round"
          animate={{ y1: [14, 70, 14], y2: [14, 70, 14], opacity: [0.2, 0.95, 0.2] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
      <text x="111" y="84" fill="#93C5FD" fontSize="7.5" fontFamily="monospace">
        0B EGRESS
      </text>

      {/* Blocked External WAN */}
      <line x1="146" y1="44" x2="170" y2="44" stroke="rgba(100,116,139,0.35)" strokeWidth="1.2" strokeDasharray="2 3" />
      <path d="M154 39L162 49M162 39L154 49" stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="172" y="22" width="76" height="44" rx="6" fill="#05070A" stroke="rgba(100,116,139,0.22)" strokeDasharray="3 3" />
      <text x="184" y="41" fill="#64748B" fontSize="9" fontFamily="monospace">
        PUBLIC WAN
      </text>
      <text x="184" y="55" fill="#475569" fontSize="8" fontFamily="monospace">
        DISCONNECTED
      </text>
    </svg>
  );
}

function VectorRagDiagram({ reduced }: { reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 260 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-[84px]"
    >
      {/* Mesh edges */}
      <path
        d="M36 58 L84 26 L138 56 L192 24 L228 52 M36 58 L92 66 L138 56 L186 68 L228 52 M84 26 L146 22 L192 24"
        stroke="rgba(148,163,184,0.22)"
        strokeWidth="1"
      />
      {/* Active HNSW retrieval path */}
      <motion.path
        d="M36 58 L84 26 L146 22 L192 24"
        stroke="#60A5FA"
        strokeWidth="1.6"
        initial={reduced ? false : { pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: PRECISION_EASE }}
      />
      {/* Nodes */}
      <circle cx="36" cy="58" r="4" fill="#090D14" stroke="#60A5FA" strokeWidth="1.5" />
      <motion.circle
        cx="84"
        cy="26"
        r="4.5"
        fill="#2563EB"
        stroke="#DBEAFE"
        strokeWidth="1.2"
        animate={reduced ? undefined : { opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle
        cx="146"
        cy="22"
        r="4.5"
        fill="#2563EB"
        stroke="#DBEAFE"
        strokeWidth="1.2"
        animate={reduced ? undefined : { opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.6, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="192" cy="24" r="5" fill="#60A5FA" />
      <motion.circle
        cx="192"
        cy="24"
        r="9"
        stroke="rgba(96,165,250,0.45)"
        strokeWidth="1"
        animate={
          reduced
            ? undefined
            : { r: [7, 13, 7], opacity: [0.65, 0.12, 0.65] }
        }
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="92" cy="66" r="3.2" fill="#1E293B" stroke="rgba(148,163,184,0.45)" />
      <circle cx="138" cy="56" r="3.2" fill="#1E293B" stroke="rgba(148,163,184,0.45)" />
      <circle cx="186" cy="68" r="3.2" fill="#1E293B" stroke="rgba(148,163,184,0.45)" />
      <circle cx="228" cy="52" r="3.2" fill="#1E293B" stroke="rgba(148,163,184,0.45)" />
      <text x="172" y="13" fill="#93C5FD" fontSize="8" fontFamily="monospace">
        top-k: 0.96
      </text>
      <text x="16" y="79" fill="#64748B" fontSize="8" fontFamily="monospace">
        QDRANT HNSW · COSINE
      </text>
    </svg>
  );
}

function DistillationPipelineDiagram({ reduced }: { reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 540 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-auto"
    >
      {/* Stage 1: Private Corpus */}
      <rect x="8" y="20" width="136" height="80" rx="8" fill="#05070A" stroke="rgba(148,163,184,0.24)" />
      <text x="22" y="42" fill="#64748B" fontSize="9" fontFamily="monospace">
        01. LOCAL CORPUS
      </text>
      <text x="22" y="61" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="500">
        Domain Traces
      </text>
      <text x="22" y="80" fill="#94A3B8" fontSize="9" fontFamily="monospace">
        PDF · SQL · Git
      </text>

      {/* Arrow 1 + Flowing Packet */}
      <line x1="144" y1="60" x2="188" y2="60" stroke="#60A5FA" strokeWidth="1.4" />
      <path d="M182 55L189 60L182 65" stroke="#60A5FA" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      {!reduced && (
        <motion.circle
          cy="60"
          r="2.4"
          fill="#DBEAFE"
          animate={{ cx: [148, 186], opacity: [0, 1, 0] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Stage 2: LoRA Adapter */}
      <rect x="192" y="16" width="152" height="88" rx="8" fill="#05070A" stroke="rgba(96,165,250,0.55)" />
      <line x1="208" y1="16" x2="328" y2="16" stroke="#93C5FD" strokeWidth="1.5" />
      <text x="206" y="40" fill="#93C5FD" fontSize="9" fontFamily="monospace">
        02. RANK-16 LORA
      </text>
      <text x="206" y="60" fill="#FFFFFF" fontSize="11.5" fontFamily="sans-serif" fontWeight="500">
        On-Box Distillation
      </text>
      <text x="206" y="80" fill="#94A3B8" fontSize="9" fontFamily="monospace">
        BF16 -&gt; AWQ 4-bit
      </text>

      {/* Arrow 2 + Flowing Packet */}
      <line x1="344" y1="60" x2="388" y2="60" stroke="#60A5FA" strokeWidth="1.4" />
      <path d="M382 55L389 60L382 65" stroke="#60A5FA" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      {!reduced && (
        <motion.circle
          cy="60"
          r="2.4"
          fill="#DBEAFE"
          animate={{ cx: [348, 386], opacity: [0, 1, 0] }}
          transition={{ duration: 2.1, delay: 1.05, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Stage 3: Production Weights */}
      <rect x="392" y="20" width="140" height="80" rx="8" fill="#05070A" stroke="rgba(148,163,184,0.24)" />
      <text x="406" y="42" fill="#64748B" fontSize="9" fontFamily="monospace">
        03. OWNED WEIGHTS
      </text>
      <text x="406" y="61" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="500">
        talus-14b-q4
      </text>
      <text x="406" y="80" fill="#93C5FD" fontSize="9" fontFamily="monospace">
        34ms · SHA-256 Locked
      </text>
    </svg>
  );
}

export function ArchitectureBento() {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <section id="architecture" className="max-w-[1180px] mx-auto px-6 py-24">
      {/* Full-Width Top-Aligned Section Header */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.48, ease: PRECISION_EASE }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/[0.06]"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#93C5FD] tracking-wide">
            Architecture
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white leading-[1.12] text-balance">
            Deploy Anything.{' '}
            <span className="font-normal text-slate-400">Keep Everything.</span>
          </h2>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed max-w-md">
          Talus replaces fragile cloud API wrappers with silent, deterministic
          hardware nodes engineered for private RAG and fine-tuned small models.
        </p>
      </motion.div>

      {/* Equal 3-Column Hardware Architecture Strip with Specular Glow + Animated SVGs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <SpecularCard featured delay={0.04} className="p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#93C5FD]">
                01 · Latency
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                Unified Memory
              </span>
            </div>
            <h3 className="mt-3 text-lg font-medium tracking-[-0.02em] text-white">
              Sub-40ms Engine
            </h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Quantized 8B–32B models mapped directly to unified memory for
              instant streaming with zero network hops.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-white/[0.06]">
            <LatencyDiagram reduced={prefersReduced} />
          </div>
        </SpecularCard>

        <SpecularCard delay={0.1} className="p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-slate-400">
                02 · Isolation
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                Hardware Gate
              </span>
            </div>
            <h3 className="mt-3 text-lg font-medium tracking-[-0.02em] text-white">
              Physical Air-Gap
            </h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Hardware-enforced egress gates ensure prompts, embeddings, and
              weights never touch external networks.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-white/[0.06]">
            <AirGapDiagram reduced={prefersReduced} />
          </div>
        </SpecularCard>

        <SpecularCard delay={0.16} className="p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-slate-400">
                03 · Retrieval
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                Embedded Index
              </span>
            </div>
            <h3 className="mt-3 text-lg font-medium tracking-[-0.02em] text-white">
              Native Qdrant RAG
            </h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Embedded Qdrant indexing ingests PDFs, schemas, and internal wikis
              locally with deterministic citations.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-white/[0.06]">
            <VectorRagDiagram reduced={prefersReduced} />
          </div>
        </SpecularCard>
      </div>

      {/* Wide Bottom Horizontal Card: Automated LoRA Distillation */}
      <SpecularCard featured delay={0.12} className="mt-4 p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <span className="text-[#93C5FD]">04 · Model Foundry</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="text-slate-400">Perpetual Weight Ownership</span>
            </div>
            <h3 className="mt-3 text-xl sm:text-2xl font-medium tracking-[-0.02em] text-white">
              Automated LoRA Distillation
            </h3>
            <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
              Built-in LoRA fine-tuning compresses complex domain workflows into
              compact, auditable quantized weights compiled directly on your
              appliance—never synced to third-party training clusters.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-slate-400">
              <span>Rank-16 Adapters</span>
              <span aria-hidden="true" className="text-slate-600">
                /
              </span>
              <span>AWQ &amp; FP8 Export</span>
              <span aria-hidden="true" className="text-slate-600">
                /
              </span>
              <span>SHA-256 Attested</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl bg-[#05070A]/80 border border-white/[0.07] p-4 sm:p-5">
              <DistillationPipelineDiagram reduced={prefersReduced} />
            </div>
          </div>
        </div>
      </SpecularCard>
    </section>
  );
}
