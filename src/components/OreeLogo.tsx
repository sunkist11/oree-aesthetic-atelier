interface OreeLogoProps {
  className?: string;
  inverted?: boolean;
}

export function OreeLogo({ className = '', inverted = false }: OreeLogoProps) {
  const strokeColor = inverted ? '#F6F2EC' : '#3B2F2A';
  const accentStroke = inverted ? '#E8DFD3' : '#5E6B55';

  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M19.5 4.5C13.5 4.8 8.2 7.8 5.6 13.4C4.9 14.9 4.5 16.5 4.5 18.2C6.2 18.2 7.8 17.8 9.3 17.1C14.9 14.5 18.2 9.8 19.5 4.5Z"
          stroke={accentStroke}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4.5 19.5C7.6 16.4 11.4 12.6 15.8 8.6"
          stroke={strokeColor}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-[1.45rem] font-medium tracking-[0.18em] leading-none ${
          inverted ? 'text-[#F6F2EC]' : 'text-[#3B2F2A]'
        }`}
      >
        ORÉE
      </span>
    </span>
  );
}
