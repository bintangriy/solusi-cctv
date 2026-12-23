export type SolutionKey = 'rumah' | 'perkantoran' | 'retail' | 'gudang' | 'gedung' | 'industri';

export const SOLUTIONS: Record<SolutionKey, string> = {
  rumah: 'Rumah & Ruko',
  perkantoran: 'Perkantoran',
  retail: 'Retail & Toko',
  gudang: 'Gudang & Logistik',
  gedung: 'Gedung Komersial',
  industri: 'Industri & Pabrik',
};

export const PLANNER_FOCUS: Record<SolutionKey, Array<[string, string]>> = {
  rumah: [
    ['Pagar & garasi', 'Kamera outdoor IP67 dengan night vision.'],
    ['Teras & interior', 'Kamera dome ringkas atau wireless.'],
    ['Perekaman', 'DVR 4–8 channel dengan live view di HP.'],
  ],
  perkantoran: [
    ['Lobi & akses', 'IP camera True WDR agar tidak silau.'],
    ['Koridor & ruang kerja', 'Kamera dome rapi di plafon.'],
    ['Server & arsip', 'NVR PoE multi-channel.'],
  ],
  retail: [
    ['Meja kasir', 'Kamera Full HD dengan sudut terarah.'],
    ['Etalase & pintu', 'Lensa lebar untuk rak dan akses masuk.'],
    ['Pantauan cabang', 'Satu aplikasi HP untuk beberapa lokasi.'],
  ],
  gudang: [
    ['Area bongkar muat', 'Bullet outdoor dengan IR jarak jauh.'],
    ['Lorong rak', 'IP camera PoE satu kabel LAN.'],
    ['Arsip panjang', 'NVR 2-bay harddisk untuk perekaman 24/7.'],
  ],
  gedung: [
    ['Lobi & lift', 'IP camera PoE terintegrasi jaringan.'],
    ['Area parkir', 'Outdoor IP67 dan PTZ untuk area luas.'],
    ['Ruang kontrol', 'NVR 16+ channel dengan output 4K.'],
  ],
  industri: [
    ['Gerbang & perimeter', 'PTZ zoom optik dengan IR jarak jauh.'],
    ['Area produksi', 'Casing logam IP67 tahan debu.'],
    ['Pemeliharaan', 'Maintenance berkala agar tidak ada downtime panjang.'],
  ],
};

export function getRecommendedSystem({
  location,
  points,
  need,
}: {
  location: string;
  points: string;
  need: string;
}): { system: string; detail: string } {
  if (need.includes('Maintenance')) {
    return {
      system: 'Layanan Audit, Perbaikan & Maintenance Berkala',
      detail: 'Pengecekan kondisi kamera, jalur kabel, konektor, power supply, serta kesehatan harddisk perekam.',
    };
  }
  if (points.includes('16') || location === 'gedung' || location === 'industri') {
    return {
      system: 'Sistem IP Camera PoE + NVR Multi-Channel (2-Bay HDD)',
      detail:
        'Penarikan kabel jaringan terpusat, kamera outdoor IP67 atau PTZ untuk area luas, dan retensi rekaman panjang.',
    };
  }
  if (location === 'perkantoran' || location === 'gudang' || points.includes('5–8')) {
    return {
      system: 'Sistem IP Camera PoE / Analog HD 8 Channel + Akses HP',
      detail:
        'Kombinasi kamera dome indoor dan bullet outdoor dengan kapasitas penyimpanan disesuaikan durasi arsip.',
    };
  }
  return {
    system: 'Paket Kamera Indoor/Outdoor 4 Channel + Integrasi Smartphone',
    detail:
      'Kombinasi kamera teras/pagar tahan cuaca dan kamera dalam ruangan yang langsung terhubung ke aplikasi HP.',
  };
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  model: string;
  category: string;
  type: string;
  resolution: string;
  connectivity: string[];
  tags: string[];
  uses: SolutionKey[];
  locations: string[];
  placementNote: string;
  shortDesc: string;
  fullDesc: string;
  specs: Record<string, string>;
  features: string[];
  recommendations: string[];
}


