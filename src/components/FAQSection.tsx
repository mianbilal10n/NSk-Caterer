import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const FAQSection: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full py-20 lg:py-28 bg-[#050505] text-[#F8F3E9] border-t border-[#D4A52C]/15"
    >
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p
            className={`text-xs tracking-[0.24em] text-[#D4A52C] font-medium uppercase mb-3 ${
              isRtl ? 'font-urdu text-sm tracking-normal' : ''
            }`}
          >
            {t.faq.eyebrow}
          </p>
          <h2
            className={`text-[#F8F3E9] font-semibold [text-wrap:balance] ${
              isRtl
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.7]'
                : 'font-cinzel text-3xl sm:text-4xl lg:text-[42px]'
            }`}
          >
            {t.faq.heading}
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base text-[#E9DDC8]/80 leading-relaxed ${
              isRtl ? 'font-urdu text-base leading-[2]' : ''
            }`}
          >
            {t.faq.subheading}
          </p>
        </div>

        <div className="divide-y divide-[#D4A52C]/20 border-y border-[#D4A52C]/25">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-btn-${idx}`;

            return (
              <div key={item.q} className="bg-transparent">
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className={`w-full py-5 px-2 sm:px-4 flex items-center justify-between gap-4 text-left hover:text-[#E8C766] transition-colors cursor-pointer ${
                    isRtl ? 'text-right' : 'text-left'
                  }`}
                >
                  <span
                    className={`text-base sm:text-lg font-medium ${
                      isOpen ? 'text-[#E8C766]' : 'text-[#F8F3E9]'
                    } ${isRtl ? 'font-urdu leading-[1.9]' : 'font-cormorant sm:text-xl'}`}
                  >
                    {item.q}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-[#D4A52C] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 1, height: 'auto' }
                      }
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p
                        className={`px-2 sm:px-4 pb-6 text-sm sm:text-base text-[#E9DDC8]/82 leading-relaxed ${
                          isRtl ? 'font-urdu text-base leading-[2.1]' : ''
                        }`}
                      >
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
