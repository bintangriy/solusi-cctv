# Design Specification & Anti-AI-Slop Rules — Solusi CCTV

## 1. Aturan Kepatuhan Referensi Verkada
1. **Satu Sistem Tombol Pill:** Semua tombol aksi utama, outline, tab tahapan, dan navigasi filter menggunakan bentuk pill (`9999px`) agar siluet UI konsisten dengan Verkada.
2. **Ritme Permukaan Tegas:** Hindari tumpukan bagian putih polos tanpa batas. Terapkan pergantian terukur antara `#02131F` (hero), `#FFFFFF` (header, merek, solusi lokasi, FAQ, footer), `#14374B` (alur kerja & CTA penutup), `#EAEFF3` (media dukungan & katalog perangkat), dan `#2C3E4C` (pilar standar kerja).
3. **Subpage Hero Terpadu:** Semua halaman dalam memakai header gelap `#14374B` dengan foto kontekstual yang menyatu lembut melalui gradasi deep-teal, menggantikan blok biru pucat generik sebelumnya.
4. **Fokus Konsultasi Tanpa Harga Palsu:** Tidak ada harga fiktif, tidak ada tombol keranjang/checkout, dan seluruh CTA mengarah ke WhatsApp terkonteks atau Perencana Sistem 4 langkah.

## 2. Kebijakan Anti-AI-Slop
- **Tanpa Statistik / Rating Palsu:** Jangan menyalin angka seperti "33,500 organizations" atau skor bintang G2 9.6 dari Verkada. Bagian proyek dan testimoni hanya muncul bila data nyata diisi di `COMPANY_CONFIG`.
- **Tanpa Fake Dashboard / UI Mockup Palsu:** Jangan membuat grafik analitik palsu atau label "AI-powered" yang tidak dimiliki layanan Solusi CCTV. Fokus pada kekuatan nyata: survei lokasi, pemetaan titik kamera, instalasi rapi, konfigurasi DVR/NVR, integrasi HP, dan perawatan.
- **Tanpa Gradien Neon / Glow Generik:** Gunakan warna solid arsitektural Verkada (`#14374B`, `#115174`, `#2C3E4C`, `#09131B`, `#0076A3`).
- **Gerak Bermakna:** Transisi halus hanya pada hover tombol/panah, perpindahan tab/slide, dan zoom foto halus (`scale(1.03)`), serta menghormati `prefers-reduced-motion: reduce`.

## 3. Kriteria Verifikasi Visual (Quality Gate 2)
- Build Astro menghasilkan seluruh halaman dengan exit code `0`.
- Tidak ada horizontal overflow pada lebar `390 px`, `768 px`, dan `1440 px`.
- Kontras teks memenuhi WCAG AA pada seluruh latar terang (`#FFFFFF`, `#EAEFF3`) maupun gelap (`#02131F`, `#14374B`, `#115174`, `#2C3E4C`).
- Seluruh interaksi diuji di browser: karosel hero, carousel lokasi, tab proses 5 tahap, pemutar video dukungan, wizard perencana 4 langkah, filter katalog, filter artikel, galeri detail produk, dan validasi form kontak.
