# PRD: solusi-cctv.com

|  |  |
| :---- | :---- |
| Website | solusi-cctv.com |
| Kode | SCT |
| PIC | Bintang |
| Versi | 0.1 |
| Status | Draf |
| Demo desain | [https://solusi-cctv.vercel.app/](https://solusi-cctv.vercel.app/) |
| Target go-live | 28/01/2027 (gelombang 2) |
| Dokumen terkait | SRS - solusi-cctv.com.md, Rencana Teknis - solusi-cctv.com.md, Standar Website dan SEO - solusi-cctv.com, Tech Spec - Proyek NTI.md |

---

## 1. Tujuan dan fungsi website

Penjualan unit CCTV dan jasa instalasi tanpa checkout. Pengunjung berkonsultasi dulu, lalu menerima penawaran sesuai lokasi, jumlah kamera, dan jenis instalasi. Konten lebih berat ke jasa dan solusi (D-19), sehingga seluruh halaman—termasuk `/produk/`—berfungsi mengarahkan pengunjung menuju konsultasi kebutuhan dan layanan instalasi, bukan sekadar menampilkan katalog perangkat.

Website dianggap selesai bila:

- [ ] Semua produk, merek, dan model benar-benar dijual NTI.
- [ ] Nomor WhatsApp dan alamat contoh sudah diganti.
- [ ] Tipografi (jenis font, skala ukuran, dan ketebalan) konsisten di seluruh halaman.
- [ ] Halaman `/produk/` menonjolkan konsultasi dan jasa instalasi dengan latar visual yang bervariasi (tidak polos dan tidak terasa seperti katalog *e-commerce*).
- [ ] Filter ringkas dan tombol WhatsApp berfungsi di HP maupun desktop.

## 2. Target pengunjung

- Pemilik rumah, toko, dan kantor.
- Pengelola gudang, gedung, dan pabrik.
- Tim pengadaan perusahaan dan instansi.

## 3. Alur pengunjung

1. Masuk melalui Beranda atau `/produk/`, memahami pendekatan solusi berdasarkan lokasi/kebutuhan serta alur jasa instalasi, melihat rekomendasi perangkat, lalu berkonsultasi lewat WhatsApp.
2. Pesan WhatsApp sudah terisi konteks produk/solusi, jenis lokasi, dan perkiraan jumlah kamera.
3. Pelanggan jasa pasang dapat langsung masuk ke halaman instalasi (`/layanan/instalasi/`) atau memilih solusi per lokasi (`/solusi/[lokasi]/`).

## 4. Daftar halaman

> URL dari peta halaman di dokumen Standar. Halaman yang belum punya konten dari NTI tidak ditayangkan.

| Halaman | URL | Isi utama | Tayang saat launch | Status |
| :---- | :---- | :---- | :---- | :---- |
| Beranda | `/` | Pengantar layanan, solusi per lokasi, jasa instalasi, kategori perangkat, tombol konsultasi | Ya | Perlu konfirmasi |
| Solusi & Perangkat | `/produk/` | Pengantar konsultatif, skenario kebutuhan lokasi, rekomendasi perangkat berorientasi fungsi, alur jasa instalasi, filter ringkas & pencarian, latar visual bertingkat, CTA konsultasi | Ya | Perlu konfirmasi |
| Kategori | `/produk/kategori/[kategori]/` | Rekomendasi perangkat dalam satu kategori beserta panduan penempatannya | Ya | Perlu konfirmasi |
| Detail produk | `/produk/[model]/` | Foto, kegunaan, tabel spesifikasi, produk terkait, tombol tanya | Ya | Perlu konfirmasi |
| Solusi per lokasi | `/solusi/[lokasi]/` | Titik yang perlu dipantau, jenis kamera yang cocok, contoh kebutuhan | Ya | Perlu konfirmasi |
| Jasa instalasi | `/layanan/instalasi/` | Langkah kerja dari survei sampai serah terima, area layanan, garansi | Ya | Perlu konfirmasi |
| Tentang | `/tentang/` | Profil, alamat, jam kerja | Ya | Perlu konfirmasi |
| Daftar artikel | `/artikel/` | Panduan memilih dan merawat CCTV | Ya | Perlu konfirmasi |
| Artikel | `/artikel/[judul]/` | Satu artikel | Ya | Perlu konfirmasi |
| Kontak | `/kontak/` | Alamat, jam kerja, WhatsApp | Ya | Perlu konfirmasi |
| Kebijakan privasi | `/kebijakan-privasi/` | Wajib karena ada form | Ya | Perlu konfirmasi |

## 5. Daftar fitur

| ID | Fitur | Prioritas | Halaman | Status |
| :---- | :---- | :---- | :---- | :---- |
| SCT-FR-001 | Sistem tipografi dan konsistensi font global | P0 | Semua halaman | Disepakati |
| SCT-FR-002 | Halaman `/produk/` berorientasi konsultasi dan layanan | P0 | `/produk/` | Disepakati |
| SCT-FR-003 | Tata latar bertingkat dan kedalaman visual `/produk/` | P0 | `/produk/` | Disepakati |
| SCT-FR-004 | Konsultasi WhatsApp terkonteks (*pre-filled message*) | P0 | Semua halaman | Disepakati |
| SCT-FR-005 | Pencarian dan filter ringkas solusi perangkat | P0 | `/produk/` | Disepakati |
| SCT-FR-006 | Halaman jasa instalasi dan solusi per lokasi | P0 | `/layanan/instalasi/`, `/solusi/[lokasi]/` | Disepakati |
| SCT-FR-007 | Halaman detail perangkat, artikel edukasi, dan legal | P1 | `/produk/[model]/`, `/artikel/`, `/kebijakan-privasi/` | Disepakati |

## 6. Detail fitur

### SCT-FR-001 · Sistem tipografi dan konsistensi font global · P0

Menetapkan satu sistem tipografi yang seragam di seluruh halaman dan komponen website menggunakan `IBM Plex Sans Condensed` untuk judul (*heading*) dan `IBM Plex Sans` untuk teks isi, label UI, navigasi, serta tombol. Fitur ini memastikan identitas visual yang rapi dan konsisten bagi seluruh pengunjung di desktop maupun HP.

Data dari CMS: Tidak

Acceptance criteria:

- [ ] Seluruh *heading* (`h1`–`h4`) di semua halaman menggunakan `IBM Plex Sans Condensed` (weight `600`) dengan skala ukuran yang terstandar lewat token CSS global.
- [ ] Seluruh teks isi, navigasi, kartu, badge, dan tombol menggunakan `IBM Plex Sans` (`400`, `500`, `600`) tanpa jatuh ke font default browser atau mencampur font lain.
- [ ] Font dimuat dengan `font-display: swap` tanpa pergeseran tata letak berlebih.
- [ ] Tampil rapi di lebar 360, 768, dan 1440 px.

QA (diisi Ilham): Belum · -

---

### SCT-FR-002 · Halaman `/produk/` berorientasi konsultasi dan layanan · P0

Merancang halaman `/produk/` sebagai halaman **Solusi Perangkat & Pendampingan Layanan** alih-alih katalog *e-commerce* atau daftar SKU kaku. Pengunjung dipandu memilih solusi berdasarkan kebutuhan lokasi dan diajak berkonsultasi mengenai pemasangan, survei titik pantau, serta pemeliharaan.

Data dari CMS: Ya, koleksi `products` dan `solutions` `[PERLU KONFIRMASI]`

Acceptance criteria:

- [ ] Bagian atas `/produk/` menampilkan pengantar konsultatif (bukan sekadar judul katalog) dengan tombol CTA langsung ke konsultasi WhatsApp dan/atau halaman instalasi.
- [ ] Tersedia pengelompokan berbasis skenario/kebutuhan lokasi (mis. rumah/ruko, kantor, gudang/area outdoor) sebelum atau mendampingi daftar perangkat.
- [ ] Kartu perangkat menonjolkan kegunaan/skenario penempatan, maksimal 3 poin kapabilitas ringkas, status konsultatif (tanpa harga eceran), dan tombol CTA konsultasi (`Konsultasikan Solusi Ini`).
- [ ] Halaman `/produk/` menyertakan blok ringkas alur layanan instalasi (survei lokasi, rekomendasi perangkat, pemasangan & konfigurasi, garansi/maintenance) dan CTA penutup.
- [ ] Tampil rapi di lebar 360, 768, dan 1440 px.

QA (diisi Ilham): Belum · -

---

### SCT-FR-003 · Tata latar bertingkat dan kedalaman visual `/produk/` · P0

Memberikan variasi permukaan latar (*layered background*) dan elemen visual kontekstual pada halaman `/produk/` agar tidak terlihat putih polos dari atas ke bawah. Pola latar dibuat selaras dengan halaman Beranda menggunakan kombinasi warna latar yang terstruktur dan visual instalasi/lingkungan.

Data dari CMS: Tidak

Acceptance criteria:

- [ ] Halaman `/produk/` menggunakan minimal 3 variasi permukaan latar antar seksi (mis. area pengantar bertekstur/tint lembut, area solusi putih/tint, blok alur layanan, dan CTA band navy).
- [ ] Bagian pengantar atau transisi seksi dilengkapi elemen visual kontekstual (foto/ilustrasi instalasi atau pola garis teknis halus beropasitas rendah) yang tidak mengganggu keterbacaan teks.
- [ ] Kartu perangkat memiliki batas, jarak (*spacing*), dan kontras latar yang jelas terhadap wadahnya.
- [ ] Tampil rapi di lebar 360, 768, dan 1440 px.

QA (diisi Ilham): Belum · -

---

### SCT-FR-004 · Konsultasi WhatsApp terkonteks (*pre-filled message*) · P0

Menyediakan tombol konsultasi WhatsApp di header, tombol mengambang, kartu solusi/perangkat, dan banner CTA penutup yang otomatis mengisi pesan awal sesuai konteks halaman atau perangkat yang dipilih pengunjung.

Data dari CMS: Tidak (nomor WhatsApp resmi dari konfigurasi situs `[PERLU KONFIRMASI]`)

Acceptance criteria:

- [ ] Klik tombol WhatsApp dari kartu perangkat otomatis menyertakan nama/kategori perangkat dalam teks pesan.
- [ ] Klik tombol WhatsApp dari halaman umum atau banner penutup menyertakan ajakan konsultasi kebutuhan lokasi dan jumlah titik kamera.
- [ ] Nomor WhatsApp dan alamat kontak yang digunakan bukan data placeholder demo.
- [ ] Tampil rapi di lebar 360, 768, dan 1440 px.

QA (diisi Ilham): Belum · -

---

### SCT-FR-005 · Pencarian dan filter ringkas solusi perangkat · P0

Menyediakan pencarian kata kunci dan filter kategori/merek yang ringkas pada `/produk/` agar pengunjung tetap dapat menemukan tipe perangkat tertentu dengan mudah tanpa membuat tampilan didominasi sidebar filter ala toko online.

Data dari CMS: Ya, koleksi `products` `[PERLU KONFIRMASI]`

Acceptance criteria:

- [ ] Pengunjung dapat memfilter perangkat berdasarkan kategori utama dan/atau kebutuhan lokasi serta mencari berdasarkan nama/kata kunci.
- [ ] Tampilan filter ringkas (tidak memenuhi area layar secara berlebihan) dan mudah digunakan dengan satu jempol di layar HP.
- [ ] Menampilkan pesan kosong (*empty state*) yang tetap mengarahkan ke konsultasi WhatsApp jika pencarian tidak ditemukan.
- [ ] Tampil rapi di lebar 360, 768, dan 1440 px.

QA (diisi Ilham): Belum · -

---

### SCT-FR-006 · Halaman jasa instalasi dan solusi per lokasi · P0

Menyediakan halaman khusus `/layanan/instalasi/` dan `/solusi/[lokasi]/` yang menjelaskan langkah kerja pemasangan CCTV dari survei hingga serah terima, cakupan area layanan, garansi, serta panduan titik pantau per jenis lokasi.

Data dari CMS: Ya, koleksi `solutions` dan `services` `[PERLU KONFIRMASI]`

Acceptance criteria:

- [ ] Halaman `/layanan/instalasi/` menampilkan tahapan kerja (survei, penawaran, pemasangan, konfigurasi, garansi/maintenance), area layanan, dan tombol konsultasi.
- [ ] Halaman `/solusi/[lokasi]/` menampilkan titik yang perlu dipantau, jenis kamera yang cocok, dan contoh kebutuhan untuk masing-masing tipe lokasi.
- [ ] Tampil rapi di lebar 360, 768, dan 1440 px.

QA (diisi Ilham): Belum · -

---

### SCT-FR-007 · Halaman detail perangkat, artikel edukasi, dan legal · P1

Menyediakan halaman `/produk/[model]/` untuk informasi perangkat lebih rinci, `/artikel/` untuk edukasi pemilihan & perawatan CCTV, serta `/kebijakan-privasi/` untuk kepatuhan formulir kontak.

Data dari CMS: Ya, koleksi `products` dan `articles` `[PERLU KONFIRMASI]`

Acceptance criteria:

- [ ] Halaman `/produk/[model]/` menampilkan foto, kegunaan, tabel spesifikasi, perangkat terkait, dan tombol tanya WhatsApp.
- [ ] Halaman `/artikel/` dan `/artikel/[judul]/` menampilkan daftar serta isi artikel panduan memilih dan merawat CCTV.
- [ ] Halaman `/kebijakan-privasi/` dapat diakses dari footer dan halaman kontak.
- [ ] Tampil rapi di lebar 360, 768, dan 1440 px.

QA (diisi Ilham): Belum · -

---

## 7. Konten dan materi

| Item | Untuk halaman/fitur | Sumber | PIC | Status konfirmasi NTI |
| :---- | :---- | :---- | :---- | :---- |
| Nomor WhatsApp dan alamat contoh | Semua | Demo (harus diganti) | Bintang | Belum |
| Merek, model, dan spesifikasi produk (masih data contoh) | Produk | Demo (harus diganti) | Bintang | Belum |
| Logo dan identitas resmi | Semua | NTI | Bintang | Belum |
| Kontak resmi (WhatsApp, telepon, email, alamat) | Semua | NTI | Bintang | Belum |
| Foto/visual dokumentasi instalasi & survei lapangan | `/produk/`, `/layanan/instalasi/`, Beranda | NTI | Bintang | Belum |
| Copywriting skenario kebutuhan per lokasi & alur layanan | `/produk/`, `/solusi/[lokasi]/` | Riset tim / NTI | Bintang | Belum |
| Artikel panduan memilih dan merawat CCTV | `/artikel/` | Riset tim / NTI | Bintang | Belum |

## 8. Di luar scope

- Kamera konferensi dan PTZ untuk rapat (milik telycam.id)
- Sewa kamera (milik inovasi-media.com)
- Checkout, keranjang belanja, dan pembayaran online

## 9. Perlu konfirmasi

| Pertanyaan | Ditujukan ke | Tanggal tanya | Jawaban | Tanggal jawab |
| :---- | :---- | :---- | :---- | :---- |
| Merek dan model yang benar-benar dijual (riset tim, lalu dikonfirmasi NTI, D-24). | NTI |  |  |  |
| Area layanan instalasi dan garansinya. | NTI |  |  |  |
| Apakah konsultasi memang gratis (dokumen Standar meminta konfirmasi). | NTI |  |  |  |
| Ketersediaan foto dokumentasi instalasi asli NTI untuk halaman `/produk/` dan `/layanan/instalasi/`. | NTI |  |  |  |

## 10. Riwayat perubahan

| Tanggal | Versi | Perubahan | Diputuskan oleh |
| :---- | :---- | :---- | :---- |
| 19/12/2026 | 0.1 | Draf awal disalin dari Brief dan dokumen Standar, dilengkapi detail fitur dan materi | Bintang |
