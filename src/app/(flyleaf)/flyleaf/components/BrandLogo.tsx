'use client';

interface BrandLogoProps {
  inverted?: boolean;
  className?: string;
}

export function BrandLogo({ inverted = false, className = '' }: BrandLogoProps) {
  const strokeColor = inverted ? '#E6EFEA' : '#15362B';
  const fillLight = inverted ? 'rgba(230, 239, 234, 0.14)' : '#E6EFEA';
  const fillFold = inverted ? '#9BB5A8' : '#3C5A4E';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Back right sheet with folded dog-ear corner */}
        <path
          d="M14 5.5H20.5L24.5 9.5V22.5H14V5.5Z"
          fill={fillLight}
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Dog-ear fold triangle */}
        <path
          d="M20.5 5.5V9.5H24.5L20.5 5.5Z"
          fill={fillFold}
          stroke={strokeColor}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        {/* Front left angled turning flyleaf page */}
        <path
          d="M4.5 3.5L14 6.5V24.5L4.5 21V3.5Z"
          fill={inverted ? '#1E4A3B' : '#F4F7F4'}
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Subtle spine crease */}
        <path
          d="M14 6.5V24.5"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-serif text-[26px] leading-none tracking-[-0.025em] font-normal whitespace-nowrap ${
          inverted ? 'text-[#FBFBF8]' : 'text-[#15362B]'
        }`}
      >
        flyleaf
      </span>
    </span>
  );
}