export const PRODUCTS_DATA: Product[] = [
  {
    id: 'dome-indoor-2mp',
    name: 'Dome Indoor 2MP Full HD',
    brand: 'Hikvision',
    model: '',
    category: 'Indoor Camera',
    type: 'Dome',
    resolution: '2 MP',
    connectivity: ['Analog HD (koaksial)'],
    tags: ['Night vision (IR)'],
    uses: ['rumah', 'perkantoran', 'retail'],
    locations: ['perkantoran', 'retail'],
    placementNote: 'Ideal untuk plafon lobi, kasir, ruang kerja, dan interior rumah.',
    shortDesc: 'Kamera dome ringkas untuk ruang kantor, kasir, lobi, dan interior rumah dengan inframerah hingga 20 meter.',
    fullDesc:
      'Kamera CCTV indoor tipe dome beresolusi 2MP Full HD yang dirancang untuk pemasangan di plafon interior. Desainnya menyatu rapi dengan ruangan dan tetap memberi gambar tajam siang maupun malam.',
    specs: {
      Resolusi: '2 Megapixel (1920 x 1080)',
      Lensa: '2.8 mm / 3.6 mm Fixed Lens',
      'Jarak Inframerah': 'Hingga 20 meter (Smart IR)',
      'Material Casing': 'Polikarbonat & Metal Ringkas',
      Konektivitas: 'Koaksial HD (TVI/AHD/CVI/CVBS)',
    },
    features: [
      'Sudut pandang lebar untuk memantau satu ruangan secara menyeluruh',
      'Smart IR mencegah objek terlalu terang saat malam hari',
      'Desain dome minimalis dan rapi di plafon interior',
    ],
    recommendations: [
      'Ruang tamu dan koridor rumah tinggal',
      'Area kasir dan etalase toko',
      'Ruang kerja kantor dan lobi resepsionis',
    ],
  },
  {
    id: 'bullet-outdoor-5mp',
    name: 'Bullet Outdoor 5MP Weatherproof',
    brand: 'Dahua',
    model: '',
    category: 'Outdoor Camera',
    type: 'Bullet',
    resolution: '5 MP',
    connectivity: [],
    tags: ['Night vision (IR)', 'Tahan cuaca'],
    uses: ['rumah', 'perkantoran', 'gudang', 'industri'],
    locations: ['rumah', 'gudang'],
    placementNote: 'Dirancang untuk pagar depan, area parkir, dan gerbang gudang.',
    shortDesc: 'Kamera luar ruangan tahan hujan dan debu (IP67) untuk pagar, area parkir, dan gerbang gudang.',
    fullDesc:
      'Kamera bullet outdoor beresolusi 5MP dengan casing IP67 untuk menghadapi hujan deras, panas matahari, dan debu. Cocok untuk pengawasan perimeter bangunan.',
    specs: {
      Resolusi: '5 Megapixel (2560 x 1944)',
      'Ketahanan Cuaca': 'IP67 Weatherproof',
      'Jarak Inframerah': 'Hingga 40 meter',
      Lensa: '3.6 mm Fixed Lens',
      'Material Casing': 'Metal & Aluminium Alloy',
    },
    features: [
      'Casing IP67 tahan air hujan dan debu luar ruangan',
      'Resolusi 5MP untuk detail plat nomor dan wajah lebih tajam',
      'Jangkauan inframerah malam hingga 40 meter',
    ],
    recommendations: [
      'Pagar depan dan halaman rumah',
      'Area parkir kantor dan ruko',
      'Gerbang masuk gudang dan pabrik',
    ],
  },
  {
    id: 'ip-cam-poe-4mp',
    name: 'IP Camera PoE 4MP Pro',
    brand: 'Hikvision',
    model: '',
    category: 'IP Camera',
    type: '',
    resolution: '4 MP',
    connectivity: ['IP / LAN'],
    tags: ['PoE', 'WDR', 'Tahan cuaca'],
    uses: ['perkantoran', 'gudang', 'gedung', 'industri'],
    locations: ['gedung', 'perkantoran'],
    placementNote: 'Cocok untuk gedung perkantoran, pintu masuk kontras cahaya, dan gudang.',
    shortDesc: 'Kamera jaringan PoE dengan kompresi H.265+, WDR 120dB, dan instalasi satu kabel LAN.',
    fullDesc:
      'IP Camera 4MP dengan Power over Ethernet (PoE), sehingga instalasi cukup memakai satu kabel UTP untuk daya dan data. WDR membantu mengatasi kontras cahaya tinggi.',
    specs: {
      Resolusi: '4 Megapixel (2688 x 1520)',
      Kompresi: 'H.265+ / H.265 / H.264',
      Daya: 'PoE (802.3af) atau 12V DC',
      'Wide Dynamic Range': '120dB True WDR',
      'Ketahanan Cuaca': 'IP67',
    },
    features: [
      'Instalasi lebih rapi dengan PoE satu kabel LAN',
      'True WDR 120dB menjaga detail di pintu masuk yang silau',
      'Kompresi H.265+ menghemat ruang harddisk NVR',
    ],
    recommendations: [
      'Gedung perkantoran dan instansi',
      'Gudang logistik skala menengah hingga besar',
      'Kawasan komersial dan industri',
    ],
  },
  {
    id: 'analog-hd-2mp',
    name: 'Analog HD Turret 2MP',
    brand: 'HiLook',
    model: '',
    category: 'Analog Camera',
    type: 'Turret',
    resolution: '2 MP',
    connectivity: ['Analog HD (koaksial)'],
    tags: ['Night vision (IR)'],
    uses: ['rumah', 'retail'],
    locations: ['retail', 'rumah'],
    placementNote: 'Efisien untuk upgrade kamera toko/rumah pada jalur kabel koaksial eksisting.',
    shortDesc: 'Kamera analog HD 4-in-1 yang kompatibel dengan berbagai DVR untuk upgrade sistem lama.',
    fullDesc:
      'Kamera Analog HD tipe turret yang mendukung empat sinyal video (TVI/AHD/CVI/CVBS), memudahkan pembaruan kamera pada instalasi kabel koaksial yang sudah ada.',
    specs: {
      Resolusi: '2 Megapixel (1080p)',
      'Output Video': 'Switchable TVI/AHD/CVI/CVBS',
      'Jarak Inframerah': 'Hingga 20 meter',
      Lensa: '2.8 mm',
      Daya: '12V DC',
    },
    features: [
      'Kompatibel 4-in-1 dengan mayoritas DVR analog HD',
      'Pembaruan kamera lama tanpa tarik kabel koaksial ulang',
      'Desain turret fleksibel untuk dinding maupun plafon',
    ],
    recommendations: [
      'Upgrade kamera toko dan rumah yang sudah memiliki kabel koaksial',
      'Ruko dan minimarket dengan anggaran efisien',
    ],
  },
  {
    id: 'wireless-smart-3mp',
    name: 'Wireless Smart Pan-Tilt 3MP',
    brand: 'Ezviz',
    model: '',
    category: 'Wireless Camera',
    type: 'Pan-Tilt',
    resolution: '3 MP',
    connectivity: ['Wi-Fi', 'IP / LAN'],
    tags: ['Audio dua arah'],
    uses: ['rumah', 'perkantoran'],
    locations: ['rumah', 'retail'],
    placementNote: 'Praktis untuk ruang keluarga, apartemen, dan ruang kantor kecil tanpa kabel panjang.',
    shortDesc: 'Kamera Wi-Fi dengan rotasi horizontal-vertikal, audio dua arah, dan pemantauan dari aplikasi HP.',
    fullDesc:
      'Kamera CCTV nirkabel yang dipasang tanpa penarikan kabel video panjang. Mendukung gerak pan-tilt, deteksi gerakan, dan komunikasi dua arah melalui smartphone.',
    specs: {
      Resolusi: '3 Megapixel (2304 x 1296)',
      Konektivitas: 'Wi-Fi 2.4 GHz & Port RJ45',
      Rotasi: 'Pan 340°, Tilt 55°',
      Audio: 'Built-in Mic & Speaker (Two-Way)',
      Penyimpanan: 'Slot MicroSD & Cloud Opsional',
    },
    features: [
      'Pemasangan cepat tanpa instalasi kabel koaksial panjang',
      'Kontrol arah kamera 340° langsung dari aplikasi smartphone',
      'Audio dua arah untuk komunikasi jarak jauh',
    ],
    recommendations: ['Apartemen, kamar anak, dan rumah tinggal', 'Kios atau ruang kantor kecil'],
  },
  {
    id: 'ptz-speed-dome-4mp',
    name: 'PTZ Speed Dome 25x Optical Zoom',
    brand: 'Dahua',
    model: '',
    category: 'PTZ Camera',
    type: 'PTZ',
    resolution: '4 MP',
    connectivity: [],
    tags: ['Night vision (IR)', 'Tahan cuaca', 'Optical zoom'],
    uses: ['gudang', 'gedung', 'industri'],
    locations: ['industri', 'gudang'],
    placementNote: 'Optimal untuk area parkir luas, halaman pabrik, dan pengawasan perimeter.',
    shortDesc: 'Kamera Pan-Tilt-Zoom dengan 25x optical zoom dan inframerah hingga 100 meter untuk area luas.',
    fullDesc:
      'Kamera PTZ Speed Dome yang berputar 360 derajat tanpa henti dengan pembesaran optik hingga 25 kali, dirancang untuk pengawasan area terbuka yang luas.',
    specs: {
      Resolusi: '4 Megapixel',
      'Optical Zoom': '25x Optical Zoom',
      'Jarak Inframerah': 'Hingga 100 meter',
      Rotasi: 'Pan 360° Endless, Tilt -15° ~ 90°',
      'Ketahanan Cuaca': 'IP66 Weatherproof',
    },
    features: [
      'Pembesaran optik 25x untuk memantau objek jarak jauh',
      'Mendukung preset patrol otomatis sesuai jadwal',
      'Jangkauan inframerah malam hingga 100 meter (IP66)',
    ],
    recommendations: ['Kawasan industri, pabrik, dan pelabuhan', 'Area parkir luas dan halaman gedung instansi'],
  },
  {
    id: 'dvr-8ch-hybrid',
    name: 'DVR 8 Channel Hybrid Penta-brid',
    brand: 'HiLook',
    model: '',
    category: 'DVR',
    type: '',
    resolution: '',
    connectivity: ['Analog HD (koaksial)', 'IP / LAN'],
    tags: [],
    uses: ['rumah', 'perkantoran', 'retail'],
    locations: ['retail', 'perkantoran'],
    placementNote: 'Pusat perekam untuk instalasi rumah, ruko, atau toko 4 hingga 8 titik kamera.',
    shortDesc: 'Perekam 8 channel untuk kamera analog HD dengan 1 slot harddisk hingga 10TB dan akses mobile.',
    fullDesc:
      'Digital Video Recorder 8 channel yang kompatibel multi-format (HDTVI/AHD/HDCVI/CVBS + IP). Kompresi H.265 Pro+ menghemat ruang penyimpanan jangka panjang.',
    specs: {
      'Jumlah Channel': '8 Channel Video Input',
      Kompresi: 'H.265 Pro+ / H.265 / H.264',
      'Output Layar': 'HDMI & VGA Full HD',
      'Slot Penyimpanan': '1 SATA HDD (hingga 10TB)',
      Konektivitas: 'RJ45 + Aplikasi Smartphone',
    },
    features: [
      'Mendukung multi-format kamera analog HD & IP sekaligus',
      'Kompresi H.265 Pro+ mendukung harddisk hingga 10TB',
      'Siap diintegrasikan untuk pantauan langsung via smartphone',
    ],
    recommendations: ['Sistem CCTV rumah dan ruko 4 sampai 8 titik kamera', 'Kantor cabang dan toko retail'],
  },
  {
    id: 'nvr-16ch-poe',
    name: 'NVR 16 Channel 16-Port PoE 4K',
    brand: 'Hikvision',
    model: '',
    category: 'NVR',
    type: '',
    resolution: '',
    connectivity: ['IP / LAN'],
    tags: ['PoE'],
    uses: ['perkantoran', 'gedung', 'gudang', 'industri'],
    locations: ['gedung', 'industri'],
    placementNote: 'Pusat perekam skala bisnis untuk perkantoran, gedung bertingkat, dan gudang.',
    shortDesc: 'Network Video Recorder 16 channel dengan 16 port PoE, output 4K, dan 2 slot harddisk.',
    fullDesc:
      'NVR kelas bisnis dengan 16 port PoE bawaan untuk menghubungkan hingga 16 IP Camera. Dua bay harddisk memberi retensi rekaman yang lebih panjang.',
    specs: {
      'Jumlah Channel': '16 Channel IP Camera',
      'Port PoE': '16 Port RJ45 PoE Terintegrasi',
      'Output Layar': 'HDMI hingga 4K & VGA',
      'Slot Penyimpanan': '2 SATA HDD',
      Bandwidth: 'Incoming 160 Mbps',
    },
    features: [
      '16 port PoE bawaan tanpa perlu switch PoE terpisah',
      'Mendukung pemantauan dan output monitor hingga 4K',
      '2 slot harddisk untuk kapasitas arsip rekaman lebih lama',
    ],
    recommendations: [
      'Perkantoran bertingkat dan gedung komersial',
      'Gudang distribusi, sekolah, dan fasilitas industri',
    ],
  },
  {
    id: 'aksesori-paket-instalasi',
    name: 'Paket Aksesori Instalasi & Power Supply',
    brand: 'Imou',
    model: '',
    category: 'Accessories',
    type: '',
    resolution: '',
    connectivity: [],
    tags: [],
    uses: ['rumah', 'perkantoran', 'retail', 'gudang', 'gedung', 'industri'],
    locations: ['gudang', 'perkantoran'],
    placementNote: 'Komponen pendukung wajib agar jalur kabel dan daya kamera stabil jangka panjang.',
    shortDesc: 'Komponen instalasi: power supply box 12V, kabel RG59/Cat6, konektor BNC, dan box pelindung.',
    fullDesc:
      'Keandalan sistem CCTV bergantung pada kelengkapan dan standar aksesori instalasi: kabel, power supply box terpusat dengan proteksi sekering, dan konektor presisi.',
    specs: {
      'Power Supply': 'Panel Box 12V DC 10A / 20A',
      Kabel: 'Koaksial RG59+Power / UTP Cat6',
      Konektor: 'BNC Drat, DC Jack, RJ45',
      Pelindung: 'Junction Box Outdoor & Pipa Conduit',
    },
    features: [
      'Power supply terpusat menjaga kestabilan arus tiap kamera',
      'Box pelindung & conduit melindungi sambungan dari air',
      'Konektor presisi mencegah gangguan sinyal atau video bergaris',
    ],
    recommendations: [
      'Kelengkapan untuk setiap proyek instalasi baru',
      'Penggantian kabel atau adaptor pada maintenance sistem',
    ],
  },
];

export function getRelatedProducts(target: Product, limit = 4): Product[] {
  const score = (p: Product) =>
    (p.category === target.category ? 20 : 0) +
    (!p.resolution === !target.resolution ? 10 : 0) +
    p.connectivity.filter((c) => target.connectivity.includes(c)).length * 2 +
    p.uses.filter((u) => target.uses.includes(u)).length / 10;

  return PRODUCTS_DATA.filter((p) => p.id !== target.id)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

