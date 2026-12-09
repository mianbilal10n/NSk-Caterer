import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const LanguageSwitcher: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center border border-[#D4A52C]/45 rounded-sm bg-[#0B0B0B] p-0.5 shrink-0 ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1 text-xs font-medium tracking-wider transition-colors duration-200 whitespace-nowrap rounded-[2px] cursor-pointer ${
          language === 'en'
            ? 'bg-[#D4A52C] text-[#050505]'
            : 'text-[#E9DDC8]/80 hover:text-[#E8C766]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('ur')}
        aria-pressed={language === 'ur'}
        className={`px-2.5 py-1 text-xs font-medium transition-colors duration-200 whitespace-nowrap rounded-[2px] cursor-pointer ${
          language === 'ur'
            ? 'bg-[#D4A52C] text-[#050505]'
            : 'text-[#E9DDC8]/80 hover:text-[#E8C766]'
        }`}
      >
        اردو
      </button>
    </div>
  );
};
