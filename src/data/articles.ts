export interface Article {
  slug: string;
  title: string;
  seoTitle?: string;
  category: string;
  date: string;
  isDraft: boolean;
  image: string;
  summary: string;
  content: string[];
}

export const ARTICLE_CATEGORIES = [
  'Edukasi CCTV',
  'Tips Keamanan',
  'Panduan Instalasi',
  'Teknologi CCTV',
  'Perawatan CCTV',
] as const;

export const ARTICLES_DATA: Article[] = [
  {
    slug: 'cara-memilih-cctv-untuk-rumah',
    title: 'Cara Memilih CCTV untuk Rumah yang Tepat Sesuai Kebutuhan',
    category: 'Edukasi CCTV',
    date: '12 November 2026',
    isDraft: true,
    image: '/assets/images/articles/hunian.webp',
    summary:
      'Panduan praktis menentukan jenis kamera, resolusi, fitur malam hari, dan kapasitas penyimpanan untuk pengawasan rumah tinggal.',
    content: [
      'Memilih sistem CCTV untuk rumah tidak harus dimulai dari perangkat paling mahal, melainkan dari pemetaan area yang ingin diawasi. Area teras, pagar depan, garasi, dan ruang keluarga memiliki kebutuhan sudut pandang serta pencahayaan yang berbeda.',
      'Untuk area luar ruangan seperti pagar dan halaman, gunakan kamera outdoor dengan standar ketahanan cuaca minimal IP66 agar tahan terhadap hujan dan debu. Sementara untuk area dalam rumah, kamera dome indoor berdesain ringkas lebih rapi dan tidak mencolok.',
      'Perhatikan pula dukungan penglihatan malam (inframerah atau full-color low light) serta akses pemantauan melalui smartphone. Jika Anda ragu menentukan kombinasi kamera dan kapasitas harddisk yang pas, tim Solusi CCTV siap membantu melalui konsultasi dan survey lokasi.',
    ],
  },
  {
    slug: 'perbedaan-cctv-analog-dan-ip-camera',
    title: 'Perbedaan CCTV Analog dan IP Camera: Mana yang Lebih Cocok?',
    category: 'Teknologi CCTV',
    date: '18 November 2026',
    isDraft: true,
    image: '/assets/images/services/koneksi.webp',
    summary:
      'Memahami perbedaan sistem kabel koaksial (Analog HD) dan jaringan LAN/PoE (IP Camera) dari sisi kualitas gambar, instalasi, dan skalabilitas.',
    content: [
      'CCTV Analog HD modern (seperti HDTVI atau HDCVI) menggunakan kabel koaksial RG59/RG6 yang terhubung ke DVR. Keunggulannya terletak pada efisiensi biaya untuk instalasi skala kecil hingga menengah serta kemudahan upgrade dari sistem analog lama.',
      'Sebaliknya, IP Camera mentransmisikan data video secara digital melalui jaringan kabel LAN (Cat5e/Cat6) menuju NVR. Dengan dukungan PoE (Power over Ethernet), satu kabel dapat menyalurkan daya sekaligus data sehingga penarikan kabel lebih ringkas.',
      'IP Camera umumnya dipilih untuk kantor, gudang, dan area komersial yang membutuhkan resolusi tinggi, analitik video, serta ekspansi jaringan jangka panjang.',
    ],
  },
  {
    slug: 'berapa-jumlah-kamera-cctv-yang-dibutuhkan',
    title: 'Berapa Jumlah Kamera CCTV yang Dibutuhkan untuk Properti Anda?',
    seoTitle: 'Berapa Kamera CCTV yang Dibutuhkan untuk Properti Anda?',
    category: 'Panduan Instalasi',
    date: '22 November 2026',
    isDraft: true,
    image: '/assets/images/articles/titik.webp',
    summary:
      'Cara menghitung kebutuhan jumlah kamera berdasarkan luas bangunan, jumlah akses keluar-masuk, dan area yang sulit terlihat dari titik pengawasan utama.',
    content: [
      'Kesalahan umum saat memasang CCTV adalah menentukan jumlah kamera hanya berdasarkan perkiraan tanpa memetakan jalur akses. Sebagai langkah awal, prioritaskan seluruh pintu masuk utama, area parkir, serta koridor penghubung.',
      'Untuk rumah tinggal standar, 4 kamera sering kali sudah cukup mencakup pagar depan, garasi, ruang utama, dan halaman belakang. Untuk toko atau kantor kecil, 4 hingga 8 kamera membantu memantau kasir, etalase, pintu masuk, dan area kerja.',
      'Sedangkan gudang atau kawasan industri memerlukan perencanaan sudut pandang lensa dan jarak pandang agar tidak ada area krusial yang terlewat.',
    ],
  },
  {
    slug: 'tips-menentukan-titik-pemasangan-cctv',
    title: 'Tips Menentukan Titik Pemasangan CCTV agar Pengawasan Optimal',
    seoTitle: 'Tips Menentukan Titik Pemasangan CCTV | Solusi CCTV',
    category: 'Tips Keamanan',
    date: '27 November 2026',
    isDraft: true,
    image: '/assets/images/articles/sudut.webp',
    summary:
      'Hindari backlight dan blind spot dengan teknik penempatan ketinggian, sudut kemiringan, dan arah cahaya yang tepat saat memasang kamera CCTV.',
    content: [
      'Kamera dengan resolusi tinggi sekalipun tidak akan menghasilkan rekaman yang jelas jika dipasang menghadap langsung ke sumber cahaya terang seperti matahari terbit atau lampu sorot.',
      'Pasang kamera pada ketinggian ideal sekitar 2,7 hingga 3,5 meter agar wajah dan aktivitas tetap terlihat jelas sekaligus aman dari jangkauan tangan. Pastikan tidak ada penghalang seperti kanopi, dedaunan, atau papan nama.',
      'Jika lokasi memiliki kontur bangunan yang kompleks, lakukan survey lokasi terlebih dahulu bersama teknisi untuk memastikan setiap sudut strategis terlindungi.',
    ],
  },
  {
    slug: 'perbedaan-dvr-dan-nvr',
    title: 'Perbedaan DVR dan NVR pada Sistem Perekam CCTV',
    category: 'Perawatan CCTV',
    date: '01 Desember 2026',
    isDraft: true,
    image: '/assets/images/products/jaringan.webp',
    summary:
      'Kenali fungsi DVR dan NVR sebagai pusat perekaman CCTV serta faktor penting dalam memilih kapasitas penyimpanan sesuai jumlah kamera Anda.',
    content: [
      'DVR (Digital Video Recorder) bekerja memproses sinyal video dari kamera analog melalui kabel koaksial, sedangkan NVR (Network Video Recorder) menerima aliran video digital yang sudah diproses oleh IP Camera melalui jaringan.',
      'Keduanya membutuhkan harddisk khusus pengawasan (surveillance grade) yang dirancang untuk beroperasi terus-menerus selama 24 jam. Pemilihan jumlah channel (4, 8, 16, atau 32 channel) sebaiknya mempertimbangkan kemungkinan penambahan kamera di masa depan.',
      'Pemeliharaan rutin seperti pemeriksaan kondisi harddisk, kipas pendingin, dan pembaruan firmware membantu menjaga keandalan perekaman jangka panjang.',
    ],
  },
];

