// Keterangan dan ukuran intrinsik berkas terbesar. Sumber ada di ASSET_SOURCES.md.
export const photos: Record<string, { width: number; height: number; alt: string }> = {
  '/assets/images/articles/titik.webp': { width: 1600, height: 1600, alt: 'Tiga kamera menghadap ke arah berbeda di sudut gedung' },
  '/assets/images/products/dinding.webp': { width: 1600, height: 1200, alt: 'Kamera terpasang pada dudukan di sudut dinding' },
  '/assets/images/hero/gedung.webp': { width: 1600, height: 2400, alt: 'Kamera di depan gedung berlapis kaca' },
  '/assets/images/hero/kamera-kota.webp': { width: 1600, height: 1061, alt: 'Kamera pengawas dengan latar gedung tinggi' },
  '/assets/images/locations/industri.webp': { width: 1600, height: 1067, alt: 'Mesin dan jalur produksi di dalam pabrik' },
  '/assets/images/locations/perkantoran.webp': { width: 1600, height: 1280, alt: 'Ruang rapat dengan dinding kaca' },
  '/assets/images/locations/retail.webp': { width: 1600, height: 2400, alt: 'Rak dan meja pajangan di toko' },
  '/assets/images/locations/gedung.webp': { width: 1600, height: 1071, alt: 'Fasad kaca gedung bertingkat' },
  '/assets/images/products/jaringan.webp': { width: 1600, height: 900, alt: 'Ruang perangkat dengan rak server berjajar' },
  '/assets/images/services/rak.webp': { width: 1600, height: 2400, alt: 'Deretan rak perangkat di ruang server' },
  '/assets/images/services/koneksi.webp': { width: 1600, height: 1071, alt: 'Kabel serat optik pada panel jaringan' },
  '/assets/images/services/denah.webp': { width: 1600, height: 1067, alt: 'Pemeriksaan gambar teknis di meja kerja' },
  '/assets/images/hero/konsultasi.webp': { width: 1600, height: 1067, alt: 'Area duduk untuk konsultasi' },
  '/assets/images/hero/fasad.webp': { width: 2200, height: 1467, alt: 'Kamera pengawas pada fasad beton terang' },
  '/assets/images/services/monitor.webp': { width: 1600, height: 1067, alt: 'Tampilan beberapa titik CCTV pada monitor dinding' },
  '/assets/images/services/instalasi.webp': { width: 1600, height: 2133, alt: 'Tangan menyetel kamera di dinding' },
  '/assets/images/locations/gudang.webp': { width: 1600, height: 991, alt: 'Lorong penyimpanan barang di gudang' },
  '/assets/images/locations/rumah.webp': { width: 1600, height: 2400, alt: 'Halaman depan dan akses masuk rumah' },
  '/assets/images/articles/hunian.webp': { width: 1600, height: 2400, alt: 'Jalur menuju pintu masuk rumah dua lantai' },
  '/assets/images/services/ruang-kerja.webp': { width: 1600, height: 1012, alt: 'Area kerja dengan beberapa monitor komputer' },
  '/assets/images/articles/sudut.webp': { width: 1600, height: 1067, alt: 'Kamera pada dinding bata dekat sudut bangunan' },
  '/assets/images/products/kamera-putar.webp': { width: 1600, height: 916, alt: 'Kamera kubah dan kamera tetap pada tiang' },
  '/assets/images/products/perimeter.webp': { width: 1600, height: 1065, alt: 'Kamera pengawas di tiang luar ruangan' },
};

export function photoSet(src: string) {
  const base = src.slice(0, -5);
  return `${base}-640.webp 640w, ${base}-960.webp 960w, ${src} ${photos[src].width}w`;
}
