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
  { name: 'PostgreSQL', category: 'SQL Ledger', icon: Database },
  { name: 'Stripe', category: 'Billing', icon: CreditCard },
  { name: 'Linear', category: 'Issues', icon: SquareKanban },
  { name: 'GitHub', category: 'Repos & PRs', icon: GitBranch },
  { name: 'Slack', category: 'Approvals', icon: Hash },
  { name: 'Supabase', category: 'Auth & DB', icon: Layers },
  { name: 'Notion', category: 'Knowledge', icon: FileText },
  { name: 'Webhook', category: 'HTTP Events', icon: Webhook },
];

export default function StackStrip() {
  return (
    <section
      aria-label="Operational stack integrations"
      className="bg-[#F9FAFD] py-14 border-y border-[#E6E9F2]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#606575] tracking-[0.01em]">
            Connects natively to your operational stack
          </p>
          <p className="font-mono text-[11px] text-[#8A91A6]">
            Typed OAuth &amp; scoped service-token connectors
          </p>
        </div>

        {/* Architectural Hairline Matrix */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 bg-[#E6E9F2] gap-px rounded-2xl overflow-hidden border border-[#E6E9F2] shadow-[0_6px_24px_rgba(17,19,26,0.025)]">
          {STACK_PARTNERS.map(({ name, icon: Icon }, idx) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.36,
                delay: idx * 0.035,
                ease: EASE_PRECISION,
              }}
              className="group bg-white hover:bg-[#FAFBFD] transition-colors px-4 py-5 flex items-center justify-center"
            >
              <motion.div
                whileHover={{ y: -2 }}
                transition={SPRING_TACTILE}
                className="inline-flex items-center gap-2 text-[#11131A] opacity-55 group-hover:opacity-100 transition-opacity duration-200 select-none"
              >
                <Icon
                  className="w-4 h-4 shrink-0 text-[#4F46E5]/80 group-hover:text-[#4F46E5] transition-colors"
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
