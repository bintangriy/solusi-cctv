# Sumber foto, ilustrasi, dan video Solusi CCTV

## Hasil audit

- Situs memakai 23 foto dari Unsplash dan satu video Pexels. Setiap foto memiliki tiga ukuran WebP yang disajikan langsung dari domain situs. Seluruh versi di bawah mewarisi kredit dan lisensi foto asal.
- Materi stok menggambarkan situasi penggunaan. Tidak ada klaim bahwa orang, bangunan atau pekerjaan tersebut milik Solusi CCTV. Logo dan favicon SVG lokal tetap dipakai sebagai identitas situs dan tidak masuk hitungan fotografi.
- Berkas lama di luar logo dipindahkan ke `.asset-archive/` lokal yang dikecualikan dari Git dan distribusi situs. Arsip berisi 70 JPEG, 69 WebP, delapan MP4 dan catatan kredit lama. Sebagian foto yang relevan diperoleh kembali dari halaman sumber setelah verifikasi ulang.
- Foto hero berukuran sekitar 10, 32 dan 126 KiB. Browser memilih ukuran melalui `srcset` dan `sizes`. Foto pertama mendapat prioritas tinggi. Foto di bawah layar dan slide tersembunyi dimuat sesuai kebutuhan.

## Simulasi kamera di Panduan Memilih

[Model kamera PTZ dan kamera tetap](src/scripts/ptz-model.ts) dibuat di proyek dengan Three.js; pratinjau statis `ptz.webp` dan `fixed.webp` merupakan render model yang sama untuk peramban tanpa WebGL 2.

