export type SolutionKey = 'rumah' | 'perkantoran' | 'retail' | 'gudang' | 'gedung' | 'industri';

export const SOLUTIONS: Record<SolutionKey, string> = {
  rumah: 'Rumah & Ruko',
  perkantoran: 'Perkantoran',
  retail: 'Retail & Toko',
  gudang: 'Gudang & Logistik',
  gedung: 'Gedung Komersial',
  industri: 'Industri & Pabrik',
};

// x and y locate each area in the uncropped 3:2 illustration, in percent.
interface Area {
  name: string;
  detail: string;
  x: number;
  y: number;
}

export const PLANNER_FOCUS: Record<SolutionKey, Area[]> = {
  rumah: [
    { name: 'Pagar & garasi', detail: 'Pastikan kendaraan terlihat jelas saat masuk dan keluar, termasuk di malam hari.', x: 18, y: 76 },
    { name: 'Teras', detail: 'Arahkan kamera ke wajah tamu di depan pintu, di bawah naungan teras.', x: 47, y: 64 },
    { name: 'Pintu samping', detail: 'Periksa jalur masuk di samping rumah yang tidak terlihat dari teras.', x: 81, y: 53 },
  ],
  perkantoran: [
    { name: 'Lobi', detail: 'Pastikan wajah tamu tetap terlihat saat cahaya terang masuk dari pintu kaca.', x: 23, y: 65 },
    { name: 'Koridor', detail: 'Periksa sudut pandang di persimpangan lorong dan akses ke ruang kerja.', x: 46, y: 43 },
    { name: 'Ruang server', detail: 'Pantau siapa saja yang masuk dan keluar dari ruang dengan akses terbatas.', x: 79, y: 31 },
  ],
  retail: [
    { name: 'Meja kasir', detail: 'Pastikan area transaksi terlihat jelas tanpa merekam PIN pelanggan.', x: 27, y: 59 },
    { name: 'Pintu masuk', detail: 'Periksa pencahayaan agar wajah pengunjung terlihat saat keluar masuk toko.', x: 54, y: 78 },
    { name: 'Lorong toko', detail: 'Atur sudut kamera agar rak barang tidak menghalangi pandangan ke lorong.', x: 66, y: 45 },
  ],
  gudang: [
    { name: 'Bongkar muat', detail: 'Pantau perpindahan barang antara kendaraan dan pintu gudang.', x: 24, y: 60 },
    { name: 'Lorong rak', detail: 'Pastikan kamera menjangkau ujung lorong tanpa terhalang tumpukan barang.', x: 51, y: 39 },
    { name: 'Gerbang', detail: 'Periksa apakah kendaraan yang melintas tetap terlihat jelas saat malam.', x: 75, y: 72 },
  ],
  gedung: [
    { name: 'Lobi', detail: 'Pantau arus pengunjung di pintu utama hingga ke area resepsionis.', x: 43, y: 65 },
    { name: 'Area parkir', detail: 'Periksa jalur kendaraan dan sisi parkir yang terhalang mobil besar.', x: 20, y: 73 },
    { name: 'Akses servis', detail: 'Pantau pintu yang digunakan petugas dan pemasok untuk keluar masuk.', x: 78, y: 63 },
  ],
  industri: [
    { name: 'Gerbang', detail: 'Pastikan truk terlihat jelas saat masuk dan keluar pabrik.', x: 24, y: 77 },
    { name: 'Area produksi', detail: 'Periksa apakah mesin menghalangi pandangan ke jalur kerja.', x: 54, y: 43 },
    { name: 'Pagar luar', detail: 'Uji jangkauan kamera di sepanjang batas pabrik saat malam hari.', x: 84, y: 63 },
  ],
};

// Plan for the upper end of each range.
const recorderOptions = new Map<string, { nvr: string; dvr?: string }>([
  ['2–4 titik kamera', { nvr: 'NVR 4 kanal', dvr: 'DVR 4–8 kanal' }],
  ['5–8 titik kamera', { nvr: 'NVR 8 kanal', dvr: 'DVR 8 kanal' }],
  ['9–16 titik kamera', { nvr: 'NVR 16 kanal' }],
  ['Lebih dari 16 titik kamera', { nvr: 'NVR di atas 16 kanal' }],
]);

export function getRecommendedSystem({
  location,
  points,
  need,
}: {
  location: string;
  points: string;
  need: string;
}): { system: string; detail: string; recorder: string } {
  const upgrade = need.startsWith('Upgrade');
  const smallSite = location === 'rumah' || location === 'retail';
  if (need.startsWith('Maintenance')) {
    return {
      system: 'Pemeriksaan dan perbaikan CCTV',
      detail: 'Teknisi akan memeriksa kamera, jalur kabel, daya, dan rekaman untuk menemukan sumber gangguan.',
      recorder: 'Cek perekam lama',
    };
  }

  const plan = recorderOptions.get(points);
  if (!plan) {
    return {
      system: upgrade ? 'Survei sistem CCTV lama' : 'Survei titik kamera',
      detail: upgrade
        ? 'Kami cek cakupan kamera, kabel, dan perekam lama untuk menentukan titik tambahan dan perangkat yang masih bisa dipakai.'
        : 'Kami petakan area yang ingin Anda pantau sebelum menentukan jumlah kamera dan kapasitas perekam.',
      recorder: 'Ditentukan saat survei',
    };
  }

  const dvr = smallSite && plan.dvr;
  const system = dvr ? 'Kamera analog HD dan DVR' : 'Kamera IP PoE dan NVR';
  const detail = dvr
    ? 'Setiap kamera mengirim video lewat kabel koaksial. DVR menyimpan semua rekaman di satu tempat.'
    : 'Satu kabel LAN menyalurkan daya dan video untuk setiap kamera. NVR menyimpan rekaman dari semua titik.';
  return {
    system: upgrade ? 'Upgrade CCTV bertahap' : system,
    detail: upgrade
      ? 'Kami cek kabel dan kapasitas perekam lama untuk memastikan kamera tambahan kompatibel dengan sistem Anda.'
      : detail,
    recorder: dvr || plan.nvr,
  };
}
