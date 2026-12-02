'use client';

import React from 'react';

const ECOSYSTEM_ITEMS = [
  {
    name: 'OLLAMA',
    glyph: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2.5" y="4.5" width="11" height="8" rx="3.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M5.5 4.5V2.2M10.5 4.5V2.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="6" cy="8.5" r="0.9" fill="currentColor" />
        <circle cx="10" cy="8.5" r="0.9" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'QDRANT',
    glyph: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <polygon points="8,1.5 14,5 14,11 8,14.5 2,11 2,5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="8" cy="8" r="2.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'vLLM',
    glyph: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M2.5 3.5L7.5 13L13.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.5 3.5L7.8 8.2L10.5 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'POSTGRESQL',
    glyph: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <ellipse cx="8" cy="4.2" rx="5.2" ry="2.2" stroke="currentColor" strokeWidth="1.3" />
        <path d="M2.8 4.2V11.8C2.8 13 5.1 14 8 14C10.9 14 13.2 13 13.2 11.8V4.2" stroke="currentColor" strokeWidth="1.3" />
        <path d="M2.8 8C2.8 9.2 5.1 10.2 8 10.2C10.9 10.2 13.2 9.2 13.2 8" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    name: 'WIREGUARD',
    glyph: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 1.8L13.2 4V8.1C13.2 11.1 11 13.3 8 14.3C5 13.3 2.8 11.1 2.8 8.1V4L8 1.8Z" stroke="currentColor" strokeWidth="1.3" />
        <path d="M5.8 8.2L7.3 9.7L10.4 6.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'RUST',
    glyph: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 1.5V3M8 13V14.5M1.5 8H3M13 8H14.5M3.4 3.4L4.5 4.5M11.5 11.5L12.6 12.6M12.6 3.4L11.5 4.5M4.5 11.5L3.4 12.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'LINUX',
    glyph: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.8" width="11" height="10.4" rx="2" stroke="currentColor" strokeWidth="1.3" />
        <path d="M5.2 6.8L7.2 8.4L5.2 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.5 10H10.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function EcosystemStrip() {
  return (
    <section
      aria-label="Supported local runtime stack"
      className="max-w-[1000px] mx-auto py-12 px-6 border-b border-white/[0.06]"
    >
      <div className="relative">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-10">
          {ECOSYSTEM_ITEMS.map((item) => (
            <div
              key={item.name}
              className="inline-flex items-center gap-2 text-slate-200 opacity-45 hover:opacity-85 transition-opacity duration-200 select-none"
            >
              {item.glyph}
              <span className="font-mono text-xs tracking-[0.14em] font-medium">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
