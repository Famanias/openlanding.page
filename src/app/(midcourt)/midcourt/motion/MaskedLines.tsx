export interface MaskedLinesProps {
  lines: readonly string[];
  className?: string;
}

export function MaskedLines({ lines, className = "" }: MaskedLinesProps) {
  return (
    <span className={className} aria-label={lines.join(" ")}>
      {lines.map((line, idx) => (
        <span key={idx} className="mc-mask-line" aria-hidden="true">
          <span>{line}</span>
        </span>
      ))}
    </span>
  );
}
