'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  Database,
  CreditCard,
  SquareKanban,
  GitBranch,
  Hash,
  Layers,
  FileText,
  Webhook,
} from 'lucide-react';
import { EASE_PRECISION, SPRING_TACTILE } from './MotionPrimitives';

const STACK_PARTNERS = [
  { name: 'PostgreSQL', icon: Database },
  { name: 'Stripe', icon: CreditCard },
  { name: 'Linear', icon: SquareKanban },
  { name: 'GitHub', icon: GitBranch },
  { name: 'Slack', icon: Hash },
  { name: 'Supabase', icon: Layers },
  { name: 'Notion', icon: FileText },
  { name: 'Webhook', icon: Webhook },
];

export default function StackStrip() {
  return (
    <section
      aria-label="Operational stack integrations"
      className="bg-[#F9FAFD] py-10 border-y border-[#E6E9F2]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <p className="text-xs font-medium text-[#606575]">
          Native stack connectors
        </p>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 bg-[#E6E9F2] gap-px rounded-xl overflow-hidden border border-[#E6E9F2]">
          {STACK_PARTNERS.map(({ name, icon: Icon }, idx) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.34,
                delay: idx * 0.03,
                ease: EASE_PRECISION,
              }}
              className="group bg-white hover:bg-[#FAFBFD] transition-colors px-4 py-4 flex items-center justify-center"
            >
              <motion.div
                whileHover={{ y: -2 }}
                transition={SPRING_TACTILE}
                className="inline-flex items-center gap-2 text-[#11131A] opacity-65 group-hover:opacity-100 transition-opacity duration-200 select-none"
              >
                <Icon
                  className="w-4 h-4 shrink-0 text-[#4F46E5]/85 group-hover:text-[#4F46E5] transition-colors"
                  strokeWidth={1.85}
                />
                <span className="text-[13.5px] font-semibold tracking-[-0.02em] whitespace-nowrap">
                  {name}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
