import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';
import { useLanguage } from '../context/LanguageContext';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.35.614 4.644 1.78 6.666L2.667 29.33l6.83-1.747A13.275 13.275 0 0 0 16.004 29.333c7.363 0 13.333-5.97 13.333-13.333S23.367 2.667 16.004 2.667Zm0 24.444a11.08 11.08 0 0 1-5.647-1.547l-.405-.24-4.053 1.036 1.081-3.95-.264-.419a11.06 11.06 0 0 1-1.7-5.991c0-6.115 4.974-11.09 11.09-11.09 6.115 0 11.089 4.975 11.089 11.09s-4.974 11.111-11.19 11.111Zm6.083-8.32c-.333-.167-1.97-.972-2.275-1.083-.305-.11-.527-.166-.75.167-.222.333-.86 1.083-1.055 1.305-.194.222-.389.25-.722.083-.333-.166-1.406-.518-2.679-1.653-.99-.883-1.659-1.974-1.853-2.307-.194-.333-.02-.513.146-.68.15-.149.333-.388.5-.582.166-.195.222-.334.333-.556.11-.222.055-.416-.028-.583-.083-.167-.75-1.805-1.028-2.472-.27-.65-.546-.562-.75-.572-.194-.01-.416-.012-.638-.012-.223 0-.583.083-.889.416-.305.334-1.166 1.139-1.166 2.777s1.194 3.221 1.361 3.443c.166.222 2.35 3.588 5.693 5.032.795.343 1.416.548 1.9.702.798.254 1.525.218 2.1.132.64-.095 1.97-.805 2.248-1.583.277-.777.277-1.444.194-1.583-.083-.139-.305-.222-.638-.389Z" />
  </svg>
);

interface WhatsAppButtonProps {
  message: string;
  label: string;
  source: string;
  variant?: 'gold' | 'outline' | 'dark' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showIcon?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message,
  label,
  source,
  variant = 'gold',
  size = 'md',
  className = '',
  showIcon = true,
}) => {
  const url = buildWhatsAppUrl(message);

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-sm',
  }[size];

  const variantClasses = {
    gold: 'bg-[#D4A52C] text-[#050505] hover:bg-[#E8C766] border border-[#D4A52C]',
    outline:
      'bg-transparent text-[#E8C766] border border-[#D4A52C]/70 hover:bg-[#D4A52C] hover:text-[#050505]',
    dark: 'bg-[#0B0B0B] text-[#E8C766] border border-[#D4A52C]/50 hover:bg-[#D4A52C] hover:text-[#050505]',
    whatsapp:
      'bg-[#25D366] text-white border border-[#25D366] hover:bg-[#1ebe5b]',
  }[variant];

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(source, message, url)}
      className={`group relative inline-flex items-center justify-center gap-2 font-medium tracking-wide whitespace-nowrap shrink-0 rounded-sm overflow-hidden transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C766] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] min-h-[40px] ${sizeClasses} ${variantClasses} ${className}`}
    >
      {showIcon && <WhatsAppIcon className="w-4 h-4 shrink-0" />}
      <span>{label}</span>
    </a>
  );
};

export const FloatingWhatsAppWidget: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowBubble(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const message = t.floatingWhatsapp.defaultMessage;
  const url = buildWhatsAppUrl(message);

  return (
    <div
      className={`fixed z-50 flex flex-col items-end gap-3 bottom-[max(1.25rem,env(safe-area-inset-bottom))] ${
        isRtl ? 'left-4 sm:left-6 items-start' : 'right-4 sm:right-6 items-end'
      }`}
    >
      <AnimatePresence>
        {showBubble && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-[275px] sm:max-w-[300px] bg-[#0B0B0B] border border-[#D4A52C]/50 text-[#F8F3E9] p-3.5 rounded-lg shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
          >
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label={t.floatingWhatsapp.dismissAria}
              className={`absolute top-2 ${
                isRtl ? 'left-2' : 'right-2'
              } w-6 h-6 flex items-center justify-center rounded-full text-[#E9DDC8]/70 hover:text-[#E8C766] hover:bg-white/5 transition-colors`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_greeting_bubble', message, url)}
              className={`block text-xs sm:text-sm leading-relaxed text-[#F8F3E9] hover:text-[#E8C766] transition-colors ${
                isRtl ? 'pl-6 font-urdu' : 'pr-6'
              }`}
            >
              {t.floatingWhatsapp.greeting}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative animate-whatsapp-bounce">
        {/* Soft pulsing ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping"
          style={{ animationDuration: '2.8s' }}
        />

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floatingWhatsapp.buttonAria}
          onClick={() => trackWhatsAppClick('floating_whatsapp_fab', message, url)}
          className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.38)] hover:scale-105 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C766] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
        >
          <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
          {/* Red notification badge showing "1" */}
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-semibold flex items-center justify-center border-2 border-[#050505] tabular-nums"
          >
            1
          </span>
        </a>
      </div>
    </div>
  );
};
