import React from 'react';
import { Facebook, Instagram, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { NSKLogo } from './NSKLogo';
import { WhatsAppButton } from './WhatsAppButton';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t, isRtl } = useLanguage();
  const currentYear = new Date().getFullYear();

  const hasAddress = BUSINESS_CONFIG.address.trim().length > 0;
  const hasInstagram = BUSINESS_CONFIG.instagram.trim().length > 0;
  const hasFacebook = BUSINESS_CONFIG.facebook.trim().length > 0;

  const quickLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'planner', label: t.nav.planner },
    { id: 'contact', label: t.nav.contact },
  ];

  const serviceLinks = [
    t.services.items.wedding.title,
    t.services.items.mehndiMayoun.title,
    t.services.items.nikkahWalima.title,
    t.services.items.buffet.title,
    t.services.items.corporate.title,
  ];

  return (
    <footer className="relative w-full bg-[#050505] text-[#F8F3E9] border-t border-[#D4A52C]/35 pt-16 pb-10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D4A52C]/20">
          {/* Brand Crest & Taglines */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <NSKLogo variant="full" className="items-start text-left mb-4" />
            <h2 className="font-cinzel text-2xl sm:text-3xl font-bold tracking-[0.2em] gold-gradient-text">
              NSK
            </h2>
            <p className="mt-1 font-cinzel text-xs sm:text-sm tracking-[0.18em] text-[#E8C766]">
              {t.footer.taglinePrimary}
            </p>
            <p className="mt-1 text-[11px] tracking-[0.22em] text-[#D4A52C]/80">
              {t.footer.taglineSecondary}
            </p>

            <p
              dir="rtl"
              lang="ur"
              className="mt-5 font-urdu text-lg text-[#E8C766]"
            >
              {t.footer.urduClosing}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3
              className={`text-xs tracking-[0.2em] uppercase text-[#D4A52C] font-semibold mb-4 ${
                isRtl ? 'font-urdu text-sm tracking-normal' : ''
              }`}
            >
              {t.footer.quickNav}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className={`text-[#E9DDC8]/80 hover:text-[#E8C766] transition-colors ${
                      isRtl ? 'font-urdu text-base' : ''
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Catering Services */}
          <div className="lg:col-span-2">
            <h3
              className={`text-xs tracking-[0.2em] uppercase text-[#D4A52C] font-semibold mb-4 ${
                isRtl ? 'font-urdu text-sm tracking-normal' : ''
              }`}
            >
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {serviceLinks.map((title) => (
                <li key={title}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services');
                    }}
                    className={`text-[#E9DDC8]/80 hover:text-[#E8C766] transition-colors ${
                      isRtl ? 'font-urdu text-base' : ''
                    }`}
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3
              className={`text-xs tracking-[0.2em] uppercase text-[#D4A52C] font-semibold mb-4 ${
                isRtl ? 'font-urdu text-sm tracking-normal' : ''
              }`}
            >
              {t.footer.contactTitle}
            </h3>

            <a
              href={BUSINESS_CONFIG.callUrl}
              dir="ltr"
              className="inline-flex items-center gap-2 text-base font-medium text-[#F8F3E9] hover:text-[#E8C766] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#D4A52C]" />
              <span>{BUSINESS_CONFIG.displayPhone}</span>
            </a>

            {hasAddress && (
              <p className="text-sm text-[#E9DDC8]/75 leading-relaxed">
                {BUSINESS_CONFIG.address}
              </p>
            )}

            <div>
              <WhatsAppButton
                message={t.contact.whatsappMessage}
                label={t.nav.bookWhatsapp}
                source="footer_cta"
                variant="outline"
                size="sm"
              />
            </div>

            {(hasInstagram || hasFacebook) && (
              <div className="flex items-center gap-4 pt-2">
                {hasInstagram && (
                  <a
                    href={
                      BUSINESS_CONFIG.instagramUrl.trim() ||
                      `https://instagram.com/${BUSINESS_CONFIG.instagram.replace(/^@/, '')}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-[#E9DDC8]/75 hover:text-[#E8C766] transition-colors"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
                {hasFacebook && (
                  <a
                    href={BUSINESS_CONFIG.facebookUrl.trim() || BUSINESS_CONFIG.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="text-[#E9DDC8]/75 hover:text-[#E8C766] transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9DDC8]/60">
          <p>
            &copy; {currentYear} {BUSINESS_CONFIG.fullBrandName}. {t.footer.copyright}
          </p>
          <p dir="ltr" className="tabular-nums">
            {BUSINESS_CONFIG.internationalPhone}
          </p>
        </div>
      </div>
    </footer>
  );
};
