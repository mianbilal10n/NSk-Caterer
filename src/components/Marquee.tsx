import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Marquee: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const items = t.marquee;

  const renderTrack = (prefix: string) => (
    <div className="flex items-center shrink-0">
      {items.map((label, idx) => (
        <React.Fragment key={`${prefix}-${idx}`}>
          <span
            className={`px-6 sm:px-9 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-wider whitespace-nowrap transition-all duration-300 gold-stroke-text ${
              isRtl ? 'font-urdu text-2xl sm:text-4xl' : 'font-cinzel uppercase'
            }`}
          >
            {label}
          </span>
          <span
            aria-hidden="true"
            className="text-[#D4A52C] text-xl sm:text-2xl select-none"
          >
            ·
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Celebration categories"
      className="relative w-full py-7 sm:py-9 bg-[#0B0B0B] border-y border-[#D4A52C]/25 overflow-hidden marquee-wrapper"
    >
      <div className="flex w-max animate-marquee">
        {renderTrack('a')}
        {renderTrack('b')}
      </div>
    </section>
  );
};
