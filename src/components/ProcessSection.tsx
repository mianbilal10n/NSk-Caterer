import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const StepIllustration: React.FC<{ stepIndex: number }> = ({ stepIndex }) => {
  switch (stepIndex) {
    case 0:
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#D4A52C]" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="14" y="10" width="36" height="44" rx="4" />
          <path d="M24 22 H40 M24 30 H36 M24 38 H32" strokeLinecap="round" />
          <circle cx="44" cy="44" r="8" fill="#0B0B0B" stroke="#E8C766" />
          <path d="M41 44 L43.5 46.5 L47.5 41.5" stroke="#E8C766" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#D4A52C]" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 18 H44 V38 H24 L14 46 V38 H12 Z" strokeLinejoin="round" />
          <path d="M30 28 H52 V46 H46 V52 L38 46 H30 Z" fill="#0B0B0B" stroke="#E8C766" strokeLinejoin="round" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#D4A52C]" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M14 40 C14 26, 22 20, 32 20 C42 20, 50 26, 50 40 Z" />
          <circle cx="32" cy="16" r="3" fill="#E8C766" stroke="none" />
          <path d="M8 42 H56" stroke="#E8C766" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 48 H46" strokeLinecap="round" strokeOpacity="0.65" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#D4A52C]" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M32 10 L36 22 L49 22 L38.5 30 L42.5 43 L32 35 L21.5 43 L25.5 30 L15 22 L28 22 Z" strokeLinejoin="round" />
          <circle cx="32" cy="52" r="2" fill="#E8C766" stroke="none" />
        </svg>
      );
  }
};

export const ProcessSection: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="relative w-full py-20 lg:py-28 bg-[#0B0B0B] text-[#F8F3E9] border-t border-[#D4A52C]/20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            className={`text-xs tracking-[0.24em] text-[#D4A52C] font-medium uppercase mb-3 ${
              isRtl ? 'font-urdu text-sm tracking-normal' : ''
            }`}
          >
            {t.process.eyebrow}
          </p>
          <h2
            className={`text-[#F8F3E9] font-semibold [text-wrap:balance] ${
              isRtl
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.7]'
                : 'font-cinzel text-3xl sm:text-4xl lg:text-[42px]'
            }`}
          >
            {t.process.heading}
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base text-[#E9DDC8]/80 leading-relaxed ${
              isRtl ? 'font-urdu text-base leading-[2]' : ''
            }`}
          >
            {t.process.subheading}
          </p>
        </div>

        {/* 4 Steps Connected by a Gold Line */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-transparent via-[#D4A52C]/65 to-transparent"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.process.steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative flex flex-col items-center text-center p-6 bg-[#050505] border border-[#D4A52C]/25 rounded-sm"
              >
                <div className="relative z-10 w-24 h-24 rounded-full bg-[#0B0B0B] border border-[#D4A52C]/55 flex items-center justify-center mb-5 shadow-[0_0_24px_rgba(212,165,44,0.12)]">
                  <StepIllustration stepIndex={idx} />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#D4A52C] text-[#050505] text-xs font-semibold flex items-center justify-center tabular-nums">
                    {step.num}
                  </span>
                </div>

                <h3
                  className={`text-[#E8C766] font-semibold mb-2.5 ${
                    isRtl ? 'font-urdu text-xl leading-[1.8]' : 'font-cinzel text-lg'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`text-sm text-[#E9DDC8]/80 leading-relaxed ${
                    isRtl ? 'font-urdu text-sm leading-[2]' : ''
                  }`}
                >
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
