/**
 * Konfigurasi terpusat Solusi CCTV.
 * Ubah nilai di bawah ini untuk memperbarui nomor WhatsApp, email, dan alamat
 * di seluruh halaman website secara otomatis.
 */
const COMPANY_CONFIG = {
  name: "Solusi CCTV",
  tagline: "Solusi Keamanan Terintegrasi untuk Setiap Kebutuhan.",
  domain: "https://solusi-cctv.com",
  // Format nomor WhatsApp: kode negara Indonesia (62) tanpa tanda +, spasi, atau angka 0 di depan.
  whatsapp: "6281200000000",
  whatsappDisplay: "+62 812-0000-0000 (Placeholder)",
  email: "info@solusi-cctv.com",
  address: "Jl. Contoh Perkantoran No. 12, Jakarta (Placeholder Alamat Perusahaan)",
  operatingHours: "Senin - Sabtu, 08.30 - 17.30 WIB",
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
 * Template pesan WhatsApp berdasarkan konteks interaksi pengguna.
 */
const WA_TEMPLATES = {
  general:
    "Halo Solusi CCTV, saya ingin berkonsultasi mengenai kebutuhan sistem keamanan CCTV. Mohon informasi lebih lanjut.",
  product: (productName) =>
    `Halo Solusi CCTV, saya ingin mengetahui informasi lebih lanjut mengenai produk ${productName}. Mohon informasi mengenai spesifikasi, ketersediaan, dan penawaran harganya.`,
  service: (serviceName) =>
    `Halo Solusi CCTV, saya tertarik dengan layanan ${serviceName}. Mohon informasi mengenai proses, survey lokasi, dan estimasi biayanya.`,
  quote:
    "Halo Solusi CCTV, saya ingin meminta penawaran harga untuk pengadaan dan instalasi sistem CCTV."
};

