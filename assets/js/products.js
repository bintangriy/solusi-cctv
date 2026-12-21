/**
 * Solusi CCTV: data solusi perangkat, beranda, filter ringkas /produk/, dan detail produk.
 * Model konsultatif: tanpa harga eceran. Isi `model` bila kode tipe resmi sudah tersedia.
 */
(function () {
  "use strict";

  const IMG = "assets/images/products/";
  const CATEGORIES = [
    ["Indoor Camera", "cctv-indoor.jpg"],
    ["Outdoor Camera", "cctv-outdoor.jpg"],
    ["IP Camera", "ip-camera.jpg"],
    ["Analog Camera", "analog-camera.jpg"],
    ["Wireless Camera", "cctv-wireless.jpg"],
    ["PTZ Camera", "cctv-ptz.jpg"],
    ["DVR", "dvr.jpg"],
    ["NVR", "nvr.jpg"],
    ["Accessories", "aksesori.jpg"]
  ];
  const CATEGORY_ALIAS = {
    "CCTV Indoor": "Indoor Camera",
    "CCTV Outdoor": "Outdoor Camera",
    "CCTV Wireless": "Wireless Camera",
    "CCTV PTZ": "PTZ Camera",
    "Aksesori CCTV": "Accessories"
  };

  const SOLUTIONS = {
    rumah: "Rumah & Ruko",
    perkantoran: "Perkantoran",
    retail: "Retail & Toko",
    gudang: "Gudang & Logistik",
    gedung: "Gedung Komersial",
    industri: "Industri & Pabrik"
  };

  const SCENARIO_DETAILS = {
    "": {
      image: "assets/images/hero/why-security.jpg",
      alt: "Ruang pemantauan CCTV multi-layar untuk pengawasan lokasi secara terpusat",
      kicker: "Pendekatan Konsultatif",
      title: "Sistem Dirancang Berdasarkan Kondisi Lokasi Anda",
      summary: "Setiap bangunan memiliki sudut blind spot, pencahayaan, dan kebutuhan durasi rekaman berbeda. Pilih tab lokasi di atas untuk melihat panduan titik pantau spesifik, atau konsultasikan langsung dengan tim kami.",
      points: [
        ["Pemetaan titik pantau", "Menentukan posisi kamera agar akses utama dan area kritis tercakup optimal."],
        ["Kombinasi perangkat tepat", "Menyesuaikan tipe kamera indoor, outdoor, IP/Analog, dan kapasitas harddisk."],
        ["Instalasi & perawatan", "Pemasangan rapi, integrasi pantauan HP, hingga dukungan maintenance berkala."]
      ]
    },
    rumah: {
      image: "assets/images/solutions/rumah.jpg",
      alt: "Area eksterior rumah tinggal dengan pengawasan CCTV",
      kicker: "Skenario: Rumah & Ruko",
      title: "Pengawasan Praktis untuk Hunian & Ruko",
      summary: "Fokus pada keamanan akses keluar-masuk, halaman, dan kemudahan pantauan langsung dari smartphone keluarga.",
      points: [
        ["Area luar (pagar & garasi)", "Kamera outdoor tahan hujan IP67 dengan penglihatan malam inframerah."],
        ["Area dalam (teras & ruang utama)", "Kamera dome ringkas atau wireless pan-tilt dengan audio dua arah."],
        ["Perekaman & akses HP", "DVR 4–8 channel dengan notifikasi dan live view dari aplikasi resmi."]
      ]
    },
    perkantoran: {
      image: "assets/images/solutions/perkantoran.jpg",
      alt: "Area perkantoran modern dengan sistem pengawasan CCTV",
      kicker: "Skenario: Perkantoran",
      title: "Keamanan Terpusat untuk Operasional Kantor",
      summary: "Kombinasi kamera dome indoor yang rapi dan jaringan IP/NVR untuk perekaman stabil 24 jam.",
      points: [
        ["Lobi & pintu akses", "IP Camera dengan True WDR agar wajah tetap jelas meski latar cahaya terang."],
        ["Koridor & ruang kerja", "Kamera dome indoor berdesain rapi yang menyatu dengan plafon kantor."],
        ["Ruang server & arsip", "NVR PoE multi-channel dengan kapasitas penyimpanan jangka panjang."]
      ]
    },
    retail: {
      image: "assets/images/solutions/retail.jpg",
      alt: "Area toko dan retail dengan pengawasan CCTV di kasir dan etalase",
      kicker: "Skenario: Retail & Toko",
      title: "Detail Tajam untuk Kasir & Etalase Toko",
      summary: "Sudut pandang jelas pada titik transaksi kasir dan lorong barang untuk meminimalkan selisih stok.",
      points: [
        ["Meja kasir & transaksi", "Kamera resolusi Full HD sudut terarah untuk memantau aktivitas transaksi."],
        ["Etalase & pintu masuk", "Lensa sudut lebar untuk mengawasi alur pengunjung dan rak produk."],
        ["Pantauan pemilik toko", "Integrasi smartphone agar cabang toko dapat dipantau dari mana saja."]
      ]
    },
    gudang: {
      image: "assets/images/solutions/gudang.jpg",
      alt: "Area gudang logistik dengan lorong rak dan pintu bongkar muat",
      kicker: "Skenario: Gudang & Logistik",
      title: "Cakupan Jauh untuk Lorong Rak & Bongkar Muat",
      summary: "Kamera beresolusi tinggi dengan jangkauan malam hari jauh untuk mengawasi arus keluar-masuk barang.",
      points: [
        ["Loading dock & gerbang", "Kamera bullet outdoor 5MP tahan cuaca dengan inframerah jarak jauh."],
        ["Lorong rak penyimpanan", "IP Camera PoE 4MP dengan penarikan satu kabel LAN yang efisien."],
        ["Penyimpanan terpusat", "NVR 2-bay harddisk surveillance untuk retensi rekaman panjang."]
      ]
    },
    gedung: {
      image: "assets/images/solutions/gedung.jpg",
      alt: "Gedung komersial bertingkat dengan sistem pengawasan terintegrasi",
      kicker: "Skenario: Gedung Komersial",
      title: "Arsitektur IP/NVR untuk Gedung Multi-Lantai",
      summary: "Pengelolaan banyak titik kamera lintas lantai secara terpusat dari ruang kontrol keamanan.",
      points: [
        ["Lobi, lift & tangga darurat", "IP Camera PoE terintegrasi ke jaringan gedung secara rapi."],
        ["Area parkir bertingkat", "Kamera outdoor IP67 dan PTZ untuk cakupan area parkir luas."],
        ["Ruang kontrol keamanan", "NVR 16+ channel output 4K dengan manajemen hak akses operator."]
      ]
    },
    industri: {
      image: "assets/images/solutions/industri.jpg",
      alt: "Kawasan industri dan pabrik dengan pengawasan perimeter luas",
      kicker: "Skenario: Industri & Pabrik",
      title: "Pengawasan Tangguh untuk Area Produksi & Perimeter",
      summary: "Perangkat outdoor tahan cuaca ekstrem dan kamera PTZ optical zoom untuk pemantauan jarak jauh.",
      points: [
        ["Gerbang utama & perimeter", "Kamera PTZ 25x optical zoom dengan inframerah hingga 100 meter."],
        ["Area produksi & bahan baku", "Kamera outdoor/IP tahan debu & cuaca (IP66/IP67) dengan casing metal."],
        ["Dukungan pemeliharaan", "Layanan maintenance berkala agar sistem beroperasi tanpa downtime."]
      ]
    }
  };

  const PRODUCTS_DATA = [
    {
      id: "dome-indoor-2mp",
      name: "Dome Indoor 2MP Full HD",
      brand: "Hikvision",
      model: "",
      category: "Indoor Camera",
      type: "Dome",
      resolution: "2 MP",
      connectivity: ["Analog HD (koaksial)"],
      tags: ["Night vision (IR)"],
      uses: ["rumah", "perkantoran", "retail"],
      images: ["cctv-indoor.jpg"],
      placementNote: "Ideal untuk plafon lobi, kasir, ruang kerja, dan interior rumah.",
      shortDesc: "Kamera dome ringkas untuk ruang kantor, kasir, lobi, dan interior rumah dengan inframerah hingga 20 meter.",
      fullDesc: "Kamera CCTV indoor tipe dome beresolusi 2MP Full HD yang dirancang untuk pemasangan di plafon interior. Desainnya menyatu rapi dengan ruangan dan tetap memberi gambar tajam siang maupun malam.",
      specs: {
        Resolusi: "2 Megapixel (1920 x 1080)",
        Lensa: "2.8 mm / 3.6 mm Fixed Lens",
        "Jarak Inframerah": "Hingga 20 meter (Smart IR)",
        "Material Casing": "Polikarbonat & Metal Ringkas",
        Konektivitas: "Koaksial HD (TVI/AHD/CVI/CVBS)"
      },
      features: [
        "Sudut pandang lebar untuk memantau satu ruangan secara menyeluruh",
        "Smart IR mencegah objek terlalu terang saat malam hari",
        "Desain dome minimalis dan rapi di plafon interior"
      ],
      recommendations: ["Ruang tamu dan koridor rumah tinggal", "Area kasir dan etalase toko", "Ruang kerja kantor dan lobi resepsionis"]
    },
    {
      id: "bullet-outdoor-5mp",
      name: "Bullet Outdoor 5MP Weatherproof",
      brand: "Dahua",
      model: "",
      category: "Outdoor Camera",
      type: "Bullet",
      resolution: "5 MP",
      connectivity: [],
      tags: ["Night vision (IR)", "Tahan cuaca"],
      uses: ["rumah", "perkantoran", "gudang", "industri"],
      images: ["cctv-outdoor.jpg"],
      placementNote: "Dirancang untuk pagar depan, area parkir, dan gerbang gudang.",
      shortDesc: "Kamera luar ruangan tahan hujan dan debu (IP67) untuk pagar, area parkir, dan gerbang gudang.",
      fullDesc: "Kamera bullet outdoor beresolusi 5MP dengan casing IP67 untuk menghadapi hujan deras, panas matahari, dan debu. Cocok untuk pengawasan perimeter bangunan.",
      specs: {
        Resolusi: "5 Megapixel (2560 x 1944)",
        "Ketahanan Cuaca": "IP67 Weatherproof",
        "Jarak Inframerah": "Hingga 40 meter",
        Lensa: "3.6 mm Fixed Lens",
        "Material Casing": "Metal & Aluminium Alloy"
      },
      features: [
        "Casing IP67 tahan air hujan dan debu luar ruangan",
        "Resolusi 5MP untuk detail plat nomor dan wajah lebih tajam",
        "Jangkauan inframerah malam hingga 40 meter"
      ],
      recommendations: ["Pagar depan dan halaman rumah", "Area parkir kantor dan ruko", "Gerbang masuk gudang dan pabrik"]
    },
    {
      id: "ip-cam-poe-4mp",
      name: "IP Camera PoE 4MP Pro",
      brand: "Hikvision",
      model: "",
      category: "IP Camera",
      type: "",
      resolution: "4 MP",
      connectivity: ["IP / LAN"],
      tags: ["PoE", "WDR", "Tahan cuaca"],
      uses: ["perkantoran", "gudang", "gedung", "industri"],
      images: ["ip-camera.jpg"],
      placementNote: "Cocok untuk gedung perkantoran, pintu masuk kontras cahaya, dan gudang.",
      shortDesc: "Kamera jaringan PoE dengan kompresi H.265+, WDR 120dB, dan instalasi satu kabel LAN.",
      fullDesc: "IP Camera 4MP dengan Power over Ethernet (PoE), sehingga instalasi cukup memakai satu kabel UTP untuk daya dan data. WDR membantu mengatasi kontras cahaya tinggi.",
      specs: {
        Resolusi: "4 Megapixel (2688 x 1520)",
        Kompresi: "H.265+ / H.265 / H.264",
        Daya: "PoE (802.3af) atau 12V DC",
        "Wide Dynamic Range": "120dB True WDR",
        "Ketahanan Cuaca": "IP67"
      },
      features: [
        "Instalasi lebih rapi dengan PoE satu kabel LAN",
        "True WDR 120dB menjaga detail di pintu masuk yang silau",
        "Kompresi H.265+ menghemat ruang harddisk NVR"
      ],
      recommendations: ["Gedung perkantoran dan instansi", "Gudang logistik skala menengah hingga besar", "Kawasan komersial dan industri"]
    },
    {
      id: "analog-hd-2mp",
      name: "Analog HD Turret 2MP",
      brand: "HiLook",
      model: "",
      category: "Analog Camera",
      type: "Turret",
      resolution: "2 MP",
      connectivity: ["Analog HD (koaksial)"],
      tags: ["Night vision (IR)"],
      uses: ["rumah", "retail"],
      images: ["analog-camera.jpg"],
      placementNote: "Efisien untuk upgrade kamera toko/rumah pada jalur kabel koaksial eksisting.",
      shortDesc: "Kamera analog HD 4-in-1 yang kompatibel dengan berbagai DVR untuk upgrade sistem lama.",
      fullDesc: "Kamera Analog HD tipe turret yang mendukung empat sinyal video (TVI/AHD/CVI/CVBS), memudahkan pembaruan kamera pada instalasi kabel koaksial yang sudah ada.",
      specs: {
        Resolusi: "2 Megapixel (1080p)",
        "Output Video": "Switchable TVI/AHD/CVI/CVBS",
        "Jarak Inframerah": "Hingga 20 meter",
        Lensa: "2.8 mm",
        Daya: "12V DC"
      },
      features: [
        "Kompatibel 4-in-1 dengan mayoritas DVR analog HD",
        "Pembaruan kamera lama tanpa tarik kabel koaksial ulang",
        "Desain turret fleksibel untuk dinding maupun plafon"
      ],
      recommendations: ["Upgrade kamera toko dan rumah yang sudah memiliki kabel koaksial", "Ruko dan minimarket dengan anggaran efisien"]
    },
    {
      id: "wireless-smart-3mp",
      name: "Wireless Smart Pan-Tilt 3MP",
      brand: "Ezviz",
      model: "",
      category: "Wireless Camera",
      type: "Pan-Tilt",
      resolution: "3 MP",
      connectivity: ["Wi-Fi", "IP / LAN"],
      tags: ["Audio dua arah"],
      uses: ["rumah", "perkantoran"],
      images: ["cctv-wireless.jpg", "cctv-wireless-2.jpg"],
      placementNote: "Praktis untuk ruang keluarga, apartemen, dan ruang kantor kecil tanpa kabel panjang.",
      shortDesc: "Kamera Wi-Fi dengan rotasi horizontal-vertikal, audio dua arah, dan pemantauan dari aplikasi HP.",
      fullDesc: "Kamera CCTV nirkabel yang dipasang tanpa penarikan kabel video panjang. Mendukung gerak pan-tilt, deteksi gerakan, dan komunikasi dua arah melalui smartphone.",
      specs: {
        Resolusi: "3 Megapixel (2304 x 1296)",
        Konektivitas: "Wi-Fi 2.4 GHz & Port RJ45",
        Rotasi: "Pan 340°, Tilt 55°",
        Audio: "Built-in Mic & Speaker (Two-Way)",
        Penyimpanan: "Slot MicroSD & Cloud Opsional"
      },
      features: [
        "Pemasangan cepat tanpa instalasi kabel koaksial panjang",
        "Kontrol arah kamera 340° langsung dari aplikasi smartphone",
        "Audio dua arah untuk komunikasi jarak jauh"
      ],
      recommendations: ["Apartemen, kamar anak, dan rumah tinggal", "Kios atau ruang kantor kecil"]
    },
    {
      id: "ptz-speed-dome-4mp",
      name: "PTZ Speed Dome 25x Optical Zoom",
      brand: "Dahua",
      model: "",
      category: "PTZ Camera",
      type: "PTZ",
      resolution: "4 MP",
      connectivity: [],
      tags: ["Night vision (IR)", "Tahan cuaca", "Optical zoom"],
      uses: ["gudang", "gedung", "industri"],
      images: ["cctv-ptz.jpg"],
      placementNote: "Optimal untuk area parkir luas, halaman pabrik, dan pengawasan perimeter.",
      shortDesc: "Kamera Pan-Tilt-Zoom dengan 25x optical zoom dan inframerah hingga 100 meter untuk area luas.",
      fullDesc: "Kamera PTZ Speed Dome yang berputar 360 derajat tanpa henti dengan pembesaran optik hingga 25 kali, dirancang untuk pengawasan area terbuka yang luas.",
      specs: {
        Resolusi: "4 Megapixel",
        "Optical Zoom": "25x Optical Zoom",
        "Jarak Inframerah": "Hingga 100 meter",
        Rotasi: "Pan 360° Endless, Tilt -15° ~ 90°",
        "Ketahanan Cuaca": "IP66 Weatherproof"
      },
      features: [
        "Pembesaran optik 25x untuk memantau objek jarak jauh",
        "Mendukung preset patrol otomatis sesuai jadwal",
        "Jangkauan inframerah malam hingga 100 meter (IP66)"
      ],
      recommendations: ["Kawasan industri, pabrik, dan pelabuhan", "Area parkir luas dan halaman gedung instansi"]
    },
    {
      id: "dvr-8ch-hybrid",
      name: "DVR 8 Channel Hybrid Penta-brid",
      brand: "HiLook",
      model: "",
      category: "DVR",
      type: "",
      resolution: "",
      connectivity: ["Analog HD (koaksial)", "IP / LAN"],
      tags: [],
      uses: ["rumah", "perkantoran", "retail"],
      images: ["dvr.jpg"],
      placementNote: "Pusat perekam untuk instalasi rumah, ruko, atau toko 4 hingga 8 titik kamera.",
      shortDesc: "Perekam 8 channel untuk kamera analog HD dengan 1 slot harddisk hingga 10TB dan akses mobile.",
      fullDesc: "Digital Video Recorder 8 channel yang kompatibel multi-format (HDTVI/AHD/HDCVI/CVBS + IP). Kompresi H.265 Pro+ menghemat ruang penyimpanan jangka panjang.",
      specs: {
        "Jumlah Channel": "8 Channel Video Input",
        Kompresi: "H.265 Pro+ / H.265 / H.264",
        "Output Layar": "HDMI & VGA Full HD",
        "Slot Penyimpanan": "1 SATA HDD (hingga 10TB)",
        Konektivitas: "RJ45 + Aplikasi Smartphone"
      },
      features: [
        "Mendukung multi-format kamera analog HD & IP sekaligus",
        "Kompresi H.265 Pro+ mendukung harddisk hingga 10TB",
        "Siap diintegrasikan untuk pantauan langsung via smartphone"
      ],
      recommendations: ["Sistem CCTV rumah dan ruko 4 sampai 8 titik kamera", "Kantor cabang dan toko retail"]
    },
    {
      id: "nvr-16ch-poe",
      name: "NVR 16 Channel 16-Port PoE 4K",
      brand: "Hikvision",
      model: "",
      category: "NVR",
      type: "",
      resolution: "",
      connectivity: ["IP / LAN"],
      tags: ["PoE"],
      uses: ["perkantoran", "gedung", "gudang", "industri"],
      images: ["nvr.jpg"],
      placementNote: "Pusat perekam skala bisnis untuk perkantoran, gedung bertingkat, dan gudang.",
      shortDesc: "Network Video Recorder 16 channel dengan 16 port PoE, output 4K, dan 2 slot harddisk.",
      fullDesc: "NVR kelas bisnis dengan 16 port PoE bawaan untuk menghubungkan hingga 16 IP Camera. Dua bay harddisk memberi retensi rekaman yang lebih panjang.",
      specs: {
        "Jumlah Channel": "16 Channel IP Camera",
        "Port PoE": "16 Port RJ45 PoE Terintegrasi",
        "Output Layar": "HDMI hingga 4K & VGA",
        "Slot Penyimpanan": "2 SATA HDD",
        Bandwidth: "Incoming 160 Mbps"
      },
      features: [
        "16 port PoE bawaan tanpa perlu switch PoE terpisah",
        "Mendukung pemantauan dan output monitor hingga 4K",
        "2 slot harddisk untuk kapasitas arsip rekaman lebih lama"
      ],
      recommendations: ["Perkantoran bertingkat dan gedung komersial", "Gudang distribusi, sekolah, dan fasilitas industri"]
    },
    {
      id: "aksesori-paket-instalasi",
      name: "Paket Aksesori Instalasi & Power Supply",
      brand: "Imou",
      model: "",
      category: "Accessories",
      type: "",
      resolution: "",
      connectivity: [],
      tags: [],
      uses: Object.keys(SOLUTIONS),
      images: ["aksesori.jpg"],
      placementNote: "Komponen pendukung wajib agar jalur kabel dan daya kamera stabil jangka panjang.",
      shortDesc: "Komponen instalasi: power supply box 12V, kabel RG59/Cat6, konektor BNC, dan box pelindung.",
      fullDesc: "Keandalan sistem CCTV bergantung pada kelengkapan dan standar aksesori instalasi: kabel, power supply box terpusat dengan proteksi sekering, dan konektor presisi.",
      specs: {
        "Power Supply": "Panel Box 12V DC 10A / 20A",
        Kabel: "Koaksial RG59+Power / UTP Cat6",
        Konektor: "BNC Drat, DC Jack, RJ45",
        Pelindung: "Junction Box Outdoor & Pipa Conduit"
      },
      features: [
        "Power supply terpusat menjaga kestabilan arus tiap kamera",
        "Box pelindung & conduit melindungi sambungan dari air",
        "Konektor presisi mencegah gangguan sinyal atau video bergaris"
      ],
      recommendations: ["Kelengkapan untuk setiap proyek instalasi baru", "Penggantian kabel atau adaptor pada maintenance sistem"]
    }
  ];

  const PAGE_SIZE = 9;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const detailUrl = (p) => `detail-produk.html?id=${encodeURIComponent(p.id)}`;
  const waLink = (p, label, cls, locationLabel = "") =>
    `<a href="${buildWhatsAppUrl(WA_TEMPLATES.product(p.name, locationLabel))}" target="_blank" rel="noopener noreferrer" class="${cls}">${label}</a>`;
  const modelText = (p) => p.model || "dikonfirmasi saat konsultasi";

  // Kartu untuk Beranda & Produk Terkait
  function cardHTML(p, { heading = "h3" } = {}) {
    const specs = Object.entries(p.specs).slice(0, 3);
    return `
      <article class="product-card">
        <a href="${detailUrl(p)}" tabindex="-1" aria-hidden="true">
          <img src="${IMG}${p.images[0]}" alt="" width="900" height="900" loading="lazy">
        </a>
        <div class="product-body">
          <p class="product-brand">${p.brand} &middot; ${p.category}</p>
          <${heading} class="product-name"><a href="${detailUrl(p)}">${p.name}</a></${heading}>
          <p class="product-desc">${p.shortDesc}</p>
          <dl class="spec-mini">${specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
          <div class="product-actions">
            <a href="${detailUrl(p)}" class="btn btn--outline btn--sm">Lihat Detail</a>
            ${waLink(p, "Konsultasikan", "btn btn--primary btn--sm")}
          </div>
        </div>
      </article>`;
  }

  // Baris editorial solusi di /produk/ (bukan kartu kotak e-commerce)
  function solutionCardHTML(p, { checked = false, activeScenario = "" } = {}) {
    const locationLabel = activeScenario ? SOLUTIONS[activeScenario] : "";
    const specs = Object.entries(p.specs).slice(0, 3);
    return `
      <article class="sol-row">
        <a href="${detailUrl(p)}" class="sol-row-media" tabindex="-1" aria-hidden="true">
          <img src="${IMG}${p.images[0]}" alt="" width="600" height="450" loading="lazy">
        </a>
        <div class="sol-row-body">
          <p class="sol-row-kicker">${p.category} &middot; ${p.brand}</p>
          <h3 class="sol-row-title"><a href="${detailUrl(p)}">${p.name}</a></h3>
          <p class="sol-row-note">${p.placementNote}</p>
          <dl class="sol-row-specs">
            ${specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
          </dl>
        </div>
        <div class="sol-row-aside">
          ${waLink(p, 'Konsultasikan Solusi <span class="btn-arrow" aria-hidden="true">&rarr;</span>', "btn btn--primary btn--sm", locationLabel)}
          <a href="${detailUrl(p)}" class="btn btn--outline btn--sm">Detail spesifikasi</a>
          <label class="check">
            <input type="checkbox" data-compare="${p.id}"${checked ? " checked" : ""}> Bandingkan
          </label>
          <p class="sol-row-consult-note">Penawaran unit &amp; instalasi via konsultasi.</p>
        </div>
      </article>`;
  }

  function initHome() {
    const featured = document.getElementById("featured-grid");
    if (featured) featured.innerHTML = PRODUCTS_DATA.slice(0, 8).map((p) => cardHTML(p)).join("");

    const brands = document.getElementById("brand-row");
    if (brands) {
      const uniqueBrands = [...new Set(PRODUCTS_DATA.map((p) => p.brand))].sort();
      brands.innerHTML = uniqueBrands
        .map((b) => {
          const n = PRODUCTS_DATA.filter((p) => p.brand === b).length;
          return `<li><a href="produk.html?brand=${encodeURIComponent(b)}">${b}<span>${n} solusi perangkat</span></a></li>`;
        })
        .join("");
    }
  }

  function initCatalog() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const $ = (id) => document.getElementById(id);
    const search = $("product-search");
    const brandSelect = $("brand-select");
    const sort = $("product-sort");
    const strip = $("category-strip");
    const scenarioSelector = $("scenario-selector");
    const scenarioGuide = $("scenario-guide");
    const scenarioAllBtn = $("scenario-all-btn");

    const state = { q: "", solusi: "", kategori: "", brand: "", sort: "" };
    const compare = new Set();
    let shown = PAGE_SIZE;
    let showTable = false;

    const uniqueBrands = [...new Set(PRODUCTS_DATA.map((p) => p.brand))].sort();
    if (brandSelect) {
      brandSelect.innerHTML =
        `<option value="">Semua merek</option>` +
        uniqueBrands.map((b) => `<option value="${esc(b)}">${esc(b)}</option>`).join("");
    }

    const catValues = CATEGORIES.map((c) => c[0]).filter((cat) =>
      PRODUCTS_DATA.some((p) => p.category === cat)
    );
    strip.innerHTML = ["", ...catValues]
      .map((v) => `<button type="button" data-category="${esc(v)}">${v || "Semua Kategori"}</button>`)
      .join("");

    // Hydrate state from URL
    const params = new URLSearchParams(location.search);
    state.q = params.get("q") || "";
    state.solusi = SOLUTIONS[params.get("solusi")] ? params.get("solusi") : "";
    const rawCat = params.get("kategori") || "";
    const normalizedCat = CATEGORY_ALIAS[rawCat] || rawCat;
    state.kategori = catValues.includes(normalizedCat) ? normalizedCat : "";
    const rawBrand = params.get("brand") || "";
    state.brand = uniqueBrands.includes(rawBrand) ? rawBrand : "";
    state.sort = params.get("sort") || "";

    function matches(p) {
      const text = [p.name, p.brand, p.category, p.type, p.resolution, p.placementNote, p.shortDesc, ...p.tags, ...p.connectivity, ...Object.values(p.specs)]
        .join(" ")
        .toLowerCase();
      return (
        (!state.q || state.q.toLowerCase().split(/\s+/).every((word) => text.includes(word))) &&
        (!state.solusi || p.uses.includes(state.solusi)) &&
        (!state.kategori || p.category === state.kategori) &&
        (!state.brand || p.brand === state.brand)
      );
    }

    function sorted(list) {
      const mp = (p) => parseInt(p.resolution, 10) || 0;
      if (state.sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
      if (state.sort === "za") list.sort((a, b) => b.name.localeCompare(a.name));
      if (state.sort === "res") list.sort((a, b) => mp(b) - mp(a));
      return list;
    }

    function syncUrl() {
      const next = new URLSearchParams();
      if (state.solusi) next.set("solusi", state.solusi);
      if (state.kategori) next.set("kategori", state.kategori);
      if (state.brand) next.set("brand", state.brand);
      if (state.q) next.set("q", state.q);
      if (state.sort) next.set("sort", state.sort);
      const query = next.toString();
      history.replaceState(null, "", query ? `?${query}` : location.pathname);
    }

    function renderScenarioGuide() {
      if (!scenarioGuide) return;
      if (scenarioAllBtn) scenarioAllBtn.hidden = !state.solusi;

      if (!state.solusi || !SCENARIO_DETAILS[state.solusi]) {
        scenarioGuide.hidden = true;
        scenarioGuide.innerHTML = "";
        return;
      }

      const info = SCENARIO_DETAILS[state.solusi];
      const label = SOLUTIONS[state.solusi];
      const ctaUrl = buildWhatsAppUrl(WA_TEMPLATES.scenario(label));

      scenarioGuide.hidden = false;
      scenarioGuide.innerHTML = `
        <div class="scenario-spotlight">
          <div class="stack">
            <div>
              <p class="scenario-meta">${info.kicker}</p>
              <h3 style="font-size: clamp(1.375rem, 2.2vw, 1.75rem)">${info.title}</h3>
              <p class="muted" style="margin-top: 0.5rem">${info.summary}</p>
            </div>
            <ul class="rows">
              ${info.points.map(([head, desc]) => `<li><strong>${head}</strong>${desc}</li>`).join("")}
            </ul>
            <div class="actions">
              <a href="${ctaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Konsultasi Solusi ${label} <span class="btn-arrow" aria-hidden="true">&rarr;</span></a>
              <a href="#rekomendasi-perangkat" class="btn btn--outline">Lihat perangkat terkait</a>
              <button type="button" class="btn btn--outline btn--sm" data-close-scenario>Tutup</button>
            </div>
          </div>
          <div class="scenario-spotlight-media">
            <img src="${info.image}" alt="${info.alt}" width="900" height="560" loading="lazy">
          </div>
        </div>
      `;

      const closeBtn = scenarioGuide.querySelector("[data-close-scenario]");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          state.solusi = "";
          update();
        });
      }
    }

    function activeFilters() {
      const list = [];
      if (state.solusi) list.push(["solusi", `Skenario: ${SOLUTIONS[state.solusi]}`]);
      if (state.kategori) list.push(["kategori", `Kategori: ${state.kategori}`]);
      if (state.brand) list.push(["brand", `Merek: ${state.brand}`]);
      if (state.q) list.push(["q", `Kata kunci: ${state.q}`]);
      return list;
    }

    function render() {
      const result = sorted(PRODUCTS_DATA.filter(matches));
      grid.innerHTML = result
        .slice(0, shown)
        .map((p) => solutionCardHTML(p, { checked: compare.has(p.id), activeScenario: state.solusi }))
        .join("");

      $("result-count").textContent = `${result.length} rekomendasi perangkat`;
      $("catalog-empty").hidden = result.length > 0;
      $("load-more").hidden = result.length <= shown;

      const active = activeFilters();
      $("active-filters").hidden = !active.length;
      $("active-filters").innerHTML =
        active
          .map(([key, label]) => `<button type="button" data-remove="${key}">${esc(label)} <span aria-hidden="true">&times;</span><span class="sr-only">, hapus</span></button>`)
          .join("") + `<button type="button" class="clear" data-remove="all">Reset semua filter</button>`;

      search.value = state.q;
      if (brandSelect) brandSelect.value = state.brand;
      sort.value = state.sort;

      strip.querySelectorAll("button").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.category === state.kategori));
      });

      if (scenarioSelector) {
        scenarioSelector.querySelectorAll("button[data-scenario]").forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn.dataset.scenario === state.solusi));
        });
      }

      renderScenarioGuide();
    }

    function update() {
      shown = PAGE_SIZE;
      syncUrl();
      render();
    }

    function clearAll() {
      state.q = state.solusi = state.kategori = state.brand = "";
      update();
    }

    function renderCompare() {
      const count = compare.size;
      if (count < 2) showTable = false;
      $("compare-bar").hidden = !count;
      $("compare-status").textContent = `${count} dari maksimal 3 perangkat dipilih untuk dibandingkan`;
      $("compare-toggle").disabled = count < 2;
      $("compare-toggle").textContent = showTable ? "Tutup perbandingan" : "Bandingkan spesifikasi";
      $("compare-table").hidden = !showTable;
      if (!showTable) return;

      const items = PRODUCTS_DATA.filter((p) => compare.has(p.id));
      const keys = [...new Set(items.flatMap((p) => Object.keys(p.specs)))];
      const locLabel = state.solusi ? SOLUTIONS[state.solusi] : "";
      const row = (label, cell) => `<tr><th scope="row">${label}</th>${items.map((p) => `<td>${cell(p)}</td>`).join("")}</tr>`;
      $("compare-table").innerHTML = `
        <table class="compare-table">
          <thead><tr><th scope="col">Spesifikasi</th>${items.map((p) => `<th scope="col">${p.name}</th>`).join("")}</tr></thead>
          <tbody>
            ${row("Kategori & merek", (p) => `${p.category} (${p.brand})`)}
            ${row("Rekomendasi penempatan", (p) => p.placementNote)}
            ${keys.map((k) => row(k, (p) => p.specs[k] || "-")).join("")}
            ${row("Konsultasi", (p) => waLink(p, "Konsultasikan Solusi Ini", "btn btn--primary btn--sm", locLabel))}
          </tbody>
        </table>`;
    }

    if (scenarioSelector) {
      scenarioSelector.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-scenario]");
        if (!btn) return;
        const picked = btn.dataset.scenario || "";
        state.solusi = state.solusi === picked ? "" : picked;
        update();
        if (state.solusi && scenarioGuide) {
          scenarioGuide.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    }

    if (scenarioAllBtn) {
      scenarioAllBtn.addEventListener("click", () => {
        state.solusi = "";
        update();
      });
    }

    $("search-form").addEventListener("submit", (e) => e.preventDefault());
    search.addEventListener("input", () => {
      state.q = search.value.trimStart();
      update();
    });
    if (brandSelect) {
      brandSelect.addEventListener("change", () => {
        state.brand = brandSelect.value;
        update();
      });
    }
    sort.addEventListener("change", () => {
      state.sort = sort.value;
      update();
    });
    strip.addEventListener("click", (e) => {
      const button = e.target.closest("button");
      if (!button) return;
      state.kategori = button.dataset.category;
      update();
    });
    $("active-filters").addEventListener("click", (e) => {
      const button = e.target.closest("button");
      if (!button) return;
      const key = button.dataset.remove;
      if (key === "all") return clearAll();
      state[key] = "";
      update();
    });
    $("reset-filters").addEventListener("click", clearAll);
    $("load-more").addEventListener("click", () => {
      shown += PAGE_SIZE;
      render();
    });
    grid.addEventListener("change", (e) => {
      const id = e.target.dataset.compare;
      if (!id) return;
      if (e.target.checked && compare.size >= 3) {
        e.target.checked = false;
        $("compare-status").textContent = "Maksimal 3 perangkat dapat dibandingkan sekaligus.";
        return;
      }
      if (e.target.checked) compare.add(id);
      else compare.delete(id);
      renderCompare();
    });
    $("compare-toggle").addEventListener("click", () => {
      showTable = !showTable;
      renderCompare();
    });
    $("compare-clear").addEventListener("click", () => {
      compare.clear();
      renderCompare();
      render();
    });

    render();
    if (location.hash === "#product-search") search.focus();
  }

  function initDetail() {
    const container = document.getElementById("product-detail-container");
    if (!container) return;

    const product = PRODUCTS_DATA.find((p) => p.id === new URLSearchParams(location.search).get("id"));
    if (!product) {
      container.innerHTML = `
        <div class="empty-state">
          <h1 class="title--sub">Perangkat tidak ditemukan</h1>
          <p>Tautan perangkat ini tidak tersedia di daftar solusi kami.</p>
          <a href="produk.html" class="btn btn--primary">Lihat Solusi &amp; Perangkat</a>
        </div>`;
      return;
    }

    document.title = `${product.name} | Solusi CCTV`;
    const url = `https://solusi-cctv.com/${detailUrl(product)}`;
    document.querySelector('link[rel="canonical"]').href = url;
    document.querySelector('meta[property="og:url"]').content = url;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[name="description"]').content = product.shortDesc;

    const score = (p) =>
      (p.category === product.category ? 20 : 0) +
      (!p.resolution === !product.resolution ? 10 : 0) +
      p.connectivity.filter((c) => product.connectivity.includes(c)).length * 2 +
      p.uses.filter((u) => product.uses.includes(u)).length / 10;
    const related = PRODUCTS_DATA.filter((p) => p.id !== product.id)
      .sort((a, b) => score(b) - score(a))
      .slice(0, 4);
    const alt = (i) => `Foto ilustrasi ${product.category}${product.images.length > 1 ? `, tampilan ${i + 1}` : ""}`;

    container.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Beranda</a><span aria-hidden="true">/</span>
        <a href="produk.html">Solusi &amp; Perangkat</a><span aria-hidden="true">/</span>
        <a href="produk.html?kategori=${encodeURIComponent(product.category)}">${product.category}</a><span aria-hidden="true">/</span>
        <span aria-current="page">${product.name}</span>
      </nav>

      <div class="detail-grid">
        <div>
          <div class="gallery-main">
            <img id="gallery-main" src="${IMG}${product.images[0]}" alt="${alt(0)}" width="900" height="900" fetchpriority="high">
          </div>
          ${
            product.images.length > 1
              ? `<div class="gallery-thumbs">${product.images
                  .map((img, i) => `<button type="button" data-index="${i}" aria-pressed="${i === 0}" aria-label="Tampilkan foto ${i + 1}"><img src="${IMG}${img}" alt="" width="900" height="900"></button>`)
                  .join("")}</div>`
              : ""
          }
          <p class="gallery-note">Foto ilustrasi jenis perangkat. Tampilan unit dapat berbeda sesuai konfirmasi stok.</p>
        </div>

        <div class="stack">
          <div>
            <p class="product-brand">${product.brand}</p>
            <h1>${product.name}</h1>
            <p class="product-model">Model: ${modelText(product)}<br>Kategori: ${product.category}</p>
          </div>
          <p class="muted">${product.placementNote}</p>
          <p>${product.shortDesc}</p>
          <ul class="bullet-list">${product.features.map((f) => `<li>${f}</li>`).join("")}</ul>
          <div class="actions">
            ${waLink(product, "Konsultasikan Solusi Ini", "btn btn--primary")}
            <a href="#spesifikasi" class="btn btn--outline">Spesifikasi teknis</a>
          </div>
        </div>
      </div>

      <section class="detail-section" id="spesifikasi">
        <h2 class="title--sub">Spesifikasi Teknis</h2>
        <table class="specs-table">
          <tbody>${Object.entries(product.specs).map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("")}</tbody>
        </table>
      </section>

      <section class="detail-section article-body">
        <h2 class="title--sub">Deskripsi &amp; Rekomendasi Penempatan</h2>
        <p>${product.fullDesc}</p>
        <h3 class="title--sub" style="margin-top: 1.5rem">Cocok digunakan untuk</h3>
        <ul class="bullet-list">${product.recommendations.map((r) => `<li>${r}</li>`).join("")}</ul>
      </section>

      <section class="detail-section">
        <h2 class="title--sub">Rekomendasi Perangkat Lainnya</h2>
        <div class="product-grid">${related.map((p) => cardHTML(p)).join("")}</div>
      </section>

      <section class="detail-section">
        <h2 class="title--sub">Minta penawaran untuk ${product.name}</h2>
        <p>Harga, ketersediaan stok, dan paket instalasi disesuaikan dengan kondisi lokasi serta jumlah titik kamera Anda.</p>
        <div class="actions" style="margin-top: 1rem">
          ${waLink(product, "Konsultasi via WhatsApp", "btn btn--primary")}
          <a href="kontak.html" class="btn btn--outline">Isi form konsultasi</a>
        </div>
      </section>`;

    const main = document.getElementById("gallery-main");
    container.querySelectorAll(".gallery-thumbs button").forEach((button, _, all) => {
      button.addEventListener("click", () => {
        const i = Number(button.dataset.index);
        main.src = IMG + product.images[i];
        main.alt = alt(i);
        all.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHome();
    initCatalog();
    initDetail();
  });
})();
