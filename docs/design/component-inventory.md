# Component Inventory — Solusi CCTV (Verkada Redesign)

| Komponen | Lokasi File | Peran & Adaptasi Verkada |
| --- | --- | --- |
| `Header` | `src/components/Header.astro` | Navbar putih 72 px sticky, logo mark obsidian+cyan, navigasi tengah, tombol pill outline + solid `#09131B` kanan. |
| `HomeHero` | `src/components/HomeHero.astro` | Hero dark full-bleed `#02131F`, foto penuh dengan vignette bawah, split headline kiri & deskripsi + tombol pill kanan, indikator slide vertikal kanan. |
| `BrandStrip` | `src/components/BrandStrip.astro` | Baris logo 5 merek (`Hikvision`, `Dahua`, `Ezviz`, `HiLook`, `Imou`) monokrom hover-berwarna di atas latar putih. |
| `LocationCarousel` (di `index.astro`) | `src/pages/index.astro` | 6 kartu portrait solusi lokasi dengan foto rounded `14 px`, judul overlay bawah, dan tombol pill outline lebar penuh di bawah foto. |
| `ProcessTabs` (di `index.astro`) | `src/pages/index.astro` | Band `#14374B` berisi 5 pill tab tahapan + kartu elevated `#115174` dengan 2 kolom (penjelasan, 3 poin hasil, pill CTA putih + foto tahap). |
| `SupportShowcase` & `StandardsPillars` (di `index.astro`) | `src/pages/index.astro` | Band `#EAEFF3` dengan media video on-demand + band `#2C3E4C` berisi 4 pilar standar kerja bergaris vertikal cyan. |
| `ProductCard` | `src/components/ProductCard.astro` | Mode `compact` (beranda): gaya kartu produk Verkada (`#FFFFFF` di atas `#EAEFF3`, judul & `Lihat detail ›` di atas, ilustrasi di bawah). Mode katalog: kartu lengkap dengan spesifikasi lipat & tombol pill. |
| `PageHero` | `src/components/PageHero.astro` | Hero gelap `#14374B` konsisten untuk semua halaman dalam dengan breadcrumb sky-cyan, judul putih, dan foto kontekstual tergradasi. |
| `CtaBand` | `src/components/CtaBand.astro` | Band penutup `#14374B` split 2 kolom (teks kiri + tombol aksi besar `Konsultasi WhatsApp ›` kanan). |
| `Footer` | `src/components/Footer.astro` | Footer putih multi-kolom bersih dengan blok kontak + tombol pill obsidian kanan dan baris legal bawah. |
| `FloatingWhatsApp` | `src/components/FloatingWhatsApp.astro` | Tombol cepat melayang bundar yang tersembunyi saat hero beranda terlihat penuh agar tidak mengganggu tampilan hero. |
