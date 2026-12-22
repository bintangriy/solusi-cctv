/**
 * Konfigurasi terpusat Solusi CCTV.
 * Ubah nilai di bawah ini untuk memperbarui nomor WhatsApp, email, dan alamat
 * di seluruh halaman website secara otomatis.
 */
const COMPANY_CONFIG = {
  name: "Solusi CCTV",
  tagline: "Solusi Keamanan Terintegrasi untuk Setiap Kebutuhan.",
  domain: "https://solusi-cctv.com",
  // Isi Measurement ID GA4 produksi (misal "G-XXXXXXXXXX") sebelum go-live.
  ga4MeasurementId: "",
  // Format nomor WhatsApp: kode negara Indonesia (62) tanpa tanda +, spasi, atau angka 0 di depan.
  whatsapp: "6281200000000",
  whatsappDisplay: "+62 812-0000-0000 (Placeholder)",
  email: "info@solusi-cctv.com",
  address: "Jl. Contoh Perkantoran No. 12, Jakarta (Placeholder Alamat Perusahaan)",
  operatingHours: "Senin - Sabtu, 08.30 - 17.30 WIB",
  // Testimoni pelanggan ASLI (dengan izin). Biarkan kosong bila belum ada: bagian testimoni tidak akan tampil.
  // Format: { quote: "Teks testimoni", name: "Nama / Perusahaan", location: "Kota (opsional)" }
  testimonials: [],
  social: {
    instagram: "https://instagram.com/solicicctv.placeholder",
    linkedin: "https://linkedin.com/company/solusi-cctv-placeholder",
    facebook: "https://facebook.com/solusicctv.placeholder"
  }
};

/**
 * Helper untuk membuat URL WhatsApp dengan pesan terenkode.
 * @param {string} message - Pesan otomatis sesuai konteks.
 * @returns {string} URL wa.me siap pakai.
 */
function buildWhatsAppUrl(message) {
  const cleanNumber = String(COMPANY_CONFIG.whatsapp).replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Mengirim event GA4 generate_lead (via gtag dan dataLayer) untuk klik WhatsApp maupun submit form.
 * @param {string} leadSource - Sumber interaksi (misal "whatsapp_click" atau "consultation_form").
 * @param {string} [leadLabel] - Konteks tambahan interaksi.
 */
function trackGenerateLead(leadSource, leadLabel = "") {
  const payload = {
    event_category: "lead",
    event_label: leadLabel || document.body.dataset.page || "website",
    lead_source: leadSource,
    page_location: window.location.href
  };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "generate_lead", ...payload });
  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", payload);
  }
}

/**
 * Template pesan WhatsApp berdasarkan konteks interaksi pengguna (SCT-FR-004).
 */
const WA_TEMPLATES = {
  general:
    "Halo tim Solusi CCTV, saya ingin konsultasi kebutuhan sistem CCTV. Mohon informasi rekomendasi perangkat, perkiraan titik kamera, dan jasa instalasinya.",
  product: (productName, locationType) => {
    const loc = locationType ? ` untuk lokasi ${locationType}` : "";
    return `Halo tim Solusi CCTV, saya ingin konsultasi mengenai solusi ${productName}${loc}. Mohon informasi rekomendasi penempatan, perkiraan titik kamera, ketersediaan, dan penawaran instalasinya.`;
  },
  scenario: (scenarioName) =>
    `Halo tim Solusi CCTV, saya ingin konsultasi solusi CCTV untuk lokasi ${scenarioName}. Mohon rekomendasi titik pantau, jenis kamera yang sesuai, dan estimasi jasa instalasinya.`,
  planner: ({ location, points, need, system }) =>
    `Halo tim Solusi CCTV, saya ingin konsultasi perencanaan sistem CCTV:\n- Jenis Lokasi: ${location}\n- Perkiraan Jumlah Titik: ${points}\n- Kebutuhan: ${need}\n- Rekomendasi Awal: ${system}\n\nMohon informasi jadwal survei lokasi dan estimasi penawarannya.`,
  service: (serviceName) =>
    `Halo tim Solusi CCTV, saya tertarik dengan layanan ${serviceName}. Mohon informasi mengenai proses kerja, survei lokasi, dan estimasi biayanya.`,
  quote:
    "Halo tim Solusi CCTV, saya ingin meminta rekomendasi perangkat dan penawaran jasa instalasi CCTV sesuai kondisi lokasi saya."
};
