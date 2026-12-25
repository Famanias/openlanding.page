export function BreakerMark({ restored = false, className }: { restored?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="2.2" />
      <rect
        x="8"
        y="6.5"
        width="12"
        height="3.5"
        rx="1"
        fill={restored ? "#0E7C42" : "#E84112"}
      />
      <rect
        x="8"
        y={restored ? "12" : "16"}
        width="12"
        height="5.5"
        rx="1"
        fill="currentColor"
      />
    </svg>
  );
}

export function BreakerLockup({ restored = false }: { restored?: boolean }) {
  return (
    <span className="bk-lockup">
      <BreakerMark restored={restored} className="bk-mark" />
      <span className="bk-wordmark">BREAKER</span>
    </span>
  );
}
