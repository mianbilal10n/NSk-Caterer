import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE_IMAGES } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

const HERO_SLIDES = [
  {
    src: SITE_IMAGES.heroBuffet,
    alt: 'Luxury Pakistani wedding catering buffet with golden chafing dishes and floral centerpieces',
  },
  {
    src: SITE_IMAGES.heroFeast,
    alt: 'Royal Pakistani fine-dining banquet table with gleaming gold serving cloches',
  },
  {
    src: SITE_IMAGES.afterHall,
    alt: 'Grand wedding dining hall decorated in black and metallic gold with crystal chandeliers',
  },
];

interface HeroSectionProps {
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick }) => {
  const { t, isRtl } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, []);

  // Subtle gold dust particle canvas (desktop / reduced-motion safe)
  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;
    if (window.innerWidth < 768) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.24,
      vy: -Math.random() * 0.32 - 0.1,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 199, 102, ${p.alpha})`;
        ctx.fill();
      }
      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [shouldReduceMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full min-h-[640px] lg:min-h-[820px] flex items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* Rotating Cinematic Background Slides with Parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: parallaxY }}
        className="absolute inset-0 w-full h-[115%] -top-[5%]"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[activeSlide].src}
            src={HERO_SLIDES[activeSlide].src}
            alt={HERO_SLIDES[activeSlide].alt}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            loading="eager"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
      </motion.div>

      {/* Soft Warm Golden Ambient Glow & Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#050505]/82 via-[#050505]/62 to-[#050505]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,165,44,0.14)_0%,transparent_65%)]"
      />

      {/* Gold Dust Particles Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Foreground Hero Content */}
      <div className="relative z-10 max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
        {/* Clean Unboxed Category Labels */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center justify-center gap-3 text-xs sm:text-[13px] tracking-[0.26em] text-[#E8C766] font-medium mb-6"
        >
          <span>{t.hero.labels[0]}</span>
          <span aria-hidden="true" className="text-[#D4A52C]/70">
            ·
          </span>
          <span>{t.hero.labels[1]}</span>
          <span aria-hidden="true" className="text-[#D4A52C]/70">
            ·
          </span>
          <span>{t.hero.labels[2]}</span>
        </motion.div>

        {/* Main Hero Headline */}
        <motion.h1
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className={`mx-auto max-w-4xl text-[#F8F3E9] font-semibold tracking-tight leading-[1.15] [text-wrap:balance] ${
            isRtl
              ? 'font-urdu text-3xl sm:text-5xl lg:text-[54px] leading-[1.65]'
              : 'font-cinzel text-3xl sm:text-5xl lg:text-[56px]'
          }`}
        >
          {t.hero.headlineStart}
          <span className="gold-gradient-text">{t.hero.headlineHighlight}</span>
          {t.hero.headlineEnd}
        </motion.h1>

        {/* Ornamental Gold Hairline */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          aria-hidden="true"
          className="mx-auto my-6 w-28 h-[1px] bg-gradient-to-r from-transparent via-[#D4A52C] to-transparent"
        />

        {/* Supporting Copy */}
        <motion.p
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className={`mx-auto max-w-2xl text-base sm:text-lg text-[#E9DDC8]/92 leading-relaxed ${
            isRtl ? 'font-urdu text-lg sm:text-xl leading-[2.1]' : 'font-light'
          }`}
        >
          {t.hero.supporting}
        </motion.p>

        {/* Urdu Royal Hospitality Accent */}
        <motion.p
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          dir="rtl"
          lang="ur"
          className="mt-5 font-urdu text-lg sm:text-xl text-[#E8C766]/95"
        >
          {t.hero.urduAccent}
        </motion.p>

        {/* Hero CTAs */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.48 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={onExploreClick}
            className="px-7 py-3.5 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 border border-[#D4A52C]/75 text-[#F8F3E9] bg-[#0B0B0B]/70 hover:bg-[#D4A52C] hover:text-[#050505] rounded-sm transition-all duration-200 cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C766]"
          >
            {t.hero.exploreBtn}
          </button>

          <WhatsAppButton
            message={t.hero.whatsappMessage}
            label={t.hero.bookBtn}
            source="hero_cta"
            variant="gold"
            size="lg"
            className="min-h-[44px]"
          />
        </motion.div>

        {/* Slide Indicators */}
        <div className="mt-10 flex items-center justify-center gap-2.5" role="tablist" aria-label="Hero showcase slides">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={activeSlide === idx}
              aria-label={`View hero slide ${idx + 1}`}
              onClick={() => setActiveSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeSlide === idx
                  ? 'w-8 bg-[#D4A52C]'
                  : 'w-2.5 bg-[#F8F3E9]/30 hover:bg-[#D4A52C]/60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={onExploreClick}
        aria-label={t.hero.scrollHint}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#E8C766]/80 hover:text-[#E8C766] transition-colors cursor-pointer"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase">{t.hero.scrollHint}</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  );
};
