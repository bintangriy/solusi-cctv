# Project Context — solusi-cctv.com

- **Klien:** PT Nusantara Tridaya Inovasi
- **Domain:** `solusi-cctv.com`
- **Framework:** Astro v7 (Static Site Generation)

## Status Milestone Aktif
- [x] **Gate 1 — PRD & SRS:** Dokumen `docs/product/PRD.md` dan `docs/product/SRS.md` tersusun.
- [x] **Arsitektur & Aset:** Konfigurasi Astro, ADR (`docs/architecture/decisions.md`), serta pemindahan aset statis dari `solusi-cctv/` ke `public/assets/` dan `src/styles/`.
- [x] **Integrasi Halaman & Komponen Astro:** Migrasi seluruh halaman (`/`, `/produk`, `/produk/[id]`, `/layanan`, `/tentang-kami`, `/artikel`, `/artikel/[slug]`, `/kontak`, `/kebijakan-privasi`, `404`, `sitemap.xml`).
- [x] **Gate 2 — QA, Build, Visual Browser Check & Security Audit:** `npm run build` sukses (22 halaman, exit code 0), lulus uji browser desktop `1440px` & mobile `360px`, zero missing assets, zero console errors.
- [ ] **Gate 3 — Konfirmasi User sebelum Commit / Push.**
