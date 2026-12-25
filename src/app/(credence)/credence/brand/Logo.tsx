/** Three report sheets sliding into register; the front one is the version that's right. */
export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="11.75" y="2.75" width="17.5" height="21.5" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".45" />
      <rect x="7.25" y="5.25" width="17.5" height="21.5" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".75" />
      <rect x="2" y="7" width="19" height="23" rx="3" fill="var(--color-mint)" />
      <path d="M6.5 14h10M6.5 18.5h10M6.5 23h6" stroke="var(--color-navy)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="crd-logo inline-flex items-center gap-2.5">
      <Mark />
      <span className="text-[1.375rem] font-[680] tracking-[-0.03em]">Credence</span>
    </span>
  );
}
