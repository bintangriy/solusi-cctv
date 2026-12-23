# Architecture Decision Records (ADR) — solusi-cctv.com

## ADR-001: Integrasi Website Statis ke Astro SSG
- **Tanggal:** 23/12/2026
- **Status:** Disetujui
- **Konteks:** Prototipe hasil desain ulang di folder `solusi-cctv/` menggunakan HTML statis dengan injeksi DOM berbasis JavaScript (`renderLayout`, `renderCTAs`, daftar artikel, detail artikel, dan detail produk di-render saat runtime di browser).
- **Keputusan:**
  1. Memindahkan rendering Header, Footer, CTA Band, kartu lokasi, daftar artikel, halaman detail artikel (`/artikel/[slug]`), dan halaman detail perangkat (`/produk/[id]`) ke **build-time Astro SSG** (`getStaticPaths()`).
  2. Menyimpan konfigurasi perusahaan, daftar perangkat, skenario solusi, dan artikel dalam modul TypeScript terpusat di `src/data/`.
  3. Mempertahankan JavaScript *client-side* ringan hanya untuk interaktivitas nyata: toggle navigasi mobile, wizard perencana 4 langkah di `/produk`, filter instan artikel di `/artikel`, galeri foto produk, validasi formulir `/kontak`, animasi scroll-reveal, lazy video playback, dan pelacakan event GA4 `generate_lead`.
- **Konsekuensi & Trade-off:**
  - HTML setiap halaman langsung terisi penuh tanpa *layout shift* atau pesan *"Memuat..."*, meningkatkan SEO dan Core Web Vitals.
  - Tanpa tambahan dependensi framework UI (React/Vue), menjaga ukuran bundle minimal sesuai prinsip YAGNI.

## ADR-002: Konsistensi Tipografi & Sistem Desain Global
- **Tanggal:** 23/12/2026
- **Status:** Disetujui
- **Keputusan:** Seluruh stylesheet (`style.css`, `components.css`, `responsive.css`, `consult.css`) diimpor secara terpusat melalui `BaseLayout.astro` dengan pasangan font tunggal `IBM Plex Sans Condensed` (`--font-head`) dan `IBM Plex Sans` (`--font-body`), menghilangkan deklarasi `ui-monospace` yang tidak selaras.

