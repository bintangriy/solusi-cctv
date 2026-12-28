# Referensi desain Solusi CCTV

## Tampilan beranda saat ini (Base Design Verkada)

[Desktop 1440 px](docs/screenshots/ui-1440.jpg) · [Ponsel 390 px](docs/screenshots/ui-390.jpg) · [Analisis & Token Desain](docs/design/reference-analysis.md)

- Seluruh sistem desain mengadaptasi base visual **Verkada** (`verkada.com` dan `verkada.com/security-cameras/`): palet obsidian `#09131B`, deep security teal `#14374B`, elevated teal `#115174`, charcoal slate `#2C3E4C`, mist gray `#EAEFF3`, aksen cyan-blue `#0076A3` / `#00658C` (terang) dan `#89DCF5` (gelap), tipografi `Manrope Variable`, serta tombol berbentuk pill (`9999px`).
- **Header & Footer:** Top bar putih bersih `72 px` dengan logo obsidian-cyan, navigasi tengah, dan pasangan tombol pill (`Rencanakan` + `Konsultasi`). Footer putih 5 kolom dengan blok kontak dan tombol pill obsidian di sisi kanan.
- **Beranda:** Hero full-bleed video *autoplay* gelap (`#02131F`, `cctv-hero.mp4` tanpa tombol putar/jeda), strip 5 merek (`Hikvision`, `Dahua`, `Ezviz`, `HiLook`, `Imou`), karosel 6 kartu portrait solusi lokasi dengan tombol pill lebar penuh, band proses 5 tahap interaktif (`#14374B` + kartu `#115174`), showcase video dukungan *autoplay* (`#EAEFF3`, `cctv-gedung.mp4`), 4 pilar standar kerja (`#2C3E4C`), grid 6 perangkat gaya Verkada (`#EAEFF3`), FAQ, dan band CTA penutup asimetris (`#14374B`).
- **Halaman dalam:** Seluruh subpage (`/produk/`, `/layanan/`, `/tentang-kami/`, `/artikel/`, `/kontak/`, `/kebijakan-privasi/`) memakai hero dark-teal `#14374B` terpadu, kartu berkontur halus, dan tombol pill konsisten.
- **Verifikasi Quality Gate 2:** Build Astro `22` halaman sukses tanpa peringatan, nol *horizontal overflow* di `390 / 768 / 1440 px`, nol galat konsol/aset, dan **0 pelanggaran WCAG `axe-core`** pada seluruh 10 templat halaman (desktop & ponsel).
- Bagian proyek dan testimoni tetap otomatis muncul ketika `COMPANY_CONFIG.projects` dan `COMPANY_CONFIG.testimonials` di [config.ts](src/data/config.ts) terisi.

## Arsip desain sebelumnya

Bagian berikut mendokumentasikan iterasi sebelum pembaruan beranda, navigasi, dan katalog.

### Arah desain dan perbandingan

[Galeri sebelum dan sesudah](docs/redesign/index.html) memuat 10 jenis halaman, masing-masing pada 1440 dan 390 px. Buka berkas HTML lokal di browser bersama folder gambarnya. Untuk halaman dinamis dipilih satu artikel dan satu perangkat sebagai contoh. Pengambilan gambar memakai mode pengurangan gerak agar video tidak mengganggu perbandingan.

| Beranda | Sebelum | Sesudah |
| --- | --- | --- |
| Desktop | [1440 px](docs/redesign/before1440home.jpg) | [1440 px](docs/redesign/after1440home.jpg) |
| Ponsel | [390 px](docs/redesign/before390home.jpg) | [390 px](docs/redesign/after390home.jpg) |

Kedua situs ditinjau dari atas sampai bawah di Chrome sebelum implementasi. Angka di bawah merupakan hasil pengamatan pada viewport 1440 dan 390 px.

