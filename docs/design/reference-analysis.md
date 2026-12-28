# Reference Analysis — Verkada → Solusi CCTV

## 1. Sumber Referensi
- **Referensi utama:** `https://www.verkada.com/` (beranda desktop 1440 px & mobile 390 px), `https://www.verkada.com/security-cameras/` (halaman kategori produk desktop 1440 px), dan `https://www.verkada.com/services/` (halaman layanan profesional desktop 1440 px).
- **Metode inspeksi:** Screenshot multi-section pada viewport 1440×900/920 dan 390×844 serta ekstraksi sampel warna aktual dari hasil render Chrome lokal.

## 2. Anatomi Layout & Ritme Permukaan Verkada
Verkada mengandalkan kontras permukaan yang sangat terstruktur (alternating light/mist/dark-teal/slate canvas) sehingga setiap bagian memiliki hirarki baca yang jelas tanpa dekorasi berlebihan:

1. **Header (Putih `#FFFFFF`, 72 px, sticky):**
   - Kiri: logo mark + wordmark gelap (`#09131B`).
   - Tengah: navigasi teks bersih tanpa blok/border berlebihan.
   - Kanan: pasangan tombol **pill penuh (`999px`)** — aksi sekunder outline + aksi utama solid obsidian (`#09131B`).
   - Mobile: logo kiri, tombol pill ringkas + ikon menu kanan.
2. **Hero Beranda (Full-Bleed Dark `#02131F`):**
   - Visual keamanan layar penuh dengan gradasi gelap di bagian bawah.
   - Komposisi split di bagian bawah: judul display putih besar di kiri, paragraf ringkas + tombol pill kontras tinggi di kanan.
   - Indikator slide vertikal tipis di tepi kanan (horizontal di mobile).
3. **Strip Logo / Mitra (Putih `#FFFFFF`):**
   - Baris logo monokrom dengan pemisah hairline tipis, beralih penuh warna saat hover/fokus.
4. **Kartu Solusi Lokasi / Industri (Putih `#FFFFFF`):**
   - Kartu foto portrait bersudut membulat (`14 px`) dengan judul putih di atas gradasi bawah.
   - Di bawah setiap kartu foto: tombol pill outline lebar penuh dengan teks rata kiri dan panah rata kanan (`→`), meniru pola kartu industri Verkada.
   - Navigasi geser horizontal mulus (CSS scroll-snap + tombol panah bundar).
5. **Band Proses / Keunggulan Interaktif (Deep Security Teal `#14374B`):**
   - Judul putih besar di atas, diikuti baris tombol tab berbentuk pill (`#FFFFFF` aktif dengan tinta gelap, outline tipis transparan non-aktif).
   - Di bawah tab: kartu konten elevated (`#115174`, radius `16 px`) berisi 2 kolom — rincian + daftar ceklis + tombol pill putih di kiri, foto tahapan di kanan.
6. **Showcase Pemantauan & Pilar Standar Kerja (`#EAEFF3` Mist → `#2C3E4C` Charcoal Slate):**
   - Bagian atas pada latar `#EAEFF3`: judul + tautan pill split 2 kolom di atas bingkai media lebar (`16:9`) dengan pemutar video on-demand.
   - Bagian bawah pada latar `#2C3E4C`: grid 4 pilar beraksen garis vertikal tipis kiri (`rgba(91,196,230,0.35)`) dan judul pilar berwarna sky-cyan (`#5BC4E6`).
7. **Grid Perangkat (`#EAEFF3` Mist):**
   - Judul dan tautan rata tengah di atas grid 3 kolom kartu `#F8F9FB`/`#FFFFFF` bersudut `14 px`.
   - Tiap kartu menempatkan judul, merek/kategori, dan tautan cyan-blue (`Lihat detail ›`) di atas, diikuti ilustrasi perangkat bersih di bagian bawah.
8. **Closing CTA Band (Deep Security Teal `#14374B`):**
   - Split asimetris: judul + deskripsi ringkas di kiri, tautan/aksi display besar (`Konsultasi WhatsApp ›`) di kanan.
9. **Footer (Putih `#FFFFFF`):**
   - Multi-kolom bersih dengan judul kolom gelap, tautan slate, blok kontak + tombol pill obsidian di sisi kanan, dan baris hak cipta di bawah hairline tipis.

## 3. Adaptasi Responsif (1440 px → 390 px)
- Semua grid turun secara mulus (`3 col → 2 col → 1 col`), sementara carousel lokasi dan pill tab mendukung horizontal scroll alami tanpa memicu horizontal overflow halaman.
- Hero mobile memisahkan bingkai foto atas dan panel teks gelap bawah sehingga headline dan tombol tidak pernah menimpa wajah/objek kamera.
- Seluruh target sentuh minimal `44×44 px`.

## 4. Adaptasi Halaman Layanan (`verkada.com/services/` → `/layanan/`)
- **Hero Terpadu (`PageHero`):** Menggunakan hero dark-teal `.opening` yang seragam ukuran dan tampilannya (`--subhero-h`, `418 px` di desktop `1440 px`) dengan seluruh halaman dalam lainnya (`/produk/`, `/tentang-kami/`, `/artikel/`, `/kontak/`, `/kebijakan-privasi/`).
- **Value Proposition Split Band:** Teks nilai kerja di kiri dan foto kamera di kanan pada kanvas putih bersih.
- **Tiga Cara Bekerja Sama (`#EAEFF3` Mist):** 3 kartu putih bersudut `10 px` sejajar tinggi dengan kicker abu, judul obsidian, uraian ringkas, garis pemisah menuju baris `Cocok untuk:`, dan tautan monokrom obsidian berikon bulat `+` / `›`.
- **Ruang Lingkup 6 Layanan (`#FFFFFF` + Kartu `#F7F8FA`):** Grid 3 kolom bersih bergaya *Customer stories* Verkada tanpa aksen biru (foto 16:10, judul obsidian, 1 paragraf ringkas, tautan CTA WhatsApp `›`).
- **FAQs Layanan & Closing Charcoal CTA Band:** Daftar pertanyaan berpemisah hairline (`max-width: 960 px`) dengan ikon toggle bulat `+`/`−` monokrom, ditutup band `<CtaBand variant="services" />` berlatar charcoal `#2C3E4C`.
