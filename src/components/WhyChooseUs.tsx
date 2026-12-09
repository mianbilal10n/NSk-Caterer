import React from 'react';
import { Award, CalendarCheck, Compass, Crown, Sparkles, UtensilsCrossed } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [
  UtensilsCrossed,
  CalendarCheck,
  Crown,
  Sparkles,
  Compass,
  Award,
];

export const WhyChooseUs: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      className="relative w-full py-20 lg:py-28 bg-[#F8F3E9] text-[#0B0B0B]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p
            className={`text-xs tracking-[0.24em] text-[#A77B24] font-semibold uppercase mb-3 ${
              isRtl ? 'font-urdu text-sm tracking-normal' : ''
            }`}
          >
            {t.whyChoose.eyebrow}
          </p>
          <h2
            className={`text-[#0B0B0B] font-semibold [text-wrap:balance] ${
              isRtl
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.7]'
                : 'font-cormorant text-3xl sm:text-4xl lg:text-[46px]'
            }`}
          >
            {t.whyChoose.heading}
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base text-[#242424]/82 leading-relaxed ${
              isRtl ? 'font-urdu text-base leading-[2]' : ''
            }`}
          >
            {t.whyChoose.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.whyChoose.features.map((feat, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={feat.title}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
                className="p-7 bg-[#F8F3E9] border border-[#A77B24]/30 rounded-sm hover:border-[#A77B24] transition-colors duration-200"
              >
                <div className="w-11 h-11 rounded-sm border border-[#A77B24]/45 bg-[#0B0B0B] text-[#E8C766] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3
                  className={`text-[#0B0B0B] font-semibold mb-2.5 ${
                    isRtl ? 'font-urdu text-xl leading-[1.8]' : 'font-cormorant text-2xl'
                  }`}
                >
                  {feat.title}
                </h3>
                <p
                  className={`text-sm text-[#242424]/82 leading-relaxed ${
                    isRtl ? 'font-urdu text-sm leading-[2]' : ''
                  }`}
                >
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
