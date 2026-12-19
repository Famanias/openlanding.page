'use client';

interface CairnLogoProps {
  inverted?: boolean;
  className?: string;
}

export function CairnLogo({ inverted = false, className = '' }: CairnLogoProps) {
  const stoneFill = inverted ? '#FFFFFF' : '#132D54';
  const topStoneFill = inverted ? '#93C5FD' : '#1D5BBF';
  const textColor = inverted ? 'text-white' : 'text-[#132D54]';

  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}
    >
      <svg
        width="26"
        height="22"
        viewBox="0 0 26 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Top balancing cairn stone */}
        <rect x="8.5" y="1" width="9" height="4.2" rx="2.1" fill={topStoneFill} />
        {/* Middle cairn stone */}
        <rect x="4.5" y="7.4" width="17" height="5" rx="2.5" fill={stoneFill} />
        {/* Base foundation stone */}
        <rect x="1" y="14.6" width="24" height="6" rx="3" fill={stoneFill} />
      </svg>
      <span
        className={`font-serif text-[22px] font-medium tracking-[-0.025em] leading-none ${textColor}`}
      >
        cairn
      </span>
    </span>
  );
}
