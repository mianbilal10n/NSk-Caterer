import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';

interface WhatsAppQRCodeProps {
  size?: number;
  title?: string;
  subtitle?: string;
}

export const WhatsAppQRCode: React.FC<WhatsAppQRCodeProps> = ({
  size = 152,
  title,
  subtitle,
}) => {
  return (
    <div className="inline-flex flex-col items-center p-5 bg-[#050505] border border-[#D4A52C]/40 rounded-sm text-center">
      <div className="p-3 bg-[#F8F3E9] rounded-sm">
        <QRCodeSVG
          value={BUSINESS_CONFIG.whatsappUrl}
          size={size}
          bgColor="#F8F3E9"
          fgColor="#050505"
          level="M"
        />
      </div>
      {title && (
        <p className="mt-3.5 text-sm font-medium text-[#E8C766]">{title}</p>
      )}
      {subtitle && (
        <p className="mt-1 text-xs text-[#E9DDC8]/75 max-w-[200px]">{subtitle}</p>
      )}
      <p className="mt-2 text-[11px] tracking-wider text-[#D4A52C]/80 font-mono">
        {BUSINESS_CONFIG.displayPhone}
      </p>
    </div>
  );
};
