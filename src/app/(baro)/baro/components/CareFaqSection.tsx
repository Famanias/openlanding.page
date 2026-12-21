'use client';

import React, { useState } from 'react';
import { Plus, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { FAQ_ITEMS } from '../lib/data';

const ASSURANCE_PILLARS = [
  {
    id: 'trial',
    icon: Truck,
    title: '60-Day Brew Trial',
    body: 'Pull shots on your own counter for two full months. Return free via prepaid freight with zero restocking fees if it does not replace your daily café.',
  },
  {
    id: 'warranty',
    icon: ShieldCheck,
    title: '5-Year Bumper-to-Bumper Warranty',
    body: 'Covers boilers, brass rotary pump, PID controller, and electronics with complimentary loaner machines from our Seattle workshop.',
  },
  {
    id: 'service',
    icon: Wrench,
    title: 'Modular 15-Minute Serviceability',
    body: 'Four stainless hex bolts open the top and side enclosures. Standard commercial 58mm gaskets and quick-connect fittings keep Model 01 serviceable for decades.',
  },
];

export function CareFaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-limestone-grain text-[#171110] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl pb-12 border-b border-[#171110]/12">
          <p className="font-mono text-xs tracking-[0.1em] text-[#665B53] mb-3">
            06 · ZERO-RISK COUNTERTOP TRIAL
          </p>
          <h2
            data-reveal="mask-rise"
            className="vel-title font-display text-[#171110] tracking-[-0.02em] leading-[1.02] text-balance"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.5rem)' }}
          >
            <span className="block overflow-clip">
              <span className="reveal-line" style={{ '--i': 0 } as React.CSSProperties}>
                Engineered for a twenty-year counter life,
              </span>
            </span>
            <span className="block overflow-clip">
              <span className="reveal-line italic" style={{ '--i': 1 } as React.CSSProperties}>
                backed by honest terms.
              </span>
            </span>
          </h2>
        </div>

        {/* 3 Assurance Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[#171110]/12">
          {ASSURANCE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                data-reveal="cascade-stagger"
                style={{ '--i': idx } as React.CSSProperties}
                className={`py-8 sm:py-10 ${
                  idx > 0
                    ? 'border-t md:border-t-0 md:border-l border-[#171110]/12 md:pl-8'
                    : ''
                } ${idx < 2 ? 'md:pr-8' : ''}`}
              >
                <Icon
                  className="w-5 h-5 text-[#B98332] mb-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl text-[#171110]">{pillar.title}</h3>
                <p className="mt-3 text-sm sm:text-base text-[#665B53] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Spec & Care FAQ Accordions */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-[0.08em] text-[#665B53] mb-3">
              TECHNICAL SPECIFICATIONS &amp; CARE
            </p>
            <h3 className="font-display text-3xl text-[#171110] leading-tight">
              Questions before you clear counter space.
            </h3>
            <p className="mt-3 text-sm text-[#665B53] leading-relaxed">
              Need plumbing schematics or cabinet clearance verification? Our Seattle technicians
              answer directly at{' '}
              <a
                href="mailto:concierge@barothermal.example"
                className="baro-link text-[#171110] font-medium"
              >
                concierge@barothermal.example
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#171110]/14">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-[#171110]/14">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    onClick={() => handleToggle(item.id)}
                    className="group w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-medium text-[#171110] group-hover:text-[#2C0E16] transition-colors">
                      {item.question}
                    </span>
                    <Plus
                      aria-hidden="true"
                      strokeWidth={1.6}
                      className={`w-5 h-5 text-[#B98332] shrink-0 transition-transform duration-300 ease-out ${
                        isOpen ? 'rotate-45' : 'group-hover:rotate-45'
                      }`}
                    />
                  </button>

                  <div
                    id={`faq-answer-${item.id}`}
                    data-open={isOpen}
                    className="faq-panel"
                  >
                    <div>
                      <p className="pb-6 pr-8 text-sm sm:text-base text-[#665B53] leading-[1.68] max-w-[66ch]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
