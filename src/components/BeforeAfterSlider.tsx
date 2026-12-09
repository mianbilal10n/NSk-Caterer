import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SITE_IMAGES } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export const BeforeAfterSlider: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const [position, setPosition] = useState(52);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, rawPct));
    setPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      setDragging(false);
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section
      id="transformation"
      className="relative w-full py-20 lg:py-28 bg-[#050505] text-[#F8F3E9]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p
            className={`text-xs tracking-[0.24em] text-[#D4A52C] font-medium uppercase mb-3 ${
              isRtl ? 'font-urdu text-sm tracking-normal' : ''
            }`}
          >
            {t.transformation.eyebrow}
          </p>
          <h2
            className={`text-[#F8F3E9] font-semibold [text-wrap:balance] ${
              isRtl
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.7]'
                : 'font-cinzel text-3xl sm:text-4xl lg:text-[42px]'
            }`}
          >
            {t.transformation.heading}
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base text-[#E9DDC8]/80 leading-relaxed ${
              isRtl ? 'font-urdu text-base leading-[2]' : ''
            }`}
          >
            {t.transformation.subheading}
          </p>
        </div>

        {/* Interactive Comparison Frame */}
        <div
          ref={containerRef}
          dir="ltr"
          role="slider"
          tabIndex={0}
          aria-label={t.transformation.dragAria}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-sm overflow-hidden border border-[#D4A52C]/40 select-none touch-pan-y cursor-ew-resize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C766]"
        >
          {/* RIGHT (Base Layer): Dressed Royal Banquet Hall */}
          <img
            src={SITE_IMAGES.afterHall}
            alt="Banquet hall transformed into a royal black and gold wedding dining setup"
            loading="lazy"
            referrerPolicy="no-referrer"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* LEFT (Clipped Layer): Empty Dining Space */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={SITE_IMAGES.beforeHall}
              alt="Empty banquet dining hall prior to catering and decor setup"
              loading="lazy"
              referrerPolicy="no-referrer"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Labels */}
          <div className="absolute top-4 left-4 z-10 px-3 py-1.5 bg-[#050505]/80 border border-[#D4A52C]/40 text-[11px] tracking-widest uppercase text-[#F8F3E9] pointer-events-none">
            {t.transformation.beforeLabel}
          </div>
          <div className="absolute top-4 right-4 z-10 px-3 py-1.5 bg-[#050505]/80 border border-[#D4A52C]/40 text-[11px] tracking-widest uppercase text-[#E8C766] pointer-events-none">
            {t.transformation.afterLabel}
          </div>

          {/* Gold Divider Line & Handle */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 z-20 w-[2px] bg-[#E8C766] shadow-[0_0_16px_rgba(232,199,102,0.8)] pointer-events-none"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#050505] border-2 border-[#E8C766] text-[#E8C766] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
