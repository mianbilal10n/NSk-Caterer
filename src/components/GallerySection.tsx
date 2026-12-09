import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GALLERY_ITEMS_CONFIG, GalleryCategoryKey } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

const FILTER_KEYS: GalleryCategoryKey[] = [
  'all',
  'wedding',
  'mehndi',
  'mayoun',
  'walima',
  'buffet',
  'presentation',
  'desserts',
  'corporate',
];

export const GallerySection: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<GalleryCategoryKey>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS_CONFIG
      : GALLERY_ITEMS_CONFIG.filter((item) => item.category === activeFilter);

  const activeCategoryLabel = t.gallery.filters[activeFilter];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const currentLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <section
      id="gallery"
      className="relative w-full py-20 lg:py-28 bg-[#F8F3E9] text-[#0B0B0B]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p
              className={`text-xs tracking-[0.24em] text-[#A77B24] font-semibold uppercase mb-3 ${
                isRtl ? 'font-urdu text-sm tracking-normal' : ''
              }`}
            >
              {t.gallery.eyebrow}
            </p>
            <h2
              className={`text-[#0B0B0B] font-semibold [text-wrap:balance] ${
                isRtl
                  ? 'font-urdu text-3xl sm:text-4xl leading-[1.7]'
                  : 'font-cormorant text-3xl sm:text-4xl lg:text-[46px]'
              }`}
            >
              {t.gallery.heading}
            </h2>
            <p
              className={`mt-3 text-sm sm:text-base text-[#242424]/82 leading-relaxed ${
                isRtl ? 'font-urdu text-base leading-[2]' : ''
              }`}
            >
              {t.gallery.subheading}
            </p>
          </div>

          <WhatsAppButton
            message={`Assalam-o-Alaikum NSK Caterers! I would like to inquire about ${activeCategoryLabel}.`}
            label={`${t.gallery.inquireCategory} ${activeCategoryLabel}`}
            source={`gallery_category_${activeFilter}`}
            variant="dark"
            size="md"
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery category filters"
          className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-[#A77B24]/25"
        >
          {FILTER_KEYS.map((key) => {
            const active = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveFilter(key);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                  active
                    ? 'bg-[#0B0B0B] text-[#E8C766] border border-[#0B0B0B]'
                    : 'bg-transparent text-[#242424]/80 border border-[#A77B24]/30 hover:border-[#0B0B0B] hover:text-[#0B0B0B]'
                } ${isRtl ? 'font-urdu text-sm' : ''}`}
              >
                {t.gallery.filters[key]}
              </button>
            );
          })}
        </div>

        {/* Masonry-style Responsive Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filteredItems.map((item, idx) => {
            const caption = t.gallery.captions[item.id as keyof typeof t.gallery.captions];
            const catLabel = t.gallery.filters[item.category];

            return (
              <motion.figure
                key={item.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="break-inside-avoid group relative overflow-hidden rounded-sm border border-[#A77B24]/25 bg-[#0B0B0B]"
              >
                <button
                  type="button"
                  data-cursor="view"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A52C]"
                  aria-label={`${t.gallery.viewLabel}: ${caption}`}
                >
                  <div className={`w-full overflow-hidden ${item.aspectClass}`}>
                    <ResilientImage
                      src={item.image}
                      alt={caption}
                      objectPosition={item.objectPosition}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                  />
                  <figcaption
                    className={`absolute bottom-0 inset-x-0 p-4 sm:p-5 text-[#F8F3E9] ${
                      isRtl ? 'text-right' : 'text-left'
                    }`}
                  >
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#E8C766] mb-1">
                      {catLabel}
                    </p>
                    <p
                      className={`text-sm font-medium leading-snug ${
                        isRtl ? 'font-urdu text-base leading-[1.8]' : ''
                      }`}
                    >
                      {caption}
                    </p>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {currentLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.gallery.captions[currentLightboxItem.id as keyof typeof t.gallery.captions]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] bg-[#050505]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative max-w-5xl w-full bg-[#0B0B0B] border border-[#D4A52C]/40 rounded-sm overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.gallery.closeLightbox}
                className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#050505]/80 border border-[#D4A52C]/50 text-[#E8C766] flex items-center justify-center hover:bg-[#D4A52C] hover:text-[#050505] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#050505]">
                <ResilientImage
                  src={currentLightboxItem.image}
                  alt={t.gallery.captions[currentLightboxItem.id as keyof typeof t.gallery.captions]}
                  objectPosition={currentLightboxItem.objectPosition}
                  className="w-full h-full"
                  priority
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                        )
                      }
                      aria-label={t.gallery.prevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#050505]/80 border border-[#D4A52C]/50 text-[#E8C766] flex items-center justify-center hover:bg-[#D4A52C] hover:text-[#050505] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                      }
                      aria-label={t.gallery.nextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#050505]/80 border border-[#D4A52C]/50 text-[#E8C766] flex items-center justify-center hover:bg-[#D4A52C] hover:text-[#050505] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4A52C]/25">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#D4A52C] mb-1">
                    {t.gallery.filters[currentLightboxItem.category]} · {lightboxIndex + 1} /{' '}
                    {filteredItems.length}
                  </p>
                  <p className="text-base text-[#F8F3E9] font-medium">
                    {t.gallery.captions[currentLightboxItem.id as keyof typeof t.gallery.captions]}
                  </p>
                </div>

                <WhatsAppButton
                  message={`Assalam-o-Alaikum NSK Caterers! I am interested in ${t.gallery.filters[currentLightboxItem.category]} styling (${t.gallery.captions[currentLightboxItem.id as keyof typeof t.gallery.captions]}).`}
                  label={`${t.gallery.inquireCategory} ${t.gallery.filters[currentLightboxItem.category]}`}
                  source={`gallery_lightbox_${currentLightboxItem.category}`}
                  variant="gold"
                  size="sm"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
