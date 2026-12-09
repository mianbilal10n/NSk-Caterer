import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FOOD_CATEGORIES_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

export const FoodCollection: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="food-collection"
      className="relative w-full py-20 lg:py-28 bg-[#F8F3E9] text-[#0B0B0B]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p
              className={`text-xs tracking-[0.24em] text-[#A77B24] font-semibold uppercase mb-3 ${
                isRtl ? 'font-urdu text-sm tracking-normal' : ''
              }`}
            >
              {t.food.eyebrow}
            </p>
            <h2
              className={`text-[#0B0B0B] font-semibold [text-wrap:balance] ${
                isRtl
                  ? 'font-urdu text-3xl sm:text-4xl leading-[1.7]'
                  : 'font-cormorant text-3xl sm:text-4xl lg:text-[46px]'
              }`}
            >
              {t.food.heading}
            </h2>
            <p
              className={`mt-3 text-sm sm:text-base text-[#242424]/85 leading-relaxed ${
                isRtl ? 'font-urdu text-base leading-[2]' : ''
              }`}
            >
              {t.food.subheading}
            </p>
          </div>

          <p
            className={`max-w-sm text-xs text-[#242424]/70 border-b border-[#A77B24]/35 pb-2 ${
              isRtl ? 'font-urdu text-sm leading-[1.9]' : ''
            }`}
          >
            {t.food.disclaimer}
          </p>
        </div>

        {/* Food Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FOOD_CATEGORIES_CONFIG.map((cat, idx) => {
            const copy = t.food.categories[cat.id as keyof typeof t.food.categories];
            const message = `${t.food.whatsappTemplate}${copy.name}`;

            return (
              <motion.article
                key={cat.id}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25) }}
                className={`group bg-[#F8F3E9] border border-[#A77B24]/25 rounded-sm overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(11,11,11,0.08)] ${
                  idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div
                    data-cursor="view"
                    className={`overflow-hidden ${
                      idx === 0 ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={cat.image}
                      alt={copy.name}
                      objectPosition={cat.objectPosition}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className="p-6">
                    <h3
                      className={`text-[#0B0B0B] font-semibold mb-2 ${
                        isRtl
                          ? 'font-urdu text-xl leading-[1.8]'
                          : 'font-cormorant text-2xl'
                      }`}
                    >
                      {copy.name}
                    </h3>
                    <p
                      className={`text-sm text-[#242424]/82 leading-relaxed ${
                        isRtl ? 'font-urdu text-sm leading-[2]' : ''
                      }`}
                    >
                      {copy.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <WhatsAppButton
                    message={message}
                    label={t.food.askBtn}
                    source={`food_category_${cat.id}`}
                    variant="dark"
                    size="sm"
                    className="w-full sm:w-auto"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