Seluruh empat latar lokasi simulasi menggunakan foto panorama 360° realistis dari [Poly Haven](https://polyhaven.com/license) dengan lisensi [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Versi JPG tonemapped diperkecil ke 4096×2048 dan dikonversi ke WebP 2:1 untuk disajikan langsung dari domain situs. Waktu pada layar mengikuti jam perangkat pengunjung dan simulasi tidak terhubung ke kamera langsung.

| Lokasi | Berkas | Foto sumber | Kreator |
|---|---|---|---|
| Gudang | [gudang.webp](public/assets/images/pov/gudang.webp) | [Gear Store](https://polyhaven.com/a/gear_store) | Dimitrios Savva dan Jarod Guest |
| Toko | [toko.webp](public/assets/images/pov/toko.webp) | [Decor Shop](https://polyhaven.com/a/decor_shop) | Sergej Majboroda |
| Kantor | [kantor.webp](public/assets/images/pov/kantor.webp) | [St. Fagans Interior](https://polyhaven.com/a/st_fagans_interior) | Morgan Evans |
| Pabrik | [pabrik.webp](public/assets/images/pov/pabrik.webp) | [Industrial Workshop Foundry](https://polyhaven.com/a/industrial_workshop_foundry) | Dimitrios Savva dan Jarod Guest |

## Video beranda

| File | Section | Kreator/Produsen | Original Source URL | Lisensi | Jenis Aset |
|---|---|---|---|---|---|
| [dukungan-teknis.mp4](public/assets/videos/dukungan-teknis.mp4) & [poster](public/assets/images/services/dukungan-teknis-poster.webp) | Dukungan teknis | Mixkit Stock Video | [Security camera crew working in control center · 23268](https://mixkit.co/free-stock-video/security-camera-crew-working-in-control-center-23268/) | [Mixkit Video Free License](https://mixkit.co/license/#videoFree) | Real Footage · 1280×720 · 17,08 detik |
| [konsultasi-awal.mp4](public/assets/videos/konsultasi-awal.mp4) & [poster](public/assets/images/services/konsultasi-video-poster.webp) | Alur pemasangan — Tahap 01 Konsultasi awal | Dibuat lokal (visual + animasi pemetaan titik kamera) | Aset internal proyek | Hak pakai proyek | Motion Video H.264 · 960×720 · 30 fps · 10 detik loop |
| [cctv-gedung.mp4](public/assets/videos/cctv-gedung.mp4) | Arsip video sebelumnya | H.Espinosa Films | [Modern Cityscape with Security Cameras at Sunset · 40538289](https://www.pexels.com/video/modern-cityscape-with-security-cameras-at-sunset-40538289/) | [Pexels License](https://www.pexels.com/license/) | Real Footage · 1920×1080 · 50 fps · 9,08 detik |

Dua kamera sudah terpasang di tiang dekat gedung. Klip tidak memperlihatkan teknisi bekerja. Halaman kreator mencantumkan lisensi Free dan tanggal unggah 26 Oktober 2026. Pemeriksaan mencakup pratinjau, sampel tiap detik, metadata MP4 dan timecode. Model kamera perekam tidak tersedia dan riwayat produksi tidak dapat dipastikan sepenuhnya. Tidak terlihat wajah, merek yang terbaca atau watermark. [Pexels mengizinkan penggunaan komersial di situs web](https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project) dengan tetap memperhatikan hak pihak ketiga.

Video MP4 H.264 lokal tanpa audio memakai fast start. Pengunjung bisa memutar, menjeda, dan mengulang video dari bagian dukungan teknis di beranda. Pemutar menggunakan `preload="none"` dan berhenti ketika keluar dari layar.

Versi Open Graph di `public/assets/images/og/` menggunakan potongan 1200 × 630 WebP dengan jalur relatif, kredit dan lisensi yang sama dengan foto asal di tabel.

## Daftar foto

Semua jalur relatif terhadap `public/assets/images/`. Tautan pada nama berkas membuka versi terbesar. Kolom berkas juga memuat kedua varian responsif. Tanggal pada tautan sumber adalah tanggal publikasi, bukan tanggal pemotretan.

| File | Section | Kreator/Produsen | Original Source URL | Lisensi | Jenis Aset |
|---|---|---|---|---|---|
| [articles/hunian.webp](public/assets/images/articles/hunian.webp) · [640](public/assets/images/articles/hunian-640.webp) · [960](public/assets/images/articles/hunian-960.webp) | Artikel rumah | Mike Von | [Unsplash · 2021-12-09](https://unsplash.com/photos/a-large-white-house-sitting-on-top-of-a-lush-green-field-On15WKcXd_w) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×2400 · FUJIFILM, X100V |
| [articles/sudut.webp](public/assets/images/articles/sudut.webp) · [640](public/assets/images/articles/sudut-640.webp) · [960](public/assets/images/articles/sudut-960.webp) | Artikel posisi kamera | Yassine Khalfalli | [Unsplash · 2021-04-19](https://unsplash.com/photos/brown-brick-wall-during-daytime-hcWdwCLvF74) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1067 · Canon, EOS R6 |
| [articles/titik.webp](public/assets/images/articles/titik.webp) · [640](public/assets/images/articles/titik-640.webp) · [960](public/assets/images/articles/titik-960.webp) | Peningkatan sistem dan artikel jumlah kamera | Ennio Dybeli | [Unsplash · 2018-01-08](https://unsplash.com/photos/three-white-cctv-camera-on-building-wall-KDdNjUQwzSw) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1600 · FUJIFILM, X-T2 |
| [hero/fasad.webp](public/assets/images/hero/fasad.webp) · [640](public/assets/images/hero/fasad-640.webp) · [960](public/assets/images/hero/fasad-960.webp) | Pratinjau tautan bawaan | Patrick Robert Doyle | [Unsplash · 2020-03-28](https://unsplash.com/photos/black-and-white-wall-mounted-device-v7sFEJxnNsQ) | [Unsplash License](https://unsplash.com/license) | Real Photography · 2200×1467 · FUJIFILM, X-T3 |
| [hero/gedung.webp](public/assets/images/hero/gedung.webp) · [640](public/assets/images/hero/gedung-640.webp) · [960](public/assets/images/hero/gedung-960.webp) | Tentang kami dan ajakan konsultasi | Florian Olivo | [Unsplash · 2019-10-02](https://unsplash.com/photos/gray-ip-camera-on-black-wall-p9f6sjMglRE) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×2400 · NIKON CORPORATION, NIKON D5600 |
| [hero/kamera-kota.webp](public/assets/images/hero/kamera-kota.webp) · [640](public/assets/images/hero/kamera-kota-640.webp) · [960](public/assets/images/hero/kamera-kota-960.webp) | Hero beranda dan layanan | Preillumination SeTh | [Unsplash · 2019-05-26](https://unsplash.com/photos/black-cctv-camera-YdwyWzpYMl8) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1061 · RICOH IMAGING COMPANY, LTD., GR II |
| [hero/konsultasi.webp](public/assets/images/hero/konsultasi.webp) · [640](public/assets/images/hero/konsultasi-640.webp) · [960](public/assets/images/hero/konsultasi-960.webp) | Kontak | Gian Paolo Aliatis | [Unsplash · 2020-07-27](https://unsplash.com/photos/brown-wooden-table-with-chairs--AfflhhVVuA) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1067 · Canon, EOS 1300D |
| [locations/gedung.webp](public/assets/images/locations/gedung.webp) · [640](public/assets/images/locations/gedung-640.webp) · [960](public/assets/images/locations/gedung-960.webp) | Gedung komersial | Chris Barbalis | [Unsplash · 2019-03-08](https://unsplash.com/photos/white-glass-building-o3-83p3MeRc) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1071 · NIKON CORPORATION, NIKON D3300 |
| [locations/gudang.webp](public/assets/images/locations/gudang.webp) · [640](public/assets/images/locations/gudang-640.webp) · [960](public/assets/images/locations/gudang-960.webp) | Logistik | CPG.IO eCommerce Execution | [Unsplash · 2021-08-02](https://unsplash.com/photos/white-and-red-cardboard-boxes-on-shelf-CBTmEZqUaM0) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×991 · Canon, EOS REBEL T2i |
| [locations/industri.webp](public/assets/images/locations/industri.webp) · [640](public/assets/images/locations/industri-640.webp) · [960](public/assets/images/locations/industri-960.webp) | Industri | Carol Jeng | [Unsplash · 2019-03-15](https://unsplash.com/photos/gray-industrial-machine-inside-room-cjB3UoqcYmQ) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1067 · Canon, EOS M50 |
| [locations/perkantoran.webp](public/assets/images/locations/perkantoran.webp) · [640](public/assets/images/locations/perkantoran-640.webp) · [960](public/assets/images/locations/perkantoran-960.webp) | Perkantoran | Slidebean | [Unsplash · 2019-10-25](https://unsplash.com/photos/empty-meeting-room-6MtJ-y1hzTs) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1280 · kamera tidak tercantum |
| [locations/retail.webp](public/assets/images/locations/retail.webp) · [640](public/assets/images/locations/retail-640.webp) · [960](public/assets/images/locations/retail-960.webp) | Toko | charlesdeluvio | [Unsplash · 2019-04-17](https://unsplash.com/photos/clothes-inside-store--79h5kXs6Mw) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×2400 · Canon, EOS 6D |
| [locations/rumah.webp](public/assets/images/locations/rumah.webp) · [640](public/assets/images/locations/rumah-640.webp) · [960](public/assets/images/locations/rumah-960.webp) | Rumah dan ruko | Mike Von | [Unsplash · 2021-12-09](https://unsplash.com/photos/a-white-house-with-a-white-door-and-two-hedges-in-front-of-it-9uaJf5lDcl0) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×2400 · FUJIFILM, X100V |
| [products/dinding.webp](public/assets/images/products/dinding.webp) · [640](public/assets/images/products/dinding-640.webp) · [960](public/assets/images/products/dinding-960.webp) | Panduan posisi kamera | Luiza Giannelli | [Unsplash · 2020-01-04](https://unsplash.com/photos/white-surveillance-camera-RaJewwcGxOc) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1200 · Panasonic, DMC-FZ100 |
| [products/jaringan.webp](public/assets/images/products/jaringan.webp) · [640](public/assets/images/products/jaringan-640.webp) · [960](public/assets/images/products/jaringan-960.webp) | Panduan jaringan, privasi dan artikel perekam | Taylor Vick | [Unsplash · 2019-07-30](https://unsplash.com/photos/server-room-with-network-cabinets-aWslrFhs1w4) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×900 · Google, Pixel 2 |
| [products/kamera-putar.webp](public/assets/images/products/kamera-putar.webp) · [640](public/assets/images/products/kamera-putar-640.webp) · [960](public/assets/images/products/kamera-putar-960.webp) | Beranda, panduan PTZ dan infrastruktur | Miguel A Amutio | [Unsplash · 2021-12-11](https://unsplash.com/photos/a-security-camera-attached-to-a-pole-DSuFVGUHjrg) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×916 · FUJIFILM, X-E2 |
| [products/perimeter.webp](public/assets/images/products/perimeter.webp) · [640](public/assets/images/products/perimeter-640.webp) · [960](public/assets/images/products/perimeter-960.webp) | Panduan luar ruang dan artikel | krzhck | [Unsplash · 2021-05-24](https://unsplash.com/photos/white-and-black-security-camera-475FBIp4qZU) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1065 · FUJIFILM, X-T4 |
| [services/denah.webp](public/assets/images/services/denah.webp) · [640](public/assets/images/services/denah-640.webp) · [960](public/assets/images/services/denah-960.webp) | Hero kedua, survei, perencana dan kontak | ThisisEngineering | [Unsplash · 2020-02-07](https://unsplash.com/photos/engineer-measuring-technical-drawings-on-desk-WDCE0T4khsE) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1067 · Canon, EOS 5D Mark III |
| [services/instalasi.webp](public/assets/images/services/instalasi.webp) · [640](public/assets/images/services/instalasi-640.webp) · [960](public/assets/images/services/instalasi-960.webp) | Proses dan instalasi | Samsung Memory | [Unsplash · 2024-07-18](https://unsplash.com/photos/pEgDmoDZkng) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×2133 · FUJIFILM, GFX100S |
| [services/koneksi.webp](public/assets/images/services/koneksi.webp) · [640](public/assets/images/services/koneksi-640.webp) · [960](public/assets/images/services/koneksi-960.webp) | Konfigurasi dan artikel analog/IP | Kirill Sh | [Unsplash · 2020-07-16](https://unsplash.com/photos/fiber-optic-cables-in-network-switch-eVWWr6nmDf8) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1071 · NIKON CORPORATION, NIKON D40X |
| [services/monitor.webp](public/assets/images/services/monitor.webp) · [640](public/assets/images/services/monitor-640.webp) · [960](public/assets/images/services/monitor-960.webp) | Hero ketiga, pemantauan dan integrasi | Cova Software | [Unsplash · 2026-11-17](https://unsplash.com/photos/D4jB19C9Eg8) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1067 · Canon, EOS R5 C |
| [services/rak.webp](public/assets/images/services/rak.webp) · [640](public/assets/images/services/rak-640.webp) · [960](public/assets/images/services/rak-960.webp) | Perawatan dan infrastruktur | Upal Patel | [Unsplash · 2019-05-29](https://unsplash.com/photos/grey-white-and-red-server-cabinet-3kdroYxiOn4) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×2400 · Canon, EOS 5D Mark III |
| [services/ruang-kerja.webp](public/assets/images/services/ruang-kerja.webp) · [640](public/assets/images/services/ruang-kerja-640.webp) · [960](public/assets/images/services/ruang-kerja-960.webp) | Tentang kami | Compagnons | [Unsplash · 2021-08-25](https://unsplash.com/photos/man-in-black-jacket-sitting-beside-black-flat-screen-computer-monitor-rWE7bTqgMJE) | [Unsplash License](https://unsplash.com/license) | Real Photography · 1600×1012 · Canon, EOS REBEL SL1 |

Keenam foto lokasi dipakai pada pemilih lokasi di beranda.

## Verifikasi dan batas penggunaan

Halaman asli diperiksa untuk mencocokkan nama kreator, tanggal publikasi, ID foto di CDN, keterangan lisensi gratis dan metadata kamera yang tersedia. Semua tautan foto diperiksa ulang saat implementasi. Dimensi di tabel mengacu pada hasil ekspor lokal. Berkas bersumber dari foto hingga lebar 2200 piksel, dikonversi tanpa pembesaran. Pemotongan tampilan menggunakan CSS.

Informasi kamera tersedia untuk 22 foto. Foto ruang rapat Slidebean terbit pada 2019 dan dipilih berdasarkan riwayat publikasi, identitas pengunggah serta pemeriksaan visual. Foto instalasi dan pemantauan berasal dari akun Samsung Memory dan Cova Software dengan informasi kamera yang tercantum di tabel. Pemeriksaan ini memberi bukti asal fotografi tetapi tidak membuktikan seluruh riwayat penyuntingan seperti pemeriksaan berkas RAW.

[Unsplash License](https://unsplash.com/license) mengizinkan penggunaan komersial dan pengubahan ukuran tanpa kewajiban atribusi. Kredit tetap disertakan. Izin foto tidak otomatis mencakup hak atas merek, wajah atau properti, maupun dukungan terhadap layanan oleh pihak yang tampil.

## Keputusan per bagian

| Bagian | Perubahan |
|---|---|
| Hero | Foto kamera dengan latar gedung ditampilkan terbalik secara horizontal melalui CSS. Dua foto berikutnya memperlihatkan denah dan pemantauan pada layar. |
| Lokasi | Enam konteks konsisten sejak beranda hingga pemilihan kebutuhan. |
| Proses dan layanan | Foto pemasangan menggantikan pemutar video. Foto pendukung menampilkan denah, panel jaringan, rak perangkat, kamera dan layar pemantauan. Panel hanya menggambarkan konektivitas dan monitor menggambarkan hasil pemantauan. |
| Perencana CCTV | Enam [ilustrasi isometrik](public/assets/images/planner/) dibuat dengan ImageGen bawaan. Penanda menunjukkan contoh area pantau. Lihat [prompt dan berkas ilustrasi](docs/design/planner-images.md). |
| Pendukung | Foto relevan untuk lima artikel, layanan, tentang kami, kontak, privasi dan pratinjau tautan. |

Lihat [sumber logo dan catatan penggunaan](docs/brandmarks.md).

## Video di luar tampilan situs

Berkas `public/assets/videos/cctv-hero.mp4` berbeda dari berkas bernama sama dalam arsip. Isinya menampilkan kamera dengan latar gelap. Asal versi publik belum dikonfirmasi. Berkas ini tetap disalin Astro dari `public/` ketika build, tetapi halaman tidak memanggilnya.

Catatan lama menghubungkan `cctv-hero.mp4` dengan [Mixkit 22997](https://mixkit.co/free-stock-video/surveillance-team-checking-the-cameras-22997/) dan `cctv-surveillance.mp4` dengan [Mixkit 48922](https://mixkit.co/free-stock-video/security-camera-rotates-and-follow-the-object-48922/). Halaman tersebut menandai klip sebagai Restricted. Alternatif [instalasi 22972](https://mixkit.co/free-stock-video/installing-a-security-camera-in-data-center-22972/), [ruang kontrol 23268](https://mixkit.co/free-stock-video/security-camera-crew-working-in-control-center-23268/) dan [monitor 23016](https://mixkit.co/free-stock-video/surveillance-team-looking-at-monitors-23016/) juga bertanda Restricted.

Klip lain dalam arsip beserta poster dan cuplikan lama tidak digunakan karena izin komersial per berkas belum terkonfirmasi. Semua media aktif disajikan secara lokal.
