declare global {
  interface Window {
    dataLayer?: Array<unknown>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function getWhatsAppNumber(): string {
  const fromDom = document.body?.dataset?.waNumber;
  return (fromDom || '6282329286503').replace(/[^0-9]/g, '');
}

export function buildClientWhatsAppUrl(message: string): string {
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

export function trackGenerateLead(leadSource: string, leadLabel = ''): void {
  const payload = {
    event_category: 'lead',
    event_label: leadLabel || document.body?.dataset?.page || 'website',
    lead_source: leadSource,
    page_location: window.location.href,
  };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'generate_lead', ...payload });
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', payload);
  }
}

