'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/caleraData';
import { KILN_EASE, MaskLineReveal } from './KilnMotion';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="surface-paper-2 faq-section scroll-band"
      aria-labelledby="faq-heading"
    >
      <div className="container-calera flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 id="faq-heading">
            <MaskLineReveal lines={['Kiln, glazing, and installation questions']} />
          </h2>
        </div>

        <div
          className="flex flex-col"
          style={{ borderTop: '1px solid var(--color-rule-light)' }}
        >
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span>{item.question}</span>
                  <motion.span
                    className="inline-flex shrink-0"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: KILN_EASE }}
                  >
                    <ChevronDown
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </motion.span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-label={item.question}
                  className={`faq-panel ${isOpen ? 'is-open' : ''}`.trim()}
                >
                  <div className="faq-panel-inner">
                    <p
                      className="prose-limit pb-5 text-base"
                      style={{ color: 'var(--color-ink-secondary)' }}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
