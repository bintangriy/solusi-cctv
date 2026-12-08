# Product Requirements Document (PRD) — Website Solusi CCTV

## 1. Overview
- **Brand:** Solusi CCTV (`https://solusi-cctv.com`)
- **Tagline:** "Solusi Keamanan Terintegrasi untuk Setiap Kebutuhan."
- **Tujuan:** Membangun website katalog produk CCTV bergaya B2B, informasi layanan instalasi, edukasi artikel, dan kanal konsultasi berbasis WhatsApp untuk pelanggan individu, bisnis, instansi, hingga sektor industri.
- **Model Bisnis:** Consultative sales (tanpa harga tetap, tanpa keranjang belanja, tanpa checkout/pembayaran online). Seluruh penawaran harga dan ketersediaan diarahkan ke konsultasi tim melalui WhatsApp.

## 2. Tech Stack & Batasan Teknis
- **Core:** HTML5 semantik, CSS3 (terpisah: `style.css`, `components.css`, `responsive.css` dengan CSS Variables, Flexbox, CSS Grid), dan JavaScript Vanilla (terpisah: `config.js`, `main.js`, `products.js`, `contact.js`).
- **Larangan:** Tanpa React, Vue, Angular, Next.js, Nuxt, Tailwind CSS, Bootstrap, atau framework frontend lainnya.
- **Visual & Motion:** Graphite (`#202A35`), Deep Navy (`#142B45`), Electric Blue (`#00A6C7`, teks tombol navy), Safety Amber (`#F0A43A`, aksen terbatas), latar `#F5F7F9`, teks `#243447` / `#5A6A7E`, border `#DCE3E9`. Tipografi IBM Plex Sans / Plex Sans Condensed. Gerak hanya pada state hover.

## 3. Ruang Lingkup Halaman (P0 — Must-Have)
1. `index.html`: header, hero pencarian produk, 9 kategori, produk pilihan, kebutuhan per lokasi, merek, jasa instalasi, profil ringkas, CTA, footer.
2. `produk.html`: pencarian, navigasi kategori, filter (kategori, brand, jenis, resolusi, fitur, koneksi), urutkan, muat lebih banyak, bandingkan, empty state.
3. `detail-produk.html` — Breadcrumb, galeri foto, nama, brand, kategori, deskripsi lengkap, spesifikasi teknis, fitur unggulan, rekomendasi penggunaan, produk terkait, dan CTA WhatsApp otomatis dengan nama produk.
4. `layanan.html` — 6 layanan lengkap (Instalasi, Survey & Konsultasi, Konfigurasi DVR/NVR, Integrasi Smartphone, Maintenance & Troubleshooting, Upgrade Sistem) beserta ilustrasi, deskripsi, manfaat, proses, dan CTA.
5. `tentang-kami.html` — Profil perusahaan, Visi, Misi, Nilai Perusahaan, CTA (tanpa klaim sejarah/sertifikasi/angka fiktif).
6. `artikel.html` & `detail-artikel.html` — Daftar artikel edukasi & detail artikel dengan penandaan konten contoh/draft.
7. `kontak.html` — Info kontak perusahaan + form konsultasi 8 field dengan validasi JS dan redirect ke WhatsApp dengan pesan terformat (tanpa klaim simpan ke database).
8. **Global & SEO:** Floating WhatsApp button terpusat di `config.js`, SEO meta tags, Open Graph, canonical URL `https://solusi-cctv.com`, `sitemap.xml`, `robots.txt`, favicon, dan `README.md`.

## 4. Acceptance Criteria
- Seluruh 8 halan HTML terhubung tanpa broken link dan konsisten header/footer.
- Tidak ada harga tetap, cart, atau fitur checkout di halaman mana pun.
- Search & filter di `produk.html`, parameter produk di `detail-produk.html`, validasi form di `kontak.html`, dan integrasi WhatsApp berjalan tanpa error di console browser.
- Responsif di desktop, tablet, dan smartphone tanpa horizontal overflow (hamburger menu aktif di layar kecil).
- `README.md` mendokumentasikan struktur folder, cara menjalankan, konfigurasi `COMPANY_CONFIG`, cara tambah produk/artikel, dan penggantian gambar.

## 5. Asumsi (Menunggu Konfirmasi Pengguna)
1. **Data Kontak Placeholder:** Karena belum ada data resmi, `COMPANY_CONFIG` akan menggunakan placeholder (`6281200000000`, `info@solusi-cctv.com`, alamat kantor placeholder, dan Google Maps placeholder) yang mudah diganti di `assets/js/config.js`.
2. **Data Produk & Brand:** Katalog awal menggunakan data produk CCTV realistis (misal brand Hikvision, Dahua, Ezviz, Imou, HiLook) sebagai sampel terstruktur di `assets/js/products.js`.
3. **Aset Visual:** Gambar produk, hero, layanan, dan artikel akan menggunakan aset visual lokal yang bersih (SVG/ilustrasi atau gambar yang dihasilkan/disediakan lokal di `assets/images/`) sehingga tidak ada broken image saat dibuka offline/lokal.
4. **Artikel:** Artikel pada `artikel.html` dan `detail-artikel.html` menggunakan konten edukasi realistis dengan label penanda `[Contoh Artikel / Draft]`.

