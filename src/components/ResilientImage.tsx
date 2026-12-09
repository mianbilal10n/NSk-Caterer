import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  priority?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  priority = false,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#0B0B0B] ${className}`}>
      {!errored ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          style={{ objectPosition }}
          className={`w-full h-full object-cover transition-all duration-700 ease-out ${
            loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-md scale-105'
          } ${imgClassName}`}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B0B0B] via-[#141414] to-[#050505] border border-[#D4A52C]/20"
          role="img"
          aria-label={alt}
        >
          <div className="w-12 h-12 rounded-full border border-[#D4A52C]/40 flex items-center justify-center mb-3 text-[#D4A52C]">
            <UtensilsCrossed className="w-5 h-5" />
          </div>
          <p className="font-cinzel text-xs tracking-widest text-[#E8C766] uppercase">
            NSK Caterers &amp; Event Planner
          </p>
        </div>
      )}
    </div>
  );
};
