import React from 'react';
import { ExternalLink, Instagram } from 'lucide-react';
import { BUSINESS_CONFIG, INSTAGRAM_TILES_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

export const InstagramSection: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const handle = BUSINESS_CONFIG.instagram.trim();

  // Hide this section completely when the Instagram handle is empty
  if (!handle) {
    return null;
  }

  const profileUrl =
    BUSINESS_CONFIG.instagramUrl.trim() ||
    `https://instagram.com/${handle.replace(/^@/, '')}`;

  return (
    <section
      id="instagram"
      className="relative w-full py-20 lg:py-24 bg-[#F8F3E9] text-[#0B0B0B] border-t border-[#A77B24]/20"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p
              className={`text-xs tracking-[0.24em] text-[#A77B24] font-semibold uppercase mb-2 ${
                isRtl ? 'font-urdu text-sm tracking-normal' : ''
              }`}
            >
              {t.instagram.eyebrow}
            </p>
            <h2
              className={`text-[#0B0B0B] font-semibold [text-wrap:balance] ${
                isRtl
                  ? 'font-urdu text-3xl sm:text-4xl leading-[1.7]'
                  : 'font-cormorant text-3xl sm:text-4xl'
              }`}
            >
              {t.instagram.heading}
            </h2>
            <p className="mt-1 text-sm text-[#A77B24] font-medium">@{handle.replace(/^@/, '')}</p>
          </div>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0B0B0B] text-[#E8C766] border border-[#0B0B0B] hover:bg-[#D4A52C] hover:text-[#050505] hover:border-[#D4A52C] text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4 shrink-0" />
            <span>{t.instagram.followBtn}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {INSTAGRAM_TILES_CONFIG.map((tile) => (
            <a
              key={tile.id}
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="view"
              className="group relative aspect-square overflow-hidden rounded-sm border border-[#A77B24]/30 bg-[#0B0B0B]"
            >
              <ResilientImage
                src={tile.image}
                alt={tile.alt}
                className="w-full h-full"
                imgClassName="group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#050505]/0 group-hover:bg-[#050505]/35 transition-colors duration-300 flex items-center justify-center"
              >
                <Instagram className="w-6 h-6 text-[#E8C766] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
