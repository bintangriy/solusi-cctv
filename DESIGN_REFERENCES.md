# Referensi desain Solusi CCTV

Setiap tautan membuka halaman block Shadcnblocks dengan pratinjau. Implementasi menggunakan HTML dari Astro, CSS dan JavaScript native.

| Halaman | Komponen | Block ID | Direct URL | Alasan Pemilihan | Rencana Adaptasi |
| --- | --- | --- | --- | --- | --- |
| Global | Navigasi | navbar2 | [navbar2](https://www.shadcnblocks.com/block/navbar2) | Referensi awal untuk posisi logo dan menu | Versi final kembali ke navbar asli dari `solusi-cctv/assets/js/main.js` dengan logo perisai, enam menu, penanda toska dan tombol hijau |
| Beranda | Hero | hero198 hero548 | [hero198](https://www.shadcnblocks.com/block/hero198) · [hero548](https://www.shadcnblocks.com/block/hero548) | Foto memperlihatkan konteks pemasangan | Teks kiri dan dua aksi dari hero198, media layar penuh dari hero548 dengan jeda video di desktop serta kontrol foto bernomor di mobile |
| Beranda | Solusi lokasi | feature95 | [feature95](https://www.shadcnblocks.com/block/feature95) | Enam lokasi dapat dibandingkan di tempat | Pemilih bernomor mengganti foto, fokus pantauan dan tautan ke perencana |
| Beranda | Perencana | survey2 | [survey2](https://www.shadcnblocks.com/block/survey2) | Memulai survei langsung dari lokasi | Pilihan lokasi mengisi tahap pertama dan membuka pertanyaan jumlah kamera |
| Beranda | Proses layanan | timeline1 | [timeline1](https://www.shadcnblocks.com/block/timeline1) | Urutan kerja lebih mudah diikuti | Lima baris bernomor dengan satu foto instalasi |
| Beranda | Keunggulan dan Tentang Kami | feature25 | [feature25](https://www.shadcnblocks.com/block/feature25) | Menjelaskan pekerjaan lapangan | Foto dan daftar manfaat bersebelahan, nilai kerja dibagi dua kolom |
| Beranda | Kategori dan contoh perangkat | product-list1 | [product-list1](https://www.shadcnblocks.com/block/product-list1) | Jenis perangkat menjadi pendukung konsultasi | Empat kategori dengan nama dan fungsi, tanpa harga |
| Beranda | FAQ | faq1 | [faq1](https://www.shadcnblocks.com/block/faq1) | Jawaban panjang dapat dilipat | Kolom sempit dengan tujuh pertanyaan dan jawaban pertama terbuka |
| Perencana, Layanan, Tentang Kami, Kontak, Artikel dan Privasi | Hero ringkas | hero34 | [hero34](https://www.shadcnblocks.com/block/hero34) | Panel terang dengan foto setinggi kolom memberi ruang untuk tugas utama | Judul dua warna dan jejak navigasi di kiri, foto sampai tepi kanan. Tautan kontekstual mengarah ke katalog, penjadwalan survei atau daftar layanan. Pada ponsel foto disembunyikan agar konten cepat dijangkau. |
| Layanan | Rincian layanan | feature25 | [feature25](https://www.shadcnblocks.com/block/feature25) | Memisahkan lingkup tiap pekerjaan | Foto berselang dengan daftar kegiatan dan tautan konsultasi |
| Perencana | Empat langkah | survey2 | [survey2](https://www.shadcnblocks.com/block/survey2) | Satu keputusan di setiap langkah | Progres, pilihan visual, tombol kembali dan ringkasan hidup untuk WhatsApp |
| Perencana | Panduan teknis | feature25 | [feature25](https://www.shadcnblocks.com/block/feature25) | Menjelaskan fungsi perangkat | Foto kecil berdampingan dengan keterangan penggunaan |
| Perencana | Katalog dan filter | product-list1 product-list24 | [product-list1](https://www.shadcnblocks.com/block/product-list1) · [product-list24](https://www.shadcnblocks.com/block/product-list24) | Pencarian bersifat opsional | Grid kartu spesifikasi dari product-list1 dan pemilih kategori serta jumlah hasil dari product-list24 |
| Detail perangkat | Galeri | product-gallery23 | [product-gallery23](https://www.shadcnblocks.com/block/product-gallery23) | Memudahkan perbandingan lokasi | Foto area pantau dengan dua miniatur dan keterangan model |
| Detail perangkat | Data teknis | product-specs1 | [product-specs1](https://www.shadcnblocks.com/block/product-specs1) | Mengurangi panjang tabel | Kelompok yang bisa dilipat dan kontrol bersama |
| Detail perangkat | Perangkat terkait | product-list1 | [product-list1](https://www.shadcnblocks.com/block/product-list1) | Menelusuri pilihan serupa | Kartu ringkas dengan tautan detail |
| Kontak | Form konsultasi | contact2 | [contact2](https://www.shadcnblocks.com/block/contact2) | Saluran kontak tetap dekat dengan isian | Dua kolom, validasi dan pesan WhatsApp |
| Panduan | Pencarian dan artikel | blog80 | [blog80](https://www.shadcnblocks.com/block/blog80) | Judul panjang mendapat cukup ruang | Dua kolom foto dan judul dengan filter di atas |
| Panduan dan privasi | Isi bacaan | blogpost1 | [blogpost1](https://www.shadcnblocks.com/block/blogpost1) | Memperpendek baris teks | Kolom baca terbatas, gambar utama pada artikel |
| Global | Ajakan konsultasi dan navigasi 404 | cta10 | [cta10](https://www.shadcnblocks.com/block/cta10) | Memberi pilihan tindakan lanjutan | CTA biru dengan foto kamera, tombol utama putih dan dua aksi bertumpuk di ponsel. Halaman 404 mempertahankan bidang terang |
| Global | Footer | footer7 | [footer7](https://www.shadcnblocks.com/block/footer7) | Memisahkan navigasi dan kontak | Footer biru muda dengan kontak beraksen biru, dua kolom navigasi di ponsel dan kebijakan privasi di baris hak cipta |

## Eksplorasi warna

Tiga interpretasi dari [tema Shadcnblocks](https://www.shadcnblocks.com/themes), dengan nilai warna khusus untuk situs ini.

- **Vercel** memakai putih, grafit dan hitam (#171717). Hierarki jelas tetapi aksi kurang menonjol pada foto monokrom.
- **Supabase** memakai putih, hijau pucat dan zamrud (#087858). Cocok untuk kontak, tetapi bersaing dengan warna WhatsApp.
- **Linear** memakai putih #FFFFFF, abu sejuk #F4F7FA, tinta #151B24 dan biru #164FE5. Dipilih agar langkah perencanaan dan tautan terlihat jelas di atas foto netral.
## Implementasi akhir

Gunakan `/` untuk membandingkan hero dan `/#lokasi` untuk membuka pemilih lokasi. Pada `/produk?solusi=gudang#perencana-sistem` lokasi sudah dipilih. Katalog ada di `/produk#katalog`. Galeri dua foto tersedia di `/produk/wireless-smart-3mp`.

Navbar memakai IBM Plex Sans dan IBM Plex Sans Condensed lokal. Bagian lain memakai Manrope Variable lokal. Judul utama memakai bobot 750, isi 400, navigasi dan aksi 600–700. Tata letak memakai pemisah tipis dan sudut 5–8 px. Tombol konsultasi di navbar disembunyikan pada lebar hingga 360 px, dengan tombol mengambang tambahan saat hero terlihat penuh.

[Daftar foto dan lisensi](ASSET_SOURCES.md) mencakup hero layar penuh, foto pemasangan pada alur layanan dan foto lokasi yang konsisten dengan perencana. Galeri perangkat menampilkan contoh area pantau. Model unit dikonfirmasi saat konsultasi.

[Desktop](docs/screenshots/penuh-1440.jpg) · [Ponsel](docs/screenshots/penuh-390.jpg) · [Perencana](docs/screenshots/produk-1440.jpg) · [Kontak](docs/screenshots/kontak-390.jpg)
