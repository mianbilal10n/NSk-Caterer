import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Facebook, Instagram, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';
import { WhatsAppQRCode } from './WhatsAppQRCode';

export const ContactSection: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const hasAddress = BUSINESS_CONFIG.address.trim().length > 0;
  const hasCity = BUSINESS_CONFIG.city.trim().length > 0;
  const hasInstagram = BUSINESS_CONFIG.instagram.trim().length > 0;
  const hasFacebook = BUSINESS_CONFIG.facebook.trim().length > 0;

  const mapQuery = encodeURIComponent(
    BUSINESS_CONFIG.googleMapsQuery.trim() || BUSINESS_CONFIG.address.trim()
  );

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_CONFIG.displayPhone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const handleCopyAddress = async () => {
    if (!hasAddress) return;
    try {
      await navigator.clipboard.writeText(BUSINESS_CONFIG.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full py-20 lg:py-28 bg-[#0B0B0B] text-[#F8F3E9] border-t border-[#D4A52C]/20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details & Action Column */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p
                className={`text-xs tracking-[0.24em] text-[#D4A52C] font-medium uppercase mb-3 ${
                  isRtl ? 'font-urdu text-sm tracking-normal' : ''
                }`}
              >
                {t.contact.eyebrow}
              </p>
              <h2
                className={`text-[#F8F3E9] font-semibold [text-wrap:balance] ${
                  isRtl
                    ? 'font-urdu text-3xl sm:text-4xl leading-[1.7]'
                    : 'font-cinzel text-3xl sm:text-4xl lg:text-[42px]'
                }`}
              >
                {t.contact.heading}
              </h2>
              <p
                className={`mt-4 text-sm sm:text-base text-[#E9DDC8]/80 leading-relaxed max-w-xl ${
                  isRtl ? 'font-urdu text-base leading-[2]' : ''
                }`}
              >
                {t.contact.subheading}
              </p>
            </div>

            {/* Verified Contact Card */}
            <div className="p-6 sm:p-8 bg-[#050505] border border-[#D4A52C]/30 rounded-sm space-y-6">
              <div>
                <h3 className="font-cinzel text-lg sm:text-xl text-[#E8C766] font-semibold">
                  {BUSINESS_CONFIG.fullBrandName}
                </h3>
                {hasCity && (
                  <p className="mt-1 text-xs tracking-wider text-[#E9DDC8]/75">
                    {t.contact.cityLabel}: {BUSINESS_CONFIG.city}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#242424]">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#D4A52C] mb-1">
                    {t.contact.phoneLabel}
                  </p>
                  <p dir="ltr" className="text-lg font-medium text-[#F8F3E9] tabular-nums">
                    {BUSINESS_CONFIG.displayPhone}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#D4A52C] mb-1">
                    {t.contact.whatsappLabel}
                  </p>
                  <p dir="ltr" className="text-lg font-medium text-[#F8F3E9] tabular-nums">
                    {BUSINESS_CONFIG.internationalPhone}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <WhatsAppButton
                  message={t.contact.whatsappMessage}
                  label={t.contact.chatBtn}
                  source="contact_section_whatsapp"
                  variant="gold"
                  size="md"
                />

                <a
                  href={BUSINESS_CONFIG.callUrl}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#D4A52C]/65 text-[#E8C766] hover:bg-[#D4A52C] hover:text-[#050505] rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{t.contact.callBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#242424] bg-[#0B0B0B] text-[#E9DDC8] hover:border-[#D4A52C]/60 hover:text-[#E8C766] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-4 h-4 text-[#D4A52C]" />
                      <span>{t.contact.copiedPhone}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{t.contact.copyPhoneBtn}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Optional Verified Address & Map (Hidden unless configured) */}
              {hasAddress && (
                <div className="pt-5 border-t border-[#242424] space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#D4A52C] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#D4A52C] mb-1">
                        {t.contact.addressLabel}
                      </p>
                      <p className="text-sm text-[#E9DDC8] leading-relaxed">
                        {BUSINESS_CONFIG.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs border border-[#242424] text-[#E9DDC8] hover:border-[#D4A52C] rounded-sm transition-colors cursor-pointer"
                    >
                      {copiedAddress ? (
                        <Check className="w-3.5 h-3.5 text-[#D4A52C]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {copiedAddress ? t.contact.copiedAddress : t.contact.copyAddressBtn}
                      </span>
                    </button>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs border border-[#D4A52C]/55 text-[#E8C766] hover:bg-[#D4A52C] hover:text-[#050505] rounded-sm transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{t.contact.directionsBtn}</span>
                    </a>
                  </div>

                  <div className="w-full aspect-[16/9] rounded-sm overflow-hidden border border-[#D4A52C]/30">
                    <iframe
                      title={`${BUSINESS_CONFIG.fullBrandName} Location Map`}
                      src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0"
                    />
                  </div>
                </div>
              )}

              {/* Optional Social Media Links (Hidden unless configured) */}
              {(hasInstagram || hasFacebook) && (
                <div className="pt-5 border-t border-[#242424] flex flex-wrap items-center gap-3">
                  <span className="text-xs uppercase tracking-widest text-[#D4A52C]">
                    {t.contact.socialLabel}:
                  </span>
                  {hasInstagram && (
                    <a
                      href={
                        BUSINESS_CONFIG.instagramUrl.trim() ||
                        `https://instagram.com/${BUSINESS_CONFIG.instagram.replace(/^@/, '')}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#E9DDC8] hover:text-[#E8C766] transition-colors"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>Instagram</span>
                    </a>
                  )}
                  {hasFacebook && (
                    <a
                      href={BUSINESS_CONFIG.facebookUrl.trim() || BUSINESS_CONFIG.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#E9DDC8] hover:text-[#E8C766] transition-colors"
                    >
                      <Facebook className="w-4 h-4" />
                      <span>Facebook</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* WhatsApp QR Code Column */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
            <div className="w-full max-w-sm bg-[#050505] border border-[#D4A52C]/35 rounded-sm p-6 sm:p-8 flex flex-col items-center text-center">
              <WhatsAppQRCode
                size={172}
                title={t.contact.qrTitle}
                subtitle={t.contact.qrSubtitle}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
