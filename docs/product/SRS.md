# SRS: solusi-cctv.com

|  |  |
| :---- | :---- |
| Website | solusi-cctv.com |
| Kode | SCT |
| PIC | Bintang |
| Versi | 0.1 |
| Status | Draf |
| Versi CORE yang dipakai | `[PERLU KONFIRMASI - v0.x.x]` |
| Repo | `solusi-cctv.com-PT-Nusantara-Tridaya-Inovasi` |
| Dokumen terkait | PRD - solusi-cctv.com.md, Tech Spec - Proyek NTI.md, CMS Decision Record - Proyek NTI.md |

---

## 1. Gambaran sistem

`solusi-cctv.com` dibangun menggunakan **Astro (Static Site Generation / SSG)** dengan fokus utama pada kecepatan akses, struktur SEO yang bersih, dan pengalaman konsultasi layanan CCTV tanpa fitur keranjang atau checkout.

Kekhususan implementasi untuk website ini:
- **Design System Terpusat:** Seluruh halaman berbagi token tipografi (`IBM Plex Sans Condensed` & `IBM Plex Sans`) dan token permukaan latar (*surface tokens*) agar tampilan konsisten antara Beranda, `/produk/`, dan halaman layanan.
- **Halaman `/produk/` Berorientasi Solusi & Jasa:** Menggabungkan pengantar konsultatif, navigasi berbasis skenario lokasi, kartu perangkat berbasis fungsi, dan blok alur layanan instalasi di atas variasi latar bertingkat (putih, tint lembut, aksen navy, serta tekstur visual halus).
- **Interaktivitas Ringan:** Pencarian, filter skenario/kategori di `/produk/`, dan penyusunan tautan WhatsApp terkonteks dijalankan dengan JavaScript *client-side* minimal tanpa *bundle* SPA yang berat.

---

## 2. Peta render

> Default semua halaman static. Halaman dibuat SSR hanya bila ada alasan.

| Halaman | URL | Render | Alasan |
| :---- | :---- | :---- | :---- |
| Beranda | `/` | Static | Konten profil layanan, kategori, dan CTA bersifat statis saat build |
| Solusi & Perangkat | `/produk/` | Static | Daftar solusi/perangkat di-build statis; filter & pencarian berjalan ringan di sisi klien |
| Kategori | `/produk/kategori/[kategori]/` | Static | Di-generate via `getStaticPaths()` dari daftar kategori |
| Detail produk | `/produk/[model]/` | Static | Di-generate via `getStaticPaths()` dari daftar perangkat |
| Solusi per lokasi | `/solusi/[lokasi]/` | Static | Di-generate via `getStaticPaths()` dari daftar skenario lokasi |
| Jasa instalasi | `/layanan/instalasi/` | Static | Informasi alur kerja, area layanan, dan garansi bersifat informasional |
| Tentang | `/tentang/` | Static | Profil perusahaan, alamat, dan jam kerja |
| Daftar artikel | `/artikel/` | Static | Indeks artikel edukasi di-generate saat build |
| Artikel | `/artikel/[judul]/` | Static | Di-generate via `getStaticPaths()` dari koleksi artikel |
| Kontak | `/kontak/` | Static | Halaman statis; pengiriman form konsultasi dikirim ke endpoint/layanan eksternal `[PERLU KONFIRMASI]` |
| Kebijakan privasi | `/kebijakan-privasi/` | Static | Dokumen legal statis |

---

## 3. Content model CMS

> Mengacu pada koleksi bawaan CORE (produk/layanan, artikel, pengaturan kontak) dengan penambahan field khusus untuk kebutuhan `solusi-cctv.com`.

### Koleksi: Produk / Solusi Perangkat (`products`)

| Field | Tipe | Wajib | Validasi / catatan |
| :---- | :---- | :---- | :---- |
| `title` | teks | Ya | Nama perangkat/solusi, maks. 80 karakter |
| `slug` | teks | Ya | Huruf kecil, tanda hubung (`kebab-case`), unik |
| `SCT-CMS-001` `scenario_tags` | array / relasi | Ya | Skenario lokasi (mis. `rumah-ruko`, `kantor`, `gudang-outdoor`) |
| `SCT-CMS-002` `placement_note` | teks | Ya | Rekomendasi fungsi/penempatan singkat (maks. 120 karakter) |
| `SCT-CMS-003` `key_capabilities` | array teks | Ya | Maks. 3 poin kapabilitas inti untuk tampilan kartu `/produk/` |
| `SCT-CMS-004` `brand` | teks / enum | Ya | Merek perangkat yang dikonfirmasi NTI `[PERLU KONFIRMASI]` |
| `SCT-CMS-005` `is_featured_solution` | boolean | Tidak | Menandai item prioritas pada sorotan solusi di `/produk/` |

### Koleksi: Solusi per Lokasi (`solutions`)

