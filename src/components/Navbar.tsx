import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NSKLogo } from './NSKLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { WhatsAppButton } from './WhatsAppButton';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const { t, isRtl } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'planner', label: t.nav.planner },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#050505]/88 backdrop-blur-md border-b border-[#D4A52C]/25 shadow-[0_8px_32px_rgba(0,0,0,0.65)]'
          : 'bg-[#050505] border-b border-[#D4A52C]/15'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] lg:h-[76px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Brand Emblem */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C766] rounded-sm"
          aria-label="NSK Caterers & Event Planner Home"
        >
          <NSKLogo variant="navbar" />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className={`relative text-[13px] xl:text-sm font-normal tracking-wide text-[#F8F3E9]/88 hover:text-[#E8C766] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 group ${
                isRtl ? 'font-urdu text-sm' : ''
              }`}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#D4A52C] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center"
              />
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageSwitcher />
          <WhatsAppButton
            message={t.hero.whatsappMessage}
            label={t.nav.bookWhatsapp}
            source="navbar_cta"
            variant="gold"
            size="sm"
          />
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2.5 shrink-0">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenuLabel : t.nav.menuLabel}
            className="w-10 h-10 flex items-center justify-center rounded-sm border border-[#D4A52C]/40 text-[#E8C766] hover:bg-[#D4A52C]/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#050505]/98 backdrop-blur-lg border-b border-[#D4A52C]/30 px-4 sm:px-6 py-5"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`py-3 px-2 text-base text-[#F8F3E9] hover:text-[#E8C766] border-b border-[#242424]/70 transition-colors ${
                    isRtl ? 'font-urdu text-right' : ''
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5">
              <WhatsAppButton
                message={t.hero.whatsappMessage}
                label={t.nav.bookWhatsapp}
                source="mobile_menu_cta"
                variant="gold"
                size="md"
                className="w-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
