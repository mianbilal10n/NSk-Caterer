import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_IMAGES } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

export const AboutSection: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative w-full py-20 lg:py-28 bg-[#F8F3E9] text-[#0B0B0B] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Arch-Masked Overlapping Photography Column */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[500px] pb-10 sm:pb-14">
              {/* Primary Royal Arch Frame */}
              <div className="relative w-[82%] aspect-[3/4] rounded-t-full overflow-hidden border border-[#A77B24]/45 p-2 bg-[#E9DDC8]/60 shadow-[0_24px_60px_rgba(11,11,11,0.14)]">
                <ResilientImage
                  src={SITE_IMAGES.heroFeast}
                  alt="Candlelit Pakistani banquet table with brass serving cloches"
                  className="w-full h-full rounded-t-full"
                />
              </div>

              {/* Overlapping Secondary Arch Photograph */}
              <div
                className={`absolute bottom-0 w-[54%] aspect-[3/4] rounded-t-full overflow-hidden border-2 border-[#D4A52C] p-1.5 bg-[#F8F3E9] shadow-[0_20px_48px_rgba(11,11,11,0.22)] ${
                  isRtl ? 'left-0' : 'right-0'
                }`}
              >
                <ResilientImage
                  src={SITE_IMAGES.bbqBiryani}
                  alt="Authentic saffron mutton biryani in hammered gold handi and charcoal kebabs"
                  className="w-full h-full rounded-t-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Editorial Content Column */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <p
              className={`text-xs tracking-[0.24em] text-[#A77B24] font-semibold uppercase mb-3 ${
                isRtl ? 'font-urdu text-sm tracking-normal' : ''
              }`}
            >
              {t.about.eyebrow}
            </p>

            <h2
              className={`text-[#0B0B0B] font-semibold leading-[1.18] [text-wrap:balance] ${
                isRtl
                  ? 'font-urdu text-3xl sm:text-4xl leading-[1.7]'
                  : 'font-cormorant text-3xl sm:text-4xl lg:text-[44px]'
              }`}
            >
              {t.about.heading}
            </h2>

            {/* Gold Ornamental Divider */}
            <div className="my-6 flex items-center gap-3" aria-hidden="true">
              <span className="h-[1px] w-14 bg-[#A77B24]" />
              <span className="w-2 h-2 rotate-45 border border-[#A77B24]" />
              <span className="h-[1px] w-6 bg-[#A77B24]/50" />
            </div>

            <p
              className={`text-lg sm:text-xl text-[#242424] font-medium leading-relaxed mb-4 ${
                isRtl ? 'font-urdu text-xl leading-[2]' : 'font-cormorant italic'
              }`}
            >
              {t.about.lead}
            </p>

            <p
              className={`text-sm sm:text-base text-[#242424]/88 leading-[1.75] mb-4 ${
                isRtl ? 'font-urdu text-base leading-[2.1]' : ''
              }`}
            >
              {t.about.body1}
            </p>

            <p
              className={`text-sm sm:text-base text-[#242424]/88 leading-[1.75] mb-7 ${
                isRtl ? 'font-urdu text-base leading-[2.1]' : ''
              }`}
            >
              {t.about.body2}
            </p>

            {/* Clean Typographic Pillars (No Pills) */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-[#A77B24] pb-7 border-b border-[#A77B24]/25 mb-7">
              {t.about.pillars.map((pillar, index) => (
                <React.Fragment key={pillar}>
                  <span>{pillar}</span>
                  {index < t.about.pillars.length - 1 && (
                    <span aria-hidden="true" className="text-[#A77B24]/50">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <WhatsAppButton
              message={t.about.whatsappMessage}
              label={t.about.cta}
              source="about_section_cta"
              variant="dark"
              size="lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