| Field | Tipe | Wajib | Validasi / catatan |
| :---- | :---- | :---- | :---- |
| `title` | teks | Ya | Nama skenario lokasi (mis. `Rumah & Ruko`, `Kantor`, `Gudang & Pabrik`) |
| `slug` | teks | Ya | Huruf kecil, tanda hubung, unik |
| `SCT-CMS-006` `monitoring_points` | array teks | Ya | Daftar titik pantau yang direkomendasikan |
| `SCT-CMS-007` `recommended_camera_types` | array teks | Ya | Jenis kamera yang sesuai untuk lokasi tersebut |

### Koleksi: Artikel (`articles`)

| Field | Tipe | Wajib | Validasi / catatan |
| :---- | :---- | :---- | :---- |
| `SCT-CMS-008` `related_solution_slug` | teks | Tidak | Opsional, untuk menautkan artikel edukasi ke halaman `/solusi/[lokasi]/` atau `/produk/` |

---

## 4. Kebutuhan fungsional teknis

| ID PRD | Cara dibangun | Data / komponen | Catatan |
| :---- | :---- | :---- | :---- |
| SCT-FR-001 | Definisikan CSS custom properties tipografi (`--font-heading: "IBM Plex Sans Condensed"`, `--font-body: "IBM Plex Sans"`) di file token global, muat font di `<head>` layout utama dengan `font-display: swap`. | `src/styles/tokens.css`, `src/layouts/BaseLayout.astro` | Terapkan secara global agar tidak ada fallback font berbeda antar halaman. |
| SCT-FR-002 | Susun halaman `/produk/` dengan urutan seksi: (1) Hero pengantar konsultatif + CTA, (2) Pemilih skenario lokasi, (3) Daftar solusi perangkat berbasis fungsi tanpa harga eceran, (4) Blok 4 langkah alur jasa instalasi, (5) Bottom CTA band. | `src/pages/produk/index.astro`, `SolutionCard.astro`, `ServiceSteps.astro` | Hindari sidebar filter padat ala *marketplace*; fokuskan teks kartu pada fungsi penempatan. |
| SCT-FR-003 | Terapkan kelas permukaan bergantian (`.surface-white`, `.surface-tint` `#f5f7f9`, `.surface-navy` `#142b45`) dan pola/grid teknis SVG/CSS beropasitas rendah pada header/transisi `/produk/` beserta aset visual instalasi. | `src/styles/surfaces.css`, `src/assets/` | Minimal 3 variasi permukaan latar di `/produk/` untuk kedalaman visual. |
| SCT-FR-004 | Buat fungsi helper `buildWhatsAppUrl({ context, itemTitle, locationType })` yang merangkai URL `https://wa.me/<nomor>` dengan teks pesan otomatis ter-encode (`encodeURIComponent`). | `src/utils/whatsapp.ts`, komponen `WhatsAppButton.astro`, `FloatingWhatsApp.astro` | Nomor diambil dari variabel environment/pengaturan situs, bukan hardcoded dummy. |
| SCT-FR-005 | Tambahkan bar pencarian & *pill* filter skenario/kategori ringkas di `/produk/` yang memfilter elemen kartu via atribut `data-scenario`, `data-category`, dan `data-keywords` di *client-side*. | `src/scripts/product-filter.ts` (atau inline script terstruktur) | Tampilkan *empty state* dengan CTA konsultasi WhatsApp jika hasil 0. |
| SCT-FR-006 | Bangun halaman statis `/layanan/instalasi/` untuk detail alur kerja, area layanan, & garansi, serta rute dinamis `/solusi/[lokasi]/` menggunakan `getStaticPaths()`. | `src/pages/layanan/instalasi.astro`, `src/pages/solusi/[lokasi].astro` | Terhubung langsung dari kartu skenario di Beranda dan `/produk/`. |
| SCT-FR-007 | Bangun rute `/produk/[model]/`, `/artikel/`, `/artikel/[judul]/`, dan `/kebijakan-privasi/` menggunakan layout dan token tipografi yang sama. | `src/pages/produk/[model].astro`, `src/pages/artikel/...`, `src/pages/kebijakan-privasi.astro` | Semua tautan internal diverifikasi saat build. |

---

## 5. Form dan integrasi

| Integrasi | Detail untuk website ini |
| :---- | :---- |
| WhatsApp | Nomor resmi NTI `[PERLU KONFIRMASI]`. Isi pesan otomatis: menyertakan konteks halaman/produk, contoh: *"Halo tim Solusi CCTV, saya ingin konsultasi mengenai [Nama Perangkat / Solusi Lokasi]. Lokasi saya di [jenis lokasi] dengan perkiraan [jumlah] titik kamera."* |
| Form (`/kontak/`) | Field: `nama` (wajib), `whatsapp` (wajib), `email` (opsional), `jenis_lokasi` (wajib), `perkiraan_titik` (opsional), `catatan` (opsional), `persetujuan_privasi` (wajib). Tujuan pengiriman: `[PERLU KONFIRMASI endpoint/email tujuan NTI]`. |
| GA4 | Event `generate_lead` dikirim dari: (1) Klik tombol CTA WhatsApp (header, floating widget, kartu solusi, dan CTA penutup) dengan parameter `lead_source: 'whatsapp'`, serta (2) Pengiriman form konsultasi berhasil dengan parameter `lead_source: 'contact_form'`. |

