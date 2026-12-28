# solusi-cctv.com

Katalog CCTV dan jasa instalasi tanpa checkout. Pelanggan berkonsultasi sebelum menerima penawaran.

- Klien: PT Nusantara Tridaya Inovasi
- PIC: Bintang
- Target tayang: 15 Februari 2027
- Demo desain: https://solusi-cctv.vercel.app/
- [Brief website](https://docs.google.com/document/d/1u_JLunGldv-m2J0yRtnD6bWrd2k0sNEq8CXi88Ujnfs/edit)
- [Standar website dan SEO](https://docs.google.com/document/d/1G7J2vOObibVlcxyvVGXXgxsNVJ6VtLIKgep-x1OOXOU/edit)

Website ini terintegrasi penuh menggunakan Astro SSG (seluruh halaman, perencana kebutuhan 4 langkah, detail perangkat, artikel, form konsultasi WhatsApp, dan sitemap).

## Menjalankan di komputer

Butuh Node.js 22.23.4 atau lebih baru (versi genap).

```sh
npm install
npm run dev
```

Buka http://localhost:4321.

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan website saat development |
| `npm run build` | Membuat versi produksi di folder `dist/` |
| `npm run preview` | Melihat hasil build sebelum deploy |

## SEO dan preview

Build memakai canonical https://solusi-cctv.com/ dan menghasilkan `sitemap-index.xml`. Vercel Preview memakai `noindex` secara otomatis. Untuk hosting pratinjau lain, atur `PUBLIC_SITE_ENV=preview` sebelum build. Server lokal mengirim header `X-Robots-Tag: noindex`.

Aturan 301 di `vercel.json` mencakup pola umum WordPress dan WooCommerce. Cocokkan dengan ekspor permalink situs lama untuk melengkapi slug khusus dan URL berbasis ID.

## Struktur

```text
public/            favicon dan file statis
public/assets/images/  foto WebP lokal dan logo
ASSET_SOURCES.md       sumber dan lisensi foto
src/components/    komponen
src/layouts/       kerangka halaman
src/pages/         setiap file menjadi satu halaman
astro.config.mjs   konfigurasi Astro
```

## Cara kerja

1. Baca brief dan standar website sebelum mulai.
2. Buat branch dari `main`, misalnya `feat/homepage`.
3. Jalankan `npm run build` dan pastikan berhasil.
4. Buat pull request dan minta satu anggota tim memeriksa.
5. Merge setelah disetujui.

Jangan menyimpan password, API key, atau file `.env` di repository. Jangan memakai data contoh dari demo sebelum dikonfirmasi klien.