- [Inovasi Media, Layanan](https://inovasi-media.yookosek.workers.dev/layanan/) menempatkan judul besar (57,6 dan 36 px, bobot 600) dalam area selebar sekitar 90% layar. Tiga kolom foto menjadi satu pada ponsel. Filter LED Videotron menyisakan satu hasil. Respons filter sekitar 200 ms dan transisi foto 550 ms. Ajakan konsultasi rata kiri menutup katalog.
- [Telycam Indonesia](https://telycam-id.vercel.app/) mengawali halaman dengan sorotan produk dan pasangan foto terang. Judul produk berukuran 37 dan 26 px dengan bobot 600. Pilihan Pendidikan mengganti visual skenario menjadi ruang kelas. Navigasi bergaris aktif, teks di atas gradien dan perpindahan sekitar 420 hingga 560 ms menjaga keterbacaan. Setelahnya ada dukungan dua kolom, empat bidang penggunaan dan tiga jalur bantuan.
- Solusi CCTV mempertahankan margin 6vw, lebar maksimum 1520 px dan tipografi Manrope. Konten beranda menggunakan jarak vertikal 56 hingga 112 px, judul bagian berbobot 650 dan sudut foto 5 px. Layanan mendahului perangkat. Semua foto tetap berasal dari koleksi proyek.

| Halaman | Bagian | Acuan utama | Penerapan |
| --- | --- | --- | --- |
| Beranda | Solusi lokasi | Telycam, skenario | Enam lokasi berbagi satu bidang foto. Di desktop, judul dan aksi berada di atas gradasi. Di ponsel, pemilih bisa digeser di atas foto 4:3 dan teks berada di bawahnya. |
| Beranda | Proses pelayanan | Inovasi Media, layanan dan Telycam, skenario | Lima tahap bernomor dengan pemisah, uraian yang dapat dibuka dan pergantian foto sesuai tahap. |
| Beranda | Keunggulan | Telycam, dukungan | Foto lapangan bersebelahan dengan empat uraian dari survei hingga pengujian dan dukungan lanjutan. |
| Beranda | Pilihan perangkat | Inovasi Media, katalog | Empat contoh dengan merek, fungsi dan tautan detail. Tautan katalog tersedia di samping judul. |
| Beranda | FAQ | Telycam, dukungan dan Inovasi Media, rincian teknis | Pengantar dan panduan di kiri, tujuh jawaban yang dapat dibuka secara independen di kanan. |
| Beranda, layanan, perencana, tentang, panduan | Konsultasi | Inovasi Media, penutup dan Telycam, jalur bantuan | Judul rata kiri, WhatsApp utama dan aksi kedua sesuai konteks. Foto di kanan berpindah ke bawah pada ponsel. |
| Layanan | Navigasi dan enam layanan | Inovasi Media, kategori dan katalog | Tautan bagian, foto dan uraian singkat dalam tiga, dua atau satu kolom. Masalah dan hasil pekerjaan dapat dibuka terpisah. |
| Perencana | Pilihan dan ringkasan | Telycam, skenario | Foto lokasi melebar dan ringkasan dipisahkan dengan garis biru. Empat langkah dan perhitungan tetap sama. |
| Katalog | Pencarian, filter dan panduan | Inovasi Media, katalog dan Telycam, bidang penggunaan | Spesifikasi dibuka sesuai kebutuhan. Empat panduan visual berada di bawah katalog. |
| Detail perangkat | Spesifikasi dan rekomendasi | Inovasi Media, data teknis | Judul dan kontrol di samping rincian pada desktop. Perangkat terkait dalam dua kolom dan penawaran di akhir. |
| Tentang kami | Profil, nilai dan infrastruktur | Telycam, dukungan dan industri | Foto besar, kolom sejajar dan judul di atas foto infrastruktur. |
| Kontak | Saluran kontak dan form | Telycam, dukungan | Informasi kontak di sisi formulir beraksen garis biru. Formulir muncul lebih dulu di ponsel. |
| Panduan | Daftar dan isi artikel | Telycam, sorotan dan Inovasi Media, daftar | Artikel pertama mendapat foto lebar. Isi artikel memakai jarak baris lebih lega, konsultasi kontekstual dan bacaan terkait. |
| Privasi | Kebijakan | Inovasi Media, informasi teknis | Judul dan uraian dipisahkan dalam dua kolom yang bertumpuk di layar kecil. |
| 404 | Navigasi pemulihan | Inovasi Media, ajakan tindakan | Angka 404, penjelasan dan dua arah navigasi rata kiri. |

### Palet dan komponen terkunci

Audit sebelum dan sesudah menggunakan token dari `src/styles/editorial.css` dan gaya dasar proyek. Judul `#151b24`, teks `#303947`, teks sekunder `#535f70`, latar `#f4f7fa`, permukaan putih, garis `#d7dee7`, aksi `#164fe5` dan hover `#1239ac`. Alias `--green` dan `--blue-ink` tetap merujuk ke `--blue`. Garis beranda `#ced9e8`, bidang konsultasi `#eaf2ff` dan tombol WhatsApp mengambang `#087858` menggunakan warna lama.

Hero, navbar dan footer tetap menggunakan implementasi sebelumnya. Semua cuplikan hero yang dibandingkan identik. Pada sebagian cuplikan footer ada pergeseran piksel karena tinggi isi di atasnya berubah. Teks navbar 404 desktop juga memperlihatkan variasi rasterisasi. Tidak ada perubahan komponen atau aturan visual ketiganya dalam iterasi ini.

### Referensi pendukung

Shadcnblocks dan 21st.dev mendokumentasikan pola dasar. Implementasi menggunakan HTML dari Astro, CSS dan JavaScript native. Akses otomatis ulang ke [Product Gallery 23](https://www.shadcnblocks.com/block/product-gallery23) mendapat respons 429 dari Vercel. Halaman tercantum dalam indeks pencarian, tetapi pratinjau langsung belum dapat diverifikasi ulang.

| Halaman | Komponen | Block ID | Direct URL | Alasan Pemilihan | Rencana Adaptasi |
| --- | --- | --- | --- | --- | --- |
| Global | Navigasi | navbar2 | [navbar2](https://www.shadcnblocks.com/block/navbar2) | Referensi awal untuk posisi logo dan menu | Versi final kembali ke navbar asli dari `solusi-cctv/assets/js/main.js` dengan logo perisai, enam menu, penanda toska dan tombol hijau |
| Beranda | Hero | hero198 hero548 | [hero198](https://www.shadcnblocks.com/block/hero198) · [hero548](https://www.shadcnblocks.com/block/hero548) | Foto memperlihatkan konteks pemasangan | Teks kiri dan dua aksi dari hero198, media layar penuh dari hero548 dengan video di desktop serta kontrol foto bernomor di mobile |
| Beranda | Solusi lokasi | feature95 | [feature95](https://www.shadcnblocks.com/block/feature95) | Enam lokasi dapat dibandingkan di tempat | Pemilih horizontal mengganti foto, fokus pantauan dan tautan ke perencana |
| Beranda | Perencana | survey2 | [survey2](https://www.shadcnblocks.com/block/survey2) | Memulai survei langsung dari lokasi | Pilihan lokasi mengisi tahap pertama dan membuka pertanyaan jumlah kamera |
| Beranda | Proses layanan | timeline1 | [timeline1](https://www.shadcnblocks.com/block/timeline1) | Urutan kerja lebih mudah diikuti | Lima tahap dengan foto yang mengikuti pilihan |
| Beranda | Keunggulan dan Tentang Kami | feature25 | [feature25](https://www.shadcnblocks.com/block/feature25) | Menjelaskan pekerjaan lapangan | Foto dan daftar manfaat bersebelahan, nilai kerja dibagi dua kolom |
| Beranda | Kategori dan contoh perangkat | product-list1 | [product-list1](https://www.shadcnblocks.com/block/product-list1) | Jenis perangkat menjadi pendukung konsultasi | Empat kategori dengan nama dan fungsi, tanpa harga |
| Beranda | FAQ | faq1 | [faq1](https://www.shadcnblocks.com/block/faq1) | Jawaban panjang dapat dilipat | Judul dan tautan panduan di kiri, daftar pertanyaan di kanan dengan jawaban pertama terbuka |
| Perencana, Layanan, Tentang Kami, Kontak, Artikel dan Privasi | Hero ringkas | hero34 | [hero34](https://www.shadcnblocks.com/block/hero34) | Panel terang dengan foto setinggi kolom memberi ruang untuk tugas utama | Judul dua warna dan jejak navigasi di kiri, foto sampai tepi kanan. Tautan kontekstual mengarah ke katalog, penjadwalan survei atau daftar layanan. Pada ponsel foto disembunyikan agar konten cepat dijangkau. |
| Layanan | Rincian layanan | feature25 | [feature25](https://www.shadcnblocks.com/block/feature25) | Memisahkan lingkup tiap pekerjaan | Grid foto, dua rincian lipat per layanan dan tautan konsultasi |
| Perencana | Empat langkah | survey2 | [survey2](https://www.shadcnblocks.com/block/survey2) | Satu keputusan di setiap langkah | Progres, pilihan visual, tombol kembali dan ringkasan hidup untuk WhatsApp |
| Perencana | Panduan teknis | feature25 | [feature25](https://www.shadcnblocks.com/block/feature25) | Menjelaskan fungsi perangkat | Empat foto dengan keterangan penggunaan di bawahnya |
| Perencana | Katalog dan filter | product-list1 product-list24 | [product-list1](https://www.shadcnblocks.com/block/product-list1) · [product-list24](https://www.shadcnblocks.com/block/product-list24) | Pencarian bersifat opsional | Grid kartu spesifikasi dari product-list1 dan pemilih kategori serta jumlah hasil dari product-list24 |
| Detail perangkat | Galeri | product-gallery23 | [product-gallery23](https://www.shadcnblocks.com/block/product-gallery23) | Memudahkan perbandingan lokasi | Foto area pantau dengan dua miniatur dan keterangan model |
| Detail perangkat | Data teknis | product-specs1 | [product-specs1](https://www.shadcnblocks.com/block/product-specs1) | Mengurangi panjang tabel | Kelompok yang bisa dilipat dan kontrol bersama |
| Detail perangkat | Perangkat terkait | product-list1 | [product-list1](https://www.shadcnblocks.com/block/product-list1) | Menelusuri pilihan serupa | Kartu ringkas dengan tautan detail |
| Kontak | Form konsultasi | contact2 | [contact2](https://www.shadcnblocks.com/block/contact2) | Saluran kontak tetap dekat dengan isian | Dua kolom, validasi dan pesan WhatsApp |
| Panduan | Pencarian dan artikel | blog80 | [blog80](https://www.shadcnblocks.com/block/blog80) | Judul panjang mendapat cukup ruang | Sorotan artikel pertama dan grid dua kolom dengan filter di atas |
| Panduan dan privasi | Isi bacaan | blogpost1 | [blogpost1](https://www.shadcnblocks.com/block/blogpost1) | Memperpendek baris teks | Kolom baca terbatas, gambar utama pada artikel |
| Halaman dalam | Ajakan konsultasi dan navigasi 404 | cta10 | [cta10](https://www.shadcnblocks.com/block/cta10) | Memberi pilihan tindakan lanjutan | CTA terang dengan foto kamera, tombol utama biru dan tautan sekunder. Halaman 404 mempertahankan bidang terang |
| Global | Footer | footer7 | [footer7](https://www.shadcnblocks.com/block/footer7) | Memisahkan navigasi dan kontak | Footer biru muda dengan kontak beraksen biru, dua kolom navigasi di ponsel dan kebijakan privasi di baris hak cipta |

### Beranda dan interaksi

| Section | Komponen | Sumber | Direct URL | Adaptasi | Interaksi |
| --- | --- | --- | --- | --- | --- |
| Solusi lokasi | Feature 95 | Shadcnblocks | [feature95](https://www.shadcnblocks.com/block/feature95) | Pemilih enam lokasi dan foto sesuai area | Garis aktif, tombol arah, Home, End dan pergantian foto dengan transisi opasitas selama 450 ms |
| Alur layanan | Timeline 1 | Shadcnblocks | [timeline1](https://www.shadcnblocks.com/block/timeline1) | Daftar bernomor dengan pemisah | Membuka rincian mengganti foto selama 450 ms |
| Standar kerja | Feature 25 | Shadcnblocks | [feature25](https://www.shadcnblocks.com/block/feature25) | Foto pemantauan dan empat poin kerja | Foto terbuka bertahap dan membesar 3,5% saat ditunjuk |
| Alur, standar kerja dan perangkat | Text Reveal | 21st.dev | [Text Reveal](https://21st.dev/@dillionverma/components/text-reveal) | Urutan baca mengikuti masuknya konten ke layar | Intersection Observer memicu gerak 12 px selama 550 ms dengan jeda 70 ms per item |
| FAQ | Accordion | 21st.dev | [Accordion Multiple](https://21st.dev/@micka_design/components/accordion/multiple) | Beberapa jawaban dapat dibuka bersama dengan details dan summary | Tanda tambah berputar dan tinggi jawaban bertransisi pada browser yang mendukung |
| Konsultasi penutup | CTA 18 | Shadcnblocks | [cta18](https://www.shadcnblocks.com/block/cta18) | Bidang biru muda selebar layar, judul editorial, dua tautan dan satu foto pemeriksaan denah | Judul muncul saat bagian memasuki layar |
| Konsultasi dan perangkat | Arrow CTA | 21st.dev | [Arrow CTA](https://21st.dev/@socolled/components/arrow-cta) | Panah di ujung tindakan | Panah bergeser saat fokus keyboard atau hover |

Pemilihan CTA membandingkan [CTA 11](https://www.shadcnblocks.com/block/cta11) dan CTA 18 serta [Motion Button](https://21st.dev/@Shatlyk1011/components/motion-button) dan [Animated Arrow Button](https://21st.dev/@nextjsshop/components/animated-arrow-button). Foto tunggal memberi ruang untuk judul dan dua pilihan tindakan. Seluruh transisi mengikuti preferensi pengurangan gerak.

### Eksplorasi warna terdahulu

Tiga interpretasi dari [tema Shadcnblocks](https://www.shadcnblocks.com/themes), dengan nilai warna khusus untuk situs ini.

- **Vercel** memakai putih, grafit dan hitam (#171717). Hierarki jelas tetapi aksi kurang menonjol pada foto monokrom.
- **Supabase** memakai putih, hijau pucat dan zamrud (#087858). Cocok untuk kontak, tetapi bersaing dengan warna WhatsApp.
- **Linear** memakai putih #FFFFFF, abu sejuk #F4F7FA, tinta #151B24 dan biru #164FE5. Dipilih agar langkah perencanaan dan tautan terlihat jelas di atas foto netral.
### Implementasi akhir

Gunakan `/` untuk membandingkan hero dan `/#lokasi` untuk membuka pemilih lokasi. Pada `/produk/?solusi=gudang#perencana-sistem` lokasi sudah dipilih. Katalog ada di `/produk/#katalog`. Galeri dua foto tersedia di `/produk/wireless-smart-3mp/`.

Navbar memakai IBM Plex Sans dan IBM Plex Sans Condensed lokal. Bagian lain memakai Manrope Variable lokal. Judul utama memakai bobot 750, isi 400, navigasi dan aksi 600–700. Tata letak memakai pemisah tipis dan sudut 5–8 px. Tombol konsultasi di navbar disembunyikan pada lebar hingga 360 px, dengan tombol mengambang tambahan saat hero terlihat penuh.

[Daftar foto dan lisensi](ASSET_SOURCES.md) mencakup hero layar penuh, foto pemasangan pada alur layanan dan foto lokasi yang konsisten dengan perencana. Galeri perangkat menampilkan contoh area pantau. Model unit dikonfirmasi saat konsultasi.

### Verifikasi

- Build Astro menghasilkan 22 halaman. Chrome memeriksa 132 kombinasi halaman dan lebar layar pada 360, 390, 430, 768, 1024 dan 1440 px tanpa luapan horizontal.
- Interaksi yang diuji mencakup enam lokasi, tombol arah, Home, End, Tab, lima tahap dan foto, FAQ, tautan perencana, validasi dan reset perencana, filter katalog dan artikel, galeri, rincian layanan dan spesifikasi serta formulir. Tujuan dan isi tautan WhatsApp diperiksa secara lokal tanpa mengirim pesan.
- Emulasi sentuh dilakukan pada tiga lebar ponsel. Enam lokasi tetap terbaca tanpa JavaScript. Pengurangan gerak menonaktifkan transisi pemilih. Gerak normal mencakup pergantian foto 450 ms, kemunculan bagian 550 ms, perpindahan 8 hingga 12 px, jeda 70 ms, zoom 1,035 kali, garis aktif 320 ms, akordeon 350 ms pada browser pendukung dan panah 300 ms.
- Pengujian menggunakan Chrome lokal dan emulasi ukuran layar. Perangkat fisik dan browser lain belum diuji.

### Berkas iterasi ini

- Beranda menggunakan `src/pages/index.astro`, `src/styles/home.css` dan `src/scripts/home.ts`.
- Halaman lain dan komponen bersama menggunakan `src/layouts/BaseLayout.astro`, `src/styles/sections.css`, `src/pages/layanan.astro`, `src/pages/produk/index.astro`, `src/pages/404.astro`, `src/components/ProductCard.astro`, `src/components/CtaBand.astro` dan `src/data/config.ts`.
- Dokumentasi berada di `DESIGN_REFERENCES.md` dan `docs/redesign/`.
