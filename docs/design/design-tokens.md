# Design Tokens — Solusi CCTV (Verkada Base System)

## 1. Palet Warna (Diekstrak dari Referensi Verkada)

| Token CSS | Nilai Hex | Peran Penggunaan | Kontras Minimum |
| --- | --- | --- | --- |
| `--vk-white` | `#FFFFFF` | Header, footer, kanvas utama, kartu katalog | Basis terang |
| `--vk-mist` | `#EAEFF3` | Permukaan section bergantian (perangkat, panduan, form) | Basis abu sejuk |
| `--vk-card-soft` | `#F8F9FB` | Permukaan kartu di atas `--vk-mist`, panggung ilustrasi | Permukaan halus |
| `--vk-ink` | `#09131B` | Judul utama, tombol pill primer di latar terang, brand | > 17:1 di `#FFF` |
| `--vk-ink-hover` | `#1C2E3C` | Hover tombol pill primer | > 13:1 di `#FFF` |
| `--vk-text` | `#33424E` | Teks isi utama | > 9.5:1 di `#FFF` |
| `--vk-muted` | `#556470` | Teks pendukung, label sekunder, caption | > 5.8:1 di `#FFF` |
| `--vk-border` | `#D5DDE4` | Hairline pemisah section, border kartu & input | 1.5–3:1 dekoratif |
| `--vk-control` | `#8797A4` | Border input form dan tombol outline | >= 3:1 di `#FFF` |
| `--vk-teal-dark` | `#14374B` | Band gelap proses kerja, hero subpage, CTA penutup | > 11:1 utk teks putih |
| `--vk-teal-card` | `#115174` | Kartu elevated di dalam band `#14374B` | > 8.1:1 utk teks putih |
| `--vk-slate-dark` | `#2C3E4C` | Band pilar standar kerja | > 10.5:1 utk teks putih |
| `--vk-hero-bg` | `#02131F` | Latar kanvas hero beranda full-bleed | > 18:1 utk teks putih |
| `--vk-accent` | `#0076A3` | Tautan aksi & state aktif di latar putih | 5.1:1 di `#FFF` |
| `--vk-accent-ink` | `#00658C` | Tautan aksi di atas `--vk-mist` (`#EAEFF3`) | 5.5:1 di `#EAEFF3` |
| `--vk-accent-dark` | `#5BC4E6` | Kicker, judul pilar, tautan di latar gelap (`#14374B`/`#2C3E4C`) | > 6.8:1 di `#2C3E4C` |
| `--vk-wa` | `#0B7A53` | Tombol WhatsApp mengambang agar tetap dikenali cepat | 5.3:1 utk ikon putih |

## 2. Tipografi
- **Keluarga font:** `Manrope Variable` (dimuat lokal melalui `@fontsource-variable/manrope`).
- **Heading (`h1`–`h4`):** bobot `650`–`700`, `letter-spacing: -0.035em` hingga `-0.02em`, `line-height: 1.08`–`1.2`, `text-wrap: balance`.
- **Body & UI:** bobot `400`–`500`, `font-size: 1rem`, `line-height: 1.62`.
- **Skala ukuran utama:**
  - Hero H1: `clamp(2.25rem, 4.4vw, 3.85rem)`
  - Subpage H1: `clamp(2rem, 3.8vw, 3.25rem)`
  - Section H2: `clamp(1.75rem, 3.1vw, 2.75rem)`
  - Card H3: `clamp(1.15rem, 1.5vw, 1.4rem)`
  - Body / Lead: `1rem` / `1.08rem`
  - Label / Kicker: `0.8125rem` (`font-weight: 700`)

## 3. Bentuk, Radius & Elevasi
- **Pill penuh (`--radius-pill: 9999px`):** Seluruh tombol CTA (`.btn`), pill tab, badge filter, dan tombol kontrol bundar.
- **Kartu & media (`--radius: 12px`, `--radius-lg: 16px`):** Kartu perangkat, kartu lokasi, bingkai foto/video, kartu form, dan panel `#115174`.
- **Elevasi:** Minimalis dan datar berbasis kontras permukaan (`#FFFFFF` vs `#EAEFF3` vs `#14374B`), dengan bayangan lembut hanya pada header saat scroll (`0 4px 20px rgba(9,19,27,0.06)`) dan tombol kontrol melayang.

## 4. Tata Letak & Spasi
- **Lebar kontainer maksimum:** `1320px`.
- **Padding horizontal adaptif:** `clamp(20px, 4.5vw, 56px)`.
- **Ritme jarak vertikal section:** `clamp(3.75rem, 6.5vw, 6.25rem)`.
