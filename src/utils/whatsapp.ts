import { BUSINESS_CONFIG } from '../config/BusinessConfig';

export interface WhatsAppAnalyticsDetail {
  source: string;
  message: string;
  url: string;
  timestamp: string;
}

/**
 * Builds a WhatsApp link strictly using BUSINESS_CONFIG.whatsappUrl
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `${BUSINESS_CONFIG.whatsappUrl}?text=${encoded}`;
}

/**
 * Dispatches a lightweight custom DOM analytics event whenever any WhatsApp CTA is clicked
 */
export function trackWhatsAppClick(source: string, message: string, url: string): void {
  if (typeof window === 'undefined') return;
  const detail: WhatsAppAnalyticsDetail = {
    source,
    message,
    url,
    timestamp: new Date().toISOString(),
  };
  window.dispatchEvent(new CustomEvent<WhatsAppAnalyticsDetail>('nsk:whatsapp_click', { detail }));
}

export function openWhatsAppInquiry(source: string, message: string): void {
  const url = buildWhatsAppUrl(message);
  trackWhatsAppClick(source, message, url);
  window.open(url, '_blank', 'noopener,noreferrer');
}
