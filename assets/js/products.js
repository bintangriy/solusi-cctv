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
      image: "assets/images/hero/scenario-default.jpg",
      alt: "Ruang pemantauan CCTV multi-layar untuk pengawasan lokasi secara terpusat",
      kicker: "Konsultasi Lokasi",
      title: "Sistem Sesuai Kondisi Lokasi",
      summary: "Pemetaan titik pantau, pemilihan kamera, dan instalasi terencana.",
      points: [
        ["Titik pantau", "Akses utama & area rawan blind spot."],
        ["Perangkat", "Indoor, outdoor IP67, dan DVR/NVR."],
        ["Instalasi", "Pemasangan rapi & pantauan HP."]
      ]
    },
    rumah: {
      image: "assets/images/solutions/rumah.jpg",
      alt: "Area eksterior rumah tinggal dengan pengawasan CCTV",
      kicker: "Rumah & Ruko",
      title: "Pengawasan Hunian & Ruko",
      summary: "Akses keluar-masuk aman dengan pantauan langsung di HP.",
      points: [
        ["Pagar & garasi", "Kamera outdoor IP67 + night vision."],
        ["Teras & interior", "Kamera dome ringkas atau wireless."],
        ["Perekaman", "DVR 4–8 channel + live view HP."]
      ]
    },
    perkantoran: {
      image: "assets/images/solutions/perkantoran.jpg",
      alt: "Area perkantoran modern dengan sistem pengawasan CCTV",
      kicker: "Perkantoran",
      title: "Keamanan Terpusat Kantor",
      summary: "Arsitektur IP Camera & NVR stabil untuk operasional 24 jam.",
      points: [
        ["Lobi & akses", "IP Camera True WDR anti-silau."],
        ["Koridor & ruang kerja", "Kamera dome rapi di plafon."],
        ["Server & arsip", "NVR PoE multi-channel."]
      ]
    },
    retail: {
      image: "assets/images/solutions/retail.jpg",
      alt: "Area toko dan retail dengan pengawasan CCTV di kasir dan etalase",
      kicker: "Retail & Toko",
      title: "Detail Kasir & Etalase",
      summary: "Pantauan tajam titik transaksi dan arus pengunjung.",
      points: [
        ["Meja kasir", "Kamera Full HD sudut terarah."],
        ["Etalase & pintu", "Lensa lebar untuk rak & akses masuk."],
        ["Pantauan cabang", "Satu aplikasi HP untuk banyak lokasi."]
      ]
    },
    gudang: {
      image: "assets/images/solutions/gudang.jpg",
      alt: "Area gudang logistik dengan lorong rak dan pintu bongkar muat",
      kicker: "Gudang & Logistik",
      title: "Cakupan Lorong & Bongkar Muat",
      summary: "Resolusi tinggi dengan jangkauan malam jarak jauh.",
      points: [
        ["Loading dock", "Bullet outdoor 5MP IR hingga 40 m."],
        ["Lorong rak", "IP Camera PoE satu kabel LAN."],
        ["Arsip panjang", "NVR 2-bay harddisk 24/7."]
      ]
    },
    gedung: {
      image: "assets/images/solutions/gedung.jpg",
      alt: "Gedung komersial bertingkat dengan sistem pengawasan terintegrasi",
      kicker: "Gedung Komersial",
      title: "Sistem IP/NVR Multi-Lantai",
      summary: "Pengelolaan banyak titik kamera dari satu ruang kontrol.",
      points: [
        ["Lobi & lift", "IP Camera PoE terintegrasi jaringan."],
        ["Area parkir", "Outdoor IP67 & PTZ area luas."],
        ["Ruang kontrol", "NVR 16+ channel output 4K."]
      ]
    },
    industri: {
      image: "assets/images/solutions/industri.jpg",
      alt: "Kawasan industri dan pabrik dengan pengawasan perimeter luas",
      kicker: "Industri & Pabrik",
      title: "Area Produksi & Perimeter",
      summary: "Perangkat tahan cuaca ekstrem dan PTZ zoom jarak jauh.",
      points: [
        ["Gerbang & perimeter", "PTZ 25x optical zoom, IR 100 m."],
        ["Area produksi", "Casing metal IP67 tahan debu."],
        ["Pemeliharaan", "Maintenance berkala tanpa downtime."]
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
  const toWebp = (p) => p.replace(/\.(jpe?g|png)$/i, ".webp");
  const picHTML = (src, alt, w, h, attrs = 'loading="lazy" decoding="async"') =>
    `<picture><source srcset="${toWebp(src)}" type="image/webp"><img src="${src}" alt="${alt}" width="${w}" height="${h}" ${attrs}></picture>`;

  // Kartu untuk Beranda & Produk Terkait
  function cardHTML(p, { heading = "h3" } = {}) {
    const specs = Object.entries(p.specs).slice(0, 3);
    return `
      <article class="product-card">
        <a href="${detailUrl(p)}" tabindex="-1" aria-hidden="true">
          ${picHTML(IMG + p.images[0], "", 900, 900)}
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
    const tabs = document.getElementById("home-scenario-tabs");
    const showcase = document.getElementById("home-showcase");
    if (tabs && showcase) {
      let current = "perkantoran";
      const renderShowcase = () => {
        const info = SCENARIO_DETAILS[current] || SCENARIO_DETAILS.perkantoran;
        const label = SOLUTIONS[current] || "Perkantoran";
        tabs.querySelectorAll("button[data-key]").forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn.dataset.key === current));
        });
        showcase.innerHTML = `
          <div class="stack">
            <div>
              <p class="scenario-meta">${info.kicker}</p>
              <h3 style="font-size: clamp(1.375rem, 2.2vw, 1.875rem)">${info.title}</h3>
              <p class="muted" style="margin-top: 0.5rem">${info.summary}</p>
            </div>
            <ul class="rows">
              ${info.points.map(([head, desc]) => `<li><strong>${head}</strong>${desc}</li>`).join("")}
            </ul>
            <div class="actions">
              <a href="${buildWhatsAppUrl(WA_TEMPLATES.scenario(label))}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Konsultasi ${label} <span class="btn-arrow" aria-hidden="true">&rarr;</span></a>
              <a href="produk.html?solusi=${encodeURIComponent(current)}" class="btn btn--outline">Simulasikan</a>
            </div>
          </div>
          <div class="home-showcase-media">
            ${picHTML(info.image, info.alt, 900, 560, 'decoding="async"')}
          </div>`;
      };

      tabs.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-key]");
        if (!btn) return;
        current = btn.dataset.key;
        renderShowcase();
      });
      renderShowcase();
    }
  }

  function initCatalog() {
    const plannerResult = document.getElementById("planner-result");
    const scenarioSelector = document.getElementById("scenario-selector");
    const scenarioGuide = document.getElementById("scenario-guide");
    const scenarioAllBtn = document.getElementById("scenario-all-btn");
    if (!plannerResult && !scenarioSelector) return;

    const params = new URLSearchParams(location.search);
    const initialSol = SOLUTIONS[params.get("solusi")] ? params.get("solusi") : "";

    const plannerState = {
      location: initialSol || "rumah",
      points: "2–4 titik kamera",
      need: "Pemasangan sistem baru"
    };
    let activeScenario = initialSol;

    function getRecommendedSystem({ location, points, need }) {
      if (need.includes("Maintenance")) {
        return {
          system: "Layanan Audit, Perbaikan & Maintenance Berkala",
          detail: "Pengecekan kondisi kamera, jalur kabel, konektor, power supply, serta kesehatan harddisk perekam."
        };
      }
      if (points.includes("16") || location === "gedung" || location === "industri") {
        return {
          system: "Sistem IP Camera PoE + NVR Multi-Channel (2-Bay HDD)",
          detail: "Penarikan kabel jaringan terpusat, kamera outdoor IP67 / PTZ untuk area luas, dan retensi rekaman panjang."
        };
      }
      if (location === "perkantoran" || location === "gudang" || points.includes("5–8")) {
        return {
          system: "Sistem IP Camera PoE / Analog HD 8 Channel + Akses HP",
          detail: "Kombinasi kamera dome indoor & bullet outdoor dengan kapasitas penyimpanan disesuaikan durasi arsip."
        };
      }
      return {
        system: "Paket Kamera Indoor/Outdoor 4 Channel + Integrasi Smartphone",
        detail: "Kombinasi kamera teras/pagar tahan cuaca dan kamera dalam ruangan yang langsung terhubung ke aplikasi HP."
      };
    }

    function renderPlanner() {
      if (!plannerResult) return;
      const locLabel = SOLUTIONS[plannerState.location] || "Rumah & Ruko";
      const rec = getRecommendedSystem(plannerState);
      const info = SCENARIO_DETAILS[plannerState.location] || SCENARIO_DETAILS.rumah;
      const waUrl = buildWhatsAppUrl(
        WA_TEMPLATES.planner({
          location: locLabel,
          points: plannerState.points,
          need: plannerState.need,
          system: rec.system
        })
      );

      plannerResult.innerHTML = `
        <p class="scenario-meta">Rekomendasi Awal</p>
        <h3 class="planner-result-title">${rec.system}</h3>
        <ul class="rows">
          <li><strong>Profil</strong>${locLabel} &middot; ${plannerState.points} &middot; ${plannerState.need}</li>
          <li><strong>Titik pantau</strong>${info.points.map(([head]) => head).join(", ")}</li>
        </ul>
        <details class="disclosure" style="margin-bottom: 1.25rem;">
          <summary>Cakupan layanan</summary>
          <div class="disclosure-body">${rec.detail} Termasuk konsultasi teknis, survei bila diperlukan, instalasi rapi, dan integrasi HP.</div>
        </details>
        <div class="actions">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--block">Konsultasi via WhatsApp <span class="btn-arrow" aria-hidden="true">&rarr;</span></a>
        </div>
      `;

      document.querySelectorAll("[data-planner-group]").forEach((group) => {
        const key = group.dataset.plannerGroup;
        group.querySelectorAll(".planner-opt").forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn.dataset.value === plannerState[key]));
        });
      });
    }

    function renderScenarioGuide() {
      if (!scenarioGuide) return;
      if (scenarioAllBtn) scenarioAllBtn.hidden = !activeScenario;

      if (scenarioSelector) {
        scenarioSelector.querySelectorAll("button[data-scenario]").forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn.dataset.scenario === activeScenario));
        });
      }

      if (!activeScenario || !SCENARIO_DETAILS[activeScenario]) {
        scenarioGuide.hidden = true;
        scenarioGuide.innerHTML = "";
        return;
      }

      const info = SCENARIO_DETAILS[activeScenario];
      const label = SOLUTIONS[activeScenario];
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
              <button type="button" class="btn btn--outline btn--sm" data-close-scenario>Tutup</button>
            </div>
          </div>
          <div class="scenario-spotlight-media">
            ${picHTML(info.image, info.alt, 900, 560)}
          </div>
        </div>
      `;

      const closeBtn = scenarioGuide.querySelector("[data-close-scenario]");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          activeScenario = "";
          renderScenarioGuide();
        });
      }
    }

    const plannerControls = document.getElementById("planner-controls");
    if (plannerControls) {
      plannerControls.addEventListener("click", (e) => {
        const btn = e.target.closest(".planner-opt");
        if (!btn) return;
        const group = btn.closest("[data-planner-group]");
        if (!group) return;
        plannerState[group.dataset.plannerGroup] = btn.dataset.value;
        renderPlanner();
      });
    }

    if (scenarioSelector) {
      scenarioSelector.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-scenario]");
        if (!btn) return;
        const picked = btn.dataset.scenario || "";
        activeScenario = activeScenario === picked ? "" : picked;
        if (activeScenario) {
          plannerState.location = activeScenario;
          renderPlanner();
        }
        renderScenarioGuide();
        if (activeScenario && scenarioGuide) {
          scenarioGuide.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    }

    if (scenarioAllBtn) {
      scenarioAllBtn.addEventListener("click", () => {
        activeScenario = "";
        renderScenarioGuide();
      });
    }

    renderPlanner();
    renderScenarioGuide();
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
            <picture>
              <source id="gallery-main-webp" srcset="${toWebp(IMG + product.images[0])}" type="image/webp">
              <img id="gallery-main" src="${IMG}${product.images[0]}" alt="${alt(0)}" width="900" height="900" fetchpriority="high" decoding="async">
            </picture>
          </div>
          ${
            product.images.length > 1
              ? `<div class="gallery-thumbs">${product.images
                  .map((img, i) => `<button type="button" data-index="${i}" aria-pressed="${i === 0}" aria-label="Tampilkan foto ${i + 1}">${picHTML(IMG + img, "", 900, 900)}</button>`)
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
    const mainWebp = document.getElementById("gallery-main-webp");
    container.querySelectorAll(".gallery-thumbs button").forEach((button, _, all) => {
      button.addEventListener("click", () => {
        const i = Number(button.dataset.index);
        if (mainWebp) mainWebp.srcset = toWebp(IMG + product.images[i]);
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
