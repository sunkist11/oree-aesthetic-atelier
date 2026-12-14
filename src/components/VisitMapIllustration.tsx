interface VisitMapIllustrationProps {
  className?: string;
}

export function VisitMapIllustration({ className = '' }: VisitMapIllustrationProps) {
  return (
    <figure className={`w-full overflow-hidden border border-[#D9CFC3] bg-[#EFE9DF] ${className}`}>
      <svg
        viewBox="0 0 720 460"
        className="w-full h-auto block"
        role="img"
        aria-label="오레 에스테틱 아틀리에 가상 약도 일러스트: 샘플역 3번 출구 도보 4분, 숲길역 2번 출구 도보 6분, 샘플로 00 위치 안내"
      >
        {/* Background paper canvas */}
        <rect width="720" height="460" fill="#EFE9DF" />

        {/* Soft architectural city blocks */}
        <rect x="44" y="38" width="160" height="106" rx="4" fill="#E6DDD0" />
        <rect x="242" y="38" width="194" height="106" rx="4" fill="#E6DDD0" />
        <rect x="476" y="38" width="200" height="106" rx="4" fill="#E6DDD0" />

        <rect x="44" y="186" width="160" height="114" rx="4" fill="#E6DDD0" />
        {/* Park area in muted sage */}
        <rect x="242" y="186" width="194" height="114" rx="4" fill="#DDE3D6" />
        <rect x="476" y="186" width="200" height="114" rx="4" fill="#E6DDD0" />

        <rect x="44" y="338" width="160" height="86" rx="4" fill="#E6DDD0" />
        <rect x="242" y="338" width="194" height="86" rx="4" fill="#E6DDD0" />
        <rect x="476" y="338" width="200" height="86" rx="4" fill="#E6DDD0" />

        {/* Subtle trees in the sage park (오레 숲길 공원) */}
        <g opacity="0.72">
          <circle cx="282" cy="232" r="14" fill="#A3AE9A" />
          <circle cx="305" cy="248" r="11" fill="#929F88" />
          <circle cx="394" cy="222" r="16" fill="#A3AE9A" />
          <circle cx="372" cy="245" r="10" fill="#B5BFAE" />
          <circle cx="338" cy="272" r="12" fill="#A3AE9A" />
        </g>

        {/* Horizontal & vertical streets */}
        <path d="M0 165 H720" stroke="#F6F2EC" strokeWidth="26" />
        <path d="M0 318 H720" stroke="#F6F2EC" strokeWidth="22" />
        <path d="M222 0 V460" stroke="#F6F2EC" strokeWidth="24" />
        <path d="M456 0 V460" stroke="#F6F2EC" strokeWidth="26" />

        {/* Hairline road center guides */}
        <path d="M0 165 H720" stroke="#D9CFC3" strokeWidth="1" strokeDasharray="6 6" />
        <path d="M456 0 V460" stroke="#D9CFC3" strokeWidth="1" strokeDasharray="6 6" />

        {/* Walking path from Sample Station to ORÉE */}
        <path
          d="M150 318 H456 V165 H538"
          fill="none"
          stroke="#5E6B55"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Road labels */}
        <text
          x="105"
          y="169"
          fill="#6E5F58"
          fontSize="11"
          letterSpacing="1.6"
          fontFamily="Pretendard, sans-serif"
        >
          샘플로 · SAMPLE-RO
        </text>
        <text
          x="338"
          y="255"
          textAnchor="middle"
          fill="#55614C"
          fontSize="11"
          fontFamily="Pretendard, sans-serif"
        >
          숲길 소공원 (Sample)
        </text>
        <text
          x="468"
          y="88"
          fill="#6E5F58"
          fontSize="10.5"
          fontFamily="Pretendard, sans-serif"
          transform="rotate(90 468 88)"
        >
          아틀리에길
        </text>

        {/* Sample Station marker */}
        <g transform="translate(150, 318)">
          <circle r="11" fill="#F6F2EC" stroke="#3B2F2A" strokeWidth="1.5" />
          <text
            y="4"
            textAnchor="middle"
            fill="#3B2F2A"
            fontSize="10"
            fontWeight="600"
            fontFamily="Pretendard, sans-serif"
          >
            S
          </text>
          <rect x="-56" y="18" width="112" height="36" rx="2" fill="#F6F2EC" stroke="#D9CFC3" />
          <text
            y="34"
            textAnchor="middle"
            fill="#3B2F2A"
            fontSize="11"
            fontWeight="500"
            fontFamily="Pretendard, sans-serif"
          >
            샘플역 3번 출구
          </text>
          <text
            y="48"
            textAnchor="middle"
            fill="#6E5F58"
            fontSize="10"
            fontFamily="Pretendard, sans-serif"
          >
            도보 4분 (Sample)
          </text>
        </g>

        {/* Supgil Station marker */}
        <g transform="translate(222, 86)">
          <circle r="9" fill="#F6F2EC" stroke="#6E5F58" strokeWidth="1.3" />
          <text
            y="3.5"
            textAnchor="middle"
            fill="#6E5F58"
            fontSize="9"
            fontWeight="600"
            fontFamily="Pretendard, sans-serif"
          >
            S
          </text>
          <text
            x="16"
            y="4"
            fill="#6E5F58"
            fontSize="10.5"
            fontFamily="Pretendard, sans-serif"
          >
            숲길역 2번 출구 (도보 6분)
          </text>
        </g>

        {/* ORÉE Atelier Destination Pin */}
        <g transform="translate(556, 146)">
          <circle r="28" fill="#A3AE9A" opacity="0.24" />
          <circle r="15" fill="#3B2F2A" />
          {/* Minimal leaf inside pin */}
          <path
            d="M5.2 -5.2C1.2 -5 -2.2 -3 -3.8 0.5C-4.3 1.5 -4.6 2.6 -4.6 3.8C-3.4 3.8 -2.3 3.5 -1.3 3C2.2 1.4 4.3 -1.7 5.2 -5.2Z"
            stroke="#F6F2EC"
            strokeWidth="1.2"
            fill="none"
          />
          <rect x="-78" y="24" width="156" height="44" rx="2" fill="#3B2F2A" />
          <text
            y="43"
            textAnchor="middle"
            fill="#F6F2EC"
            fontSize="13"
            letterSpacing="2.4"
            fontFamily="Cormorant Garamond, Georgia, serif"
          >
            ORÉE ATELIER
          </text>
          <text
            y="59"
            textAnchor="middle"
            fill="#E8DFD3"
            fontSize="10"
            fontFamily="Pretendard, sans-serif"
          >
            서울특별시 OO구 샘플로 00, 2층
          </text>
        </g>

        {/* Minimal Compass North indicator */}
        <g transform="translate(656, 404)">
          <circle r="18" fill="none" stroke="#D9CFC3" strokeWidth="1" />
          <path d="M0 -10 V10 M-4 -3 L0 -10 L4 -3" stroke="#3B2F2A" strokeWidth="1.1" fill="none" />
          <text
            y="-22"
            textAnchor="middle"
            fill="#6E5F58"
            fontSize="9"
            letterSpacing="1.5"
            fontFamily="Cormorant Garamond, Georgia, serif"
          >
            N
          </text>
        </g>

        {/* Corner Sample Map caption */}
        <text
          x="44"
          y="444"
          fill="#6E5F58"
          fontSize="10"
          letterSpacing="0.8"
          fontFamily="Pretendard, sans-serif"
        >
          ILLUSTRATED SAMPLE MAP · 포트폴리오용 가상 위치 안내
        </text>
      </svg>
    </figure>
  );
}
