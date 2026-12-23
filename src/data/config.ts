export interface Testimonial {
  quote: string;
  name: string;
  location?: string;
}

export const COMPANY_CONFIG = {
  name: 'Solusi CCTV',
  tagline: 'Solusi Keamanan Terintegrasi untuk Setiap Kebutuhan.',
  domain: import.meta.env.PUBLIC_SITE_URL || 'https://solusi-cctv.com',
  ga4MeasurementId: import.meta.env.PUBLIC_GA4_MEASUREMENT_ID || '',
  whatsapp: import.meta.env.PUBLIC_WHATSAPP_NUMBER || '6282329286503',
  whatsappDisplay: '+62 823-2928-6503',
  email: 'info@solusi-cctv.com',
  address: 'Jl. Contoh Perkantoran No. 12, Jakarta (Placeholder Alamat Perusahaan)',
  operatingHours: 'Senin - Sabtu, 08.30 - 17.30 WIB',
  testimonials: [] as Testimonial[],
  social: {
    instagram: 'https://instagram.com/solicicctv.placeholder',
    linkedin: 'https://linkedin.com/company/solusi-cctv-placeholder',
    facebook: 'https://facebook.com/solusicctv.placeholder',
  },
};

export function buildWhatsAppUrl(message: string, whatsappNumber = COMPANY_CONFIG.whatsapp): string {
  const cleanNumber = String(whatsappNumber).replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export const WA_TEMPLATES = {
  general:
    'Halo tim Solusi CCTV, saya ingin konsultasi kebutuhan sistem CCTV. Mohon informasi rekomendasi perangkat, perkiraan titik kamera, dan jasa instalasinya.',
  product: (productName: string, locationType?: string) => {
    const loc = locationType ? ` untuk lokasi ${locationType}` : '';
    return `Halo tim Solusi CCTV, saya ingin konsultasi mengenai solusi ${productName}${loc}. Mohon informasi rekomendasi penempatan, perkiraan titik kamera, ketersediaan, dan penawaran instalasinya.`;
  },
  scenario: (scenarioName: string) =>
    `Halo tim Solusi CCTV, saya ingin konsultasi solusi CCTV untuk lokasi ${scenarioName}. Mohon rekomendasi titik pantau, jenis kamera yang sesuai, dan estimasi jasa instalasinya.`,
  planner: ({
    location,
    points,
    need,
    system,
  }: {
    location: string;
    points: string;
    need: string;
    system: string;
  }) =>
    `Halo tim Solusi CCTV, saya ingin konsultasi perencanaan sistem CCTV:\n- Jenis Lokasi: ${location}\n- Perkiraan Jumlah Titik: ${points}\n- Kebutuhan: ${need}\n- Rekomendasi Awal: ${system}\n\nMohon informasi jadwal survei lokasi dan estimasi penawarannya.`,
  service: (serviceName: string) =>
    `Halo tim Solusi CCTV, saya tertarik dengan layanan ${serviceName}. Mohon informasi mengenai proses kerja, survei lokasi, dan estimasi biayanya.`,
  quote:
    'Halo tim Solusi CCTV, saya ingin meminta rekomendasi perangkat dan penawaran jasa instalasi CCTV sesuai kondisi lokasi saya.',
};

export type PageKey = 'beranda' | 'produk' | 'layanan' | 'tentang' | 'artikel' | 'kontak' | 'privasi';

export const NAV_LINKS: Array<{ key: PageKey; href: string; label: string }> = [
  { key: 'beranda', href: '/', label: 'Beranda' },
  { key: 'produk', href: '/produk', label: 'Rencanakan CCTV' },
  { key: 'layanan', href: '/layanan', label: 'Layanan' },
  { key: 'tentang', href: '/tentang-kami', label: 'Tentang Kami' },
  { key: 'artikel', href: '/artikel', label: 'Artikel' },
  { key: 'kontak', href: '/kontak', label: 'Kontak' },
];

export type CtaVariantKey = 'home' | 'planner' | 'services' | 'tentang' | 'artikel';

export interface CtaVariant {
  eyebrow: string;
  title: string;
  text: string;
  waMessage: string;
  cta: string;
  altLabel: string;
  altHref: string;
}

export const CTA_VARIANTS: Record<CtaVariantKey, CtaVariant> = {
  home: {
    eyebrow: 'Konsultasi CCTV',
    title: 'Di mana Anda ingin memasang CCTV?',
    text: 'Ceritakan area yang ingin Anda pantau. Tim kami akan membantu menentukan posisi kamera dan jadwal survei.',
    waMessage: WA_TEMPLATES.quote,
    cta: 'Konsultasi via WhatsApp',
    altLabel: 'Rencanakan Kebutuhan',
    altHref: '/produk#perencana-sistem',
  },
  planner: {
    eyebrow: 'Langkah berikutnya',
    title: 'Bahas hasil rencana Anda langsung dengan tim teknis.',
    text: 'Rekomendasi awal perlu dipastikan lewat konsultasi dan survei lokasi sebelum menjadi penawaran.',
    waMessage: WA_TEMPLATES.quote,
    cta: 'Konsultasi via WhatsApp',
    altLabel: 'Isi Form Konsultasi',
    altHref: '/kontak',
  },
  services: {
    eyebrow: 'Survei, instalasi, perawatan',
    title: 'Butuh teknisi untuk survei atau instalasi?',
    text: 'Ceritakan kondisi bangunan atau kendala sistem CCTV Anda. Kami bantu arahkan layanan yang paling sesuai.',
    waMessage: WA_TEMPLATES.service('Survei dan Instalasi CCTV'),
    cta: 'Jadwalkan via WhatsApp',
    altLabel: 'Rencanakan Kebutuhan',
    altHref: '/produk#perencana-sistem',
  },
  tentang: {
    eyebrow: 'Konsultasi teknis',
    title: 'Siap merencanakan sistem keamanan bangunan Anda?',
    text: 'Diskusikan pemasangan baru atau pembaruan sistem CCTV bersama tim teknis kami.',
    waMessage: WA_TEMPLATES.general,
    cta: 'Konsultasi via WhatsApp',
    altLabel: 'Isi Form Konsultasi',
    altHref: '/kontak',
  },
  artikel: {
    eyebrow: 'Konsultasi teknis',
    title: 'Masih ragu menentukan spesifikasi CCTV?',
    text: 'Tim kami siap membantu memetakan titik kamera dan kapasitas penyimpanan yang paling efisien untuk properti Anda.',
    waMessage: WA_TEMPLATES.general,
    cta: 'Tanya Tim Teknis',
    altLabel: 'Buka Perencana Sistem',
    altHref: '/produk#perencana-sistem',
  },
};