---

## 6. Peran dan akses admin

| Peran | Bisa melakukan |
| :---- | :---- |
| Admin / Konten NTI `[PERLU KONFIRMASI]` | Mengelola data produk/solusi, artikel edukasi, serta memperbarui informasi kontak resmi (WhatsApp, alamat, jam kerja) di CMS. |
| Developer / Maintainer | Mengelola struktur halaman Astro, *design tokens*, konfigurasi environment, dan deployment ke staging/produksi. |

---

## 7. Kebutuhan non-fungsional

| ID | Kebutuhan | Cara cek |
| :---- | :---- | :---- |
| SCT-NFR-001 | Konsistensi tipografi global tanpa FOUT berlebih dan tanpa font liar antar halaman | Inspeksi *computed styles* pada `h1`–`h4` dan `body` di Beranda, `/produk/`, dan `/layanan/instalasi/` via DevTools |
| SCT-NFR-002 | Responsivitas tata letak dan keterbacaan visual (terutama variasi latar & kartu `/produk/`) | Uji visual di viewport 360px, 768px, dan 1440px |
| SCT-NFR-003 | Keamanan dasar website statis (tanpa secret di repo, tautan eksternal aman, validasi input form) | Audit kode, cek `rel="noopener noreferrer"` pada tautan eksternal, dan uji validasi form |
| SCT-NFR-004 | Kesiapan SEO teknis dan performa build | `npm run build` sukses (exit code 0), setiap halaman memiliki `<title>`, `<meta description>`, `h1` tunggal, serta `sitemap.xml` & `robots.txt` valid |

---

## 8. Kondisi kosong, loading, dan gagal

| Situasi | Yang tampil ke pengunjung |
| :---- | :---- |
| Pencarian / filter di `/produk/` tidak menemukan hasil | Pesan ramah (*"Solusi spesifik belum ditemukan di daftar ini"*) disertai tombol CTA **Konsultasikan Kebutuhan via WhatsApp** |
| Form konsultasi sedang mengirim (*loading*) | Tombol submit dinonaktifkan sementara dengan label *"Mengirim..."* untuk mencegah pengiriman ganda |
| Form gagal terkirim | Pesan error yang jelas di atas/bawah form dengan opsi alternatif menghubungi tim langsung lewat WhatsApp |
| Gambar perangkat / latar gagal dimuat | Fallback warna permukaan solid (`#f5f7f9`) atau ikon placeholder agar tata letak tidak bergeser |
| Halaman tidak ditemukan | Halaman 404 dengan pesan jelas serta link kembali ke Beranda dan halaman `/produk/` |

---

## 9. Konfigurasi environment

> Tulis nama variabel saja, tidak pernah nilainya.

| Nama variabel | Fungsi | Staging | Produksi |
| :---- | :---- | :---- | :---- |
| `PUBLIC_SITE_URL` | Base URL kanonikal untuk meta tag, OpenGraph, dan sitemap | Ya | Ya |
| `PUBLIC_WHATSAPP_NUMBER` | Nomor WhatsApp resmi NTI untuk generator tautan konsultasi | Ya | Ya |
| `PUBLIC_GA4_MEASUREMENT_ID` | ID pengukuran Google Analytics 4 untuk pelacakan event `generate_lead` | Ya | Ya |
| `CMS_API_URL` | Endpoint API CMS untuk pengambilan konten saat build `[PERLU KONFIRMASI]` | Ya | Ya |
| `CMS_API_TOKEN` | Token akses baca CMS (hanya digunakan saat build/server) `[PERLU KONFIRMASI]` | Ya | Ya |
| `CONTACT_FORM_ENDPOINT` | Endpoint tujuan pengiriman data form konsultasi `[PERLU KONFIRMASI]` | Ya | Ya |

Subdomain staging: `[PERLU KONFIRMASI]`

---

## 10. Keputusan teknis website ini

| Tanggal | Keputusan | Alasan | Diputuskan oleh |
| :---- | :---- | :---- | :---- |
| 19/12/2026 | Menggunakan Astro SSG sebagai *default* render untuk seluruh halaman publik | Kecepatan muat tinggi, optimal untuk SEO, dan tidak membutuhkan proses server dinamis untuk halaman informasional | Bintang |
| 19/12/2026 | Mengelola tipografi dan variasi latar melalui token CSS global | Menjaga konsistensi font (`IBM Plex Sans Condensed` & `IBM Plex Sans`) serta memastikan halaman `/produk/` memiliki kedalaman visual yang selaras dengan Beranda | Bintang |
| 19/12/2026 | Filter `/produk/` dijalankan *client-side* dengan JS minimal berbasis skenario & kategori | Memberikan pengalaman eksplorasi cepat tanpa memerlukan SSR atau ketergantungan framework UI berat | Bintang |

---

## 11. Riwayat perubahan

| Tanggal | Versi | Perubahan | Oleh |
| :---- | :---- | :---- | :---- |
| 19/12/2026 | 0.1 | Penyusunan draf awal SRS berdasarkan PRD, struktur Astro, dan standar proyek | Bintang |

