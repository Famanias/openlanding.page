'use client';

import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { TACTILE_SPRING } from './MotionPrimitives';

interface DisclosureProps {
  label: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

export function Disclosure({
  label,
  children,
  defaultOpen = false,
  className = '',
}: DisclosureProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const shouldReduce = useReducedMotion() ?? false;

  return (
    <div className={`border-t border-rule-light ${className}`.trim()}>
      <motion.button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        whileHover={shouldReduce ? undefined : { x: 2 }}
        whileTap={shouldReduce ? undefined : { scale: 0.99 }}
        transition={TACTILE_SPRING}
        className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl py-2 text-left text-sm font-medium text-ink transition-colors duration-[var(--dur-micro)] hover:text-accent"
      >
        <span className="whitespace-nowrap">{label}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={TACTILE_SPRING}
          className="inline-flex shrink-0"
        >
          <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
        </motion.span>
      </motion.button>
      <div id={panelId} className="la-disclosure-panel" data-open={open ? 'true' : 'false'}>
        <div className="la-disclosure-inner">
          <div className="pb-3 pt-1 text-sm text-ink-secondary">{children}</div>
        </div>
      </div>
    </div>
  );
}
