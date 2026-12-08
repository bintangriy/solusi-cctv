# Website Solusi CCTV (`solusi-cctv.com`)

Website resmi **Solusi CCTV** berbasis HTML5, CSS3, dan JavaScript Vanilla dengan model penjualan konsultatif (tanpa harga tetap, tanpa keranjang belanja, dan terintegrasi langsung dengan WhatsApp).

## 1. Struktur Folder

```text
solusi-cctv/
├── index.html              # Homepage
├── produk.html             # Katalog seluruh produk CCTV (search & filter)
├── detail-produk.html      # Halaman detail produk & spesifikasi teknis
├── layanan.html            # Informasi lengkap layanan perusahaan
├── tentang-kami.html       # Profil, visi, misi, dan nilai perusahaan
├── artikel.html            # Daftar artikel edukasi CCTV
├── detail-artikel.html     # Halaman baca artikel
├── kontak.html             # Informasi kontak & form konsultasi WhatsApp
├── sitemap.xml             # Sitemap SEO
├── robots.txt              # Konfigurasi crawler
├── README.md               # Dokumentasi proyek
└── assets/
    ├── css/
    │   ├── style.css       # Design tokens (CSS Variables), tipografi, layout dasar
    │   ├── components.css  # Komponen tombol, kartu, form, galeri, floating WA
    │   └── responsive.css  # Media queries desktop, tablet, dan smartphone
    ├── js/
    │   ├── config.js       # Konfigurasi terpusat WhatsApp, email, alamat, template WA
    │   ├── main.js         # Header/footer, navigasi, hydrator config, artikel
    │   ├── products.js     # Data katalog, filter/search, dan halaman detail produk
    │   └── contact.js      # Validasi form konsultasi & redirect WhatsApp
    ├── images/
    │   ├── logo/
    │   ├── hero/
    │   ├── products/
    │   ├── services/
    │   ├── solutions/      # Foto per jenis lokasi (sumber: images/CREDITS.md)
    │   └── articles/
    └── icons/
```

## 2. Cara Menjalankan Website

Website ini bersifat statis (tanpa build step atau backend). Anda dapat menjalankannya dengan salah satu cara berikut:

1. **Menggunakan Python HTTP Server (disarankan):**
   ```bash
   python3 -m http.server 8080
   ```
   Lalu buka `http://localhost:8080` di browser.
2. **Menggunakan VS Code Live Server:** klik kanan `index.html` → *Open with Live Server*.

## 3. Konfigurasi Nomor WhatsApp

Buka `assets/js/config.js` dan ubah properti `whatsapp` serta `whatsappDisplay` pada objek `COMPANY_CONFIG`:

```js
const COMPANY_CONFIG = {
  whatsapp: "6281234567890", // Format kode negara 62 tanpa +, spasi, atau 0 di depan
  whatsappDisplay: "+62 812-3456-7890",
  ...
};
```

Seluruh tombol WhatsApp (navbar, produk, detail produk, layanan, footer, form kontak, dan floating button) otomatis membaca konfigurasi ini.

## 4. Konfigurasi Email dan Alamat Perusahaan

Masih di `assets/js/config.js`, perbarui `email`, `address`, `operatingHours`, dan `social`:

```js
email: "info@solusi-cctv.com",
address: "Alamat lengkap kantor perusahaan Anda",
operatingHours: "Senin - Sabtu, 08.30 - 17.30 WIB"
```

## 5. Cara Menambahkan Produk

1. Simpan foto persegi (900 x 900) di `assets/images/products/`.
2. Tambahkan objek ke `PRODUCTS_DATA` di `assets/js/products.js`: `id`, `name`, `brand`, `model`, `category`, `type`, `resolution`, `connectivity`, `tags`, `uses`, `images`, `shortDesc`, `fullDesc`, `specs`, `features`, `recommendations`.
3. `category` harus salah satu dari daftar `CATEGORIES`. `uses` memakai kunci `SOLUTIONS` (rumah, perkantoran, retail, gudang, gedung, industri).
4. `model` boleh dikosongkan; situs menampilkan "dikonfirmasi saat konsultasi". Isi hanya spesifikasi yang benar-benar diketahui, tanpa harga.

Filter, daftar merek, dan produk terkait terbentuk otomatis dari data ini.

Header dan footer semua halaman didefinisikan sekali di `renderLayout()` pada `assets/js/main.js`.

## 6. Cara Menambahkan Artikel

1. Simpan thumbnail artikel di `assets/images/articles/`.
2. Buka `assets/js/main.js` dan tambahkan objek baru ke dalam array `ARTICLES_DATA` (`slug`, `title`, `category`, `date`, `isDraft`, `image`, `summary`, `content`).
3. Setelah artikel siap dipublikasikan resmi, ubah `isDraft: false`.

## 7. Cara Mengganti Gambar

- Ganti file di `assets/images/logo/`, `hero/`, `products/`, `services/`, atau `articles/` dengan file `.jpg`, `.webp`, `.png`, atau `.svg` beresolusi tinggi.
- Jika nama atau ekstensi file berubah, perbarui path `src` di file HTML terkait atau di `assets/js/products.js` / `assets/js/main.js`.

