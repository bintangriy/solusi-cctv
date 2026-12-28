# Project Context — solusi-cctv.com

- **Klien:** PT Nusantara Tridaya Inovasi
- **Domain:** `solusi-cctv.com`
- **Framework:** Astro v7 (Static Site Generation)

## Status Milestone Aktif
- [x] **Gate 1 — PRD & SRS:** Dokumen `docs/product/PRD.md` dan `docs/product/SRS.md` tersusun.
- [x] **Arsitektur & Aset:** Konfigurasi Astro, ADR (`docs/architecture/decisions.md`), serta pemindahan aset statis ke `public/assets/` dan `src/styles/`.
- [x] **Integrasi Halaman & Komponen Astro:** Migrasi seluruh halaman (`/`, `/produk`, `/produk/[id]`, `/layanan`, `/tentang-kami`, `/artikel`, `/artikel/[slug]`, `/kontak`, `/kebijakan-privasi`, `404`, `sitemap-index.xml`).
- [x] **Redesign UI Berbasis Verkada:** Dokumentasi sistem desain di `docs/design/` (`reference-analysis.md`, `design-tokens.md`, `design-specification.md`, `component-inventory.md`), pembaruan total token global, logo, header, hero full-bleed, karosel lokasi, tab proses deep-teal, pilar standar kerja slate, grid perangkat, subpage hero, CTA penutup, dan footer.
- [x] **Gate 2 — QA, Build, Visual Browser Check & Accessibility Audit:** `npm run build` sukses (22 halaman, exit code 0, zero warnings), lulus uji interaksi Playwright, zero horizontal overflow di `390 / 768 / 1440 px`, zero console/asset errors, dan **0 pelanggaran WCAG `axe-core`** pada seluruh 10 jenis halaman (desktop & ponsel).
- [ ] **Gate 3 — Konfirmasi User sebelum Commit / Push.**
