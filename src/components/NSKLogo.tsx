import React, { useId } from 'react';

interface NSKLogoProps {
  variant?: 'navbar' | 'full' | 'emblem';
  className?: string;
}

export const NSKLogo: React.FC<NSKLogoProps> = ({ variant = 'navbar', className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const goldGradId = `nsk-gold-${uid}`;
  const goldDeepId = `nsk-gold-deep-${uid}`;

  const renderEmblemSvg = (sizeClass: string) => (
    <svg
      viewBox="0 0 220 220"
      className={sizeClass}
      role="img"
      aria-label="NSK Caterers & Event Planner Crest"
    >
      <defs>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5DE93" />
          <stop offset="35%" stopColor="#D4A52C" />
          <stop offset="70%" stopColor="#A77B24" />
          <stop offset="100%" stopColor="#E8C766" />
        </linearGradient>
        <linearGradient id={goldDeepId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8E6518" />
          <stop offset="50%" stopColor="#D4A52C" />
          <stop offset="100%" stopColor="#F2D77E" />
        </linearGradient>
      </defs>

      {/* Deep Black Circular Emblem */}
      <circle cx="110" cy="110" r="106" fill="#050505" />

      {/* Outer Metallic Gold Concentric Rings */}
      <circle
        cx="110"
        cy="110"
        r="102"
        fill="none"
        stroke={`url(#${goldGradId})`}
        strokeWidth="2.5"
      />
      <circle
        cx="110"
        cy="110"
        r="95"
        fill="none"
        stroke={`url(#${goldDeepId})`}
        strokeWidth="1"
        strokeOpacity="0.85"
      />

      {/* Top Ornamental Crown Flourish */}
      <path
        d="M84 32 C94 24, 104 26, 110 20 C116 26, 126 24, 136 32 C126 31, 118 33, 110 37 C102 33, 94 31, 84 32 Z"
        fill={`url(#${goldGradId})`}
      />
      <circle cx="110" cy="15" r="2.2" fill={`url(#${goldGradId})`} />

      {/* Golden Royal Serving Cloche */}
      <g transform="translate(0, 2)">
        {/* Cloche Finial / Crown Knob */}
        <circle cx="110" cy="44" r="4.5" fill={`url(#${goldGradId})`} />
        <path
          d="M106 49 L114 49 L112 53 L108 53 Z"
          fill={`url(#${goldDeepId})`}
        />
        {/* Cloche Dome */}
        <path
          d="M66 84 C66 60, 86 50, 110 50 C134 50, 154 60, 154 84 Z"
          fill="none"
          stroke={`url(#${goldGradId})`}
          strokeWidth="2.4"
        />
        {/* Cloche Inner Shine Arc */}
        <path
          d="M75 80 C77 65, 91 57, 108 56"
          fill="none"
          stroke="#F5DE93"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        {/* Cloche Platter Rim */}
        <path
          d="M54 85 L166 85 C162 90, 154 92, 110 92 C66 92, 58 90, 54 85 Z"
          fill={`url(#${goldGradId})`}
        />
        {/* Subtle Cloche Base Line */}
        <line
          x1="74"
          y1="95"
          x2="146"
          y2="95"
          stroke={`url(#${goldDeepId})`}
          strokeWidth="1"
          strokeOpacity="0.8"
        />
      </g>

      {/* Large Royal NSK Initials */}
      <text
        x="110"
        y="137"
        textAnchor="middle"
        fill={`url(#${goldGradId})`}
        fontFamily="Cinzel, Georgia, serif"
        fontWeight="700"
        fontSize="44"
        letterSpacing="5"
      >
        NSK
      </text>

      {/* Ornamental Side Flourishes flanking divider */}
      <path
        d="M36 149 Q54 143 68 149 L152 149 Q166 143 184 149"
        fill="none"
        stroke={`url(#${goldGradId})`}
        strokeWidth="1.2"
      />
      <circle cx="110" cy="149" r="2.2" fill={`url(#${goldGradId})`} />

      {/* CATERERS & EVENT PLANNER Wordmark */}
      <text
        x="110"
        y="165"
        textAnchor="middle"
        fill="#E8C766"
        fontFamily="Cinzel, Georgia, serif"
        fontWeight="600"
        fontSize="8.6"
        letterSpacing="1.6"
      >
        CATERERS &amp; EVENT PLANNER
      </text>

      {/* PREMIUM CATERING SERVICES Tagline */}
      <text
        x="110"
        y="179"
        textAnchor="middle"
        fill="#D4A52C"
        fontFamily="Jost, sans-serif"
        fontWeight="500"
        fontSize="6.4"
        letterSpacing="2.2"
        opacity="0.92"
      >
        PREMIUM CATERING SERVICES
      </text>

      {/* Bottom Ornamental Scroll Flourish */}
      <path
        d="M78 189 C90 196, 102 192, 110 198 C118 192, 130 196, 142 189"
        fill="none"
        stroke={`url(#${goldGradId})`}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="110" cy="202" r="1.8" fill={`url(#${goldGradId})`} />
    </svg>
  );

  if (variant === 'emblem') {
    return <div className={`inline-flex items-center justify-center ${className}`}>{renderEmblemSvg('w-20 h-20')}</div>;
  }

  if (variant === 'full') {
    return (
      <div className={`inline-flex flex-col items-center text-center gap-3 ${className}`}>
        {renderEmblemSvg('w-28 h-28 sm:w-32 sm:h-32 drop-shadow-[0_0_24px_rgba(212,165,44,0.22)]')}
      </div>
    );
  }

  // Navbar lockup: crisp circular emblem + single-line wordmark
  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      {renderEmblemSvg('w-11 h-11 sm:w-12 sm:h-12 shrink-0')}
      <span className="font-cinzel text-sm sm:text-base font-semibold tracking-[0.16em] text-[#E8C766] whitespace-nowrap">
        NSK CATERERS
      </span>
    </div>
  );
};
