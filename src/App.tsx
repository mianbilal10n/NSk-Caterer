import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { LanguageProvider } from './context/LanguageContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Marquee } from './components/Marquee';
import { AboutSection } from './components/AboutSection';
import { CateringServices } from './components/CateringServices';
import { FoodCollection } from './components/FoodCollection';
import { EventPlanner } from './components/EventPlanner';
import { GallerySection } from './components/GallerySection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProcessSection } from './components/ProcessSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppWidget } from './components/WhatsAppButton';

function MainWebsite() {
  const lenisRef = useRef<Lenis | null>(null);
  const [plannerEventType, setPlannerEventType] = useState<string | null>(null);

  // Initialize Lenis-style smooth scrolling while preserving native body scroll
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectServiceForPlanner = useCallback(
    (eventType: string) => {
      setPlannerEventType(eventType);
      scrollToSection('planner');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#F8F3E9]">
      <CustomCursor />

      {/* Section 01: Sticky Royal Navbar */}
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1">
        {/* Section 02: Cinematic Hero */}
        <HeroSection onExploreClick={() => scrollToSection('services')} />

        {/* Section 03: Event Types Marquee */}
        <Marquee />

        {/* Section 04: About NSK Caterers */}
        <AboutSection />

        {/* Section 05: Our Catering Services */}
        <CateringServices onSelectServiceForPlanner={handleSelectServiceForPlanner} />

        {/* Section 06: Our Food Collection */}
        <FoodCollection />

        {/* Section 07: Interactive 5-Step Event Catering Planner */}
        <EventPlanner preselectedEventType={plannerEventType} />

        {/* Section 08: Filterable Food & Event Gallery */}
        <GallerySection />

        {/* Section 09: Before & After Transformation */}
        <BeforeAfterSlider />

        {/* Section 10: Why Choose NSK Caterers */}
        <WhyChooseUs />

        {/* Section 11: Our Working Process */}
        <ProcessSection />

        {/* Section 12: Client Testimonials */}
        <Testimonials />

        {/* Section 13: Frequently Asked Questions */}
        <FAQSection />

        {/* Section 14: Instagram Showcase (shown when configured) */}
        <InstagramSection />

        {/* Section 15: Contact & Location */}
        <ContactSection />
      </main>

      {/* Section 16: Premium Footer */}
      <Footer onNavigate={scrollToSection} />

      {/* Global Floating WhatsApp Conversion Widget */}
      <FloatingWhatsAppWidget />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainWebsite />
    </LanguageProvider>
  );
}
