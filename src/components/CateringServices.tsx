import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SERVICES_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface CateringServicesProps {
  onSelectServiceForPlanner: (eventType: string) => void;
}

export const CateringServices: React.FC<CateringServicesProps> = ({
  onSelectServiceForPlanner,
}) => {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative w-full py-20 lg:py-28 bg-[#050505] text-[#F8F3E9]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p
            className={`text-xs tracking-[0.24em] text-[#D4A52C] font-medium uppercase mb-3 ${
              isRtl ? 'font-urdu text-sm tracking-normal' : ''
            }`}
          >
            {t.services.eyebrow}
          </p>
          <h2
            className={`text-[#F8F3E9] font-semibold [text-wrap:balance] ${
              isRtl
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.7]'
                : 'font-cinzel text-3xl sm:text-4xl lg:text-[42px]'
            }`}
          >
            {t.services.heading}
          </h2>
          <p
            className={`mt-4 text-sm sm:text-base text-[#E9DDC8]/80 leading-relaxed ${
              isRtl ? 'font-urdu text-base leading-[2]' : ''
            }`}
          >
            {t.services.subheading}
          </p>
        </div>

        {/* Asymmetrical Luxury Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[320px] lg:auto-rows-[300px]">
          {SERVICES_CONFIG.map((service, index) => {
            const copy = t.services.items[service.id as keyof typeof t.services.items];
            const isHeroTile = index === 0;

            return (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25) }}
                className={`group relative overflow-hidden rounded-sm border border-[#D4A52C]/25 bg-[#0B0B0B] flex flex-col justify-end transition-transform duration-300 lg:hover:-translate-y-1 ${service.spanClass}`}
              >
                {/* Background Image */}
                <div
                  data-cursor="view"
                  className="absolute inset-0 w-full h-full"
                  onClick={() => onSelectServiceForPlanner(service.plannerEventType)}
                >
                  <ResilientImage
                    src={service.image}
                    alt={copy.title}
                    objectPosition={service.objectPosition}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/72 to-[#050505]/20"
                  />
                </div>

                {/* Card Content */}
                <div className="relative z-10 p-5 sm:p-6">
                  <h3
                    className={`text-[#E8C766] font-semibold mb-2 ${
                      isRtl
                        ? 'font-urdu text-xl leading-[1.8]'
                        : isHeroTile
                        ? 'font-cinzel text-2xl sm:text-[26px]'
                        : 'font-cinzel text-lg sm:text-xl'
                    }`}
                  >
                    {copy.title}
                  </h3>

                  <p
                    className={`text-xs sm:text-sm text-[#E9DDC8]/88 leading-relaxed mb-4 line-clamp-2 ${
                      isRtl ? 'font-urdu text-sm leading-[1.9]' : ''
                    }`}
                  >
                    {copy.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#D4A52C]/20">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForPlanner(service.plannerEventType)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F8F3E9] hover:text-[#E8C766] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
                    >
                      <span>{t.services.exploreLink}</span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isRtl
                            ? 'rotate-180 group-hover:-translate-x-1'
                            : 'group-hover:translate-x-1'
                        }`}
                      />
                    </button>

                    <WhatsAppButton
                      message={copy.whatsapp}
                      label={t.services.inquireBtn}
                      source={`service_card_${service.id}`}
                      variant="outline"
                      size="sm"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
