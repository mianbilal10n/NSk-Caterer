import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const CustomCursor: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [viewMode, setViewMode] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (typeof window === 'undefined' || shouldReduceMotion) return;

    const mediaDesktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const updateEnabled = () => setEnabled(mediaDesktop.matches);
    updateEnabled();
    mediaDesktop.addEventListener('change', updateEnabled);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
      const target = e.target as HTMLElement | null;
      const isViewTarget = Boolean(target?.closest('[data-cursor="view"]'));
      setViewMode(isViewTarget);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      mediaDesktop.removeEventListener('change', updateEnabled);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [shouldReduceMotion, visible]);

  if (!enabled || !visible || shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none transition-opacity duration-200"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-all duration-200 ease-out ${
          viewMode
            ? 'w-16 h-16 bg-[#D4A52C] text-[#050505] shadow-[0_0_24px_rgba(212,165,44,0.45)]'
            : 'w-5 h-5 border border-[#D4A52C]/80 bg-[#D4A52C]/10'
        }`}
      >
        {viewMode && (
          <span className="text-[11px] font-semibold tracking-widest uppercase">
            {t.gallery.viewLabel}
          </span>
        )}
      </div>
    </div>
  );
};
