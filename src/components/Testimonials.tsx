import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TESTIMONIALS_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

export const Testimonials: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  // Strictly hide empty/unconfigured testimonial cards until genuine reviews are provided
  const verifiedTestimonials = TESTIMONIALS_CONFIG.filter(
    (item) => item.quote.trim().length > 0 && item.author.trim().length > 0
  );

  const current =
    verifiedTestimonials.length > 0
      ? verifiedTestimonials[activeIndex % verifiedTestimonials.length]
      : null;

  return (
    <section
      id="testimonials"
      className="relative w-full py-20 lg:py-24 bg-[#F8F3E9] text-[#0B0B0B]"
    >
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p
          className={`text-xs tracking-[0.24em] text-[#A77B24] font-semibold uppercase mb-3 ${
            isRtl ? 'font-urdu text-sm tracking-normal' : ''
          }`}
        >
          {t.testimonials.eyebrow}
        </p>
        <h2
          className={`text-[#0B0B0B] font-semibold mb-10 [text-wrap:balance] ${
            isRtl
              ? 'font-urdu text-3xl sm:text-4xl leading-[1.7]'
              : 'font-cormorant text-3xl sm:text-4xl lg:text-[44px]'
          }`}
        >
          {t.testimonials.heading}
        </h2>

        {current ? (
          <div className="relative bg-[#F8F3E9] border border-[#A77B24]/35 rounded-sm px-6 py-10 sm:px-12 sm:py-12">
            <Quote
              aria-hidden="true"
              className="w-9 h-9 text-[#A77B24]/45 mx-auto mb-6"
            />

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <p
                  className={`text-xl sm:text-2xl lg:text-[28px] text-[#0B0B0B] leading-relaxed ${
                    isRtl ? 'font-urdu leading-[2]' : 'font-cormorant italic'
                  }`}
                >
                  &ldquo;{current.quote}&rdquo;
                </p>

                <footer className="pt-2">
                  <p className="font-cinzel text-sm font-semibold tracking-wider text-[#0B0B0B]">
                    {current.author}
                  </p>
                  {current.eventType && (
                    <p className="mt-1 text-xs text-[#A77B24] uppercase tracking-widest">
                      {current.eventType}
                    </p>
                  )}
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            {verifiedTestimonials.length > 1 && (
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) =>
                        (prev - 1 + verifiedTestimonials.length) %
                        verifiedTestimonials.length
                    )
                  }
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full border border-[#A77B24]/45 text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-[#E8C766] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
                <span className="text-xs text-[#242424]/70 tabular-nums">
                  {activeIndex + 1} / {verifiedTestimonials.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % verifiedTestimonials.length)
                  }
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full border border-[#A77B24]/45 text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-[#E8C766] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="border border-[#A77B24]/30 rounded-sm px-6 py-10 sm:px-10 bg-[#E9DDC8]/35">
            <Quote
              aria-hidden="true"
              className="w-8 h-8 text-[#A77B24]/55 mx-auto mb-4"
            />
            <h3
              className={`text-xl sm:text-2xl text-[#0B0B0B] font-semibold mb-2 ${
                isRtl ? 'font-urdu leading-[1.8]' : 'font-cormorant'
              }`}
            >
              {t.testimonials.emptyTitle}
            </h3>
            <p
              className={`max-w-xl mx-auto text-sm text-[#242424]/80 leading-relaxed mb-6 ${
                isRtl ? 'font-urdu text-base leading-[2]' : ''
              }`}
            >
              {t.testimonials.emptyBody}
            </p>
            <WhatsAppButton
              message={t.testimonials.feedbackWhatsapp}
              label={t.testimonials.shareFeedbackBtn}
              source="testimonials_feedback_cta"
              variant="dark"
              size="md"
            />
          </div>
        )}
      </div>
    </section>
  );
};
