/**
 * Solusi CCTV: data katalog, beranda, filter/pencarian, dan detail produk.
 * Model konsultatif: tanpa harga. Isi `model` bila kode tipe resmi sudah tersedia.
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
  // Nama kategori lama, agar tautan yang sudah tersebar tetap bekerja
  const CATEGORY_ALIAS = {
    "CCTV Indoor": "Indoor Camera",
    "CCTV Outdoor": "Outdoor Camera",
    "CCTV Wireless": "Wireless Camera",
    "CCTV PTZ": "PTZ Camera",
    "Aksesori CCTV": "Accessories"
  };
  const SOLUTIONS = {
    rumah: "Rumah",
    perkantoran: "Perkantoran",
    retail: "Retail dan Toko",
    gudang: "Gudang",
    gedung: "Gedung Komersial",
    industri: "Industri"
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
        "Smart IR mencegah objek terlihat terlalu terang saat malam",
        "Desain dome minimalis untuk plafon interior"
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
        "Perlindungan IP67 terhadap air hujan dan debu",
        "Resolusi 5MP untuk detail plat nomor atau wajah yang lebih jelas",
        "Bracket kokoh dengan jalur kabel terlindungi"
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
        "Instalasi lebih rapi dengan PoE satu kabel",
        "True WDR menjaga detail objek di pintu masuk yang silau",
        "Kompresi H.265+ menghemat kapasitas harddisk NVR"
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
        "Kompatibel dengan mayoritas DVR analog HD",
        "Penggantian kamera lama tanpa tarik kabel ulang",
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
        "Pemasangan cepat tanpa instalasi kabel koaksial",
        "Arah kamera dikontrol dari aplikasi smartphone",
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
        "Pembesaran optik 25x untuk objek jarak jauh",
        "Mendukung preset patrol otomatis sesuai jadwal",
        "Cocok dipadukan dengan NVR di ruang kontrol keamanan"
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
        "Mendukung berbagai jenis kamera analog HD sekaligus",
        "Pemutaran ulang rekaman berdasarkan deteksi gerakan",
        "Bisa dipantau dari smartphone"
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
        "16 port PoE bawaan mengurangi kebutuhan switch PoE terpisah",
        "Mendukung kamera hingga resolusi 4K",
        "2 slot harddisk untuk arsip rekaman lebih lama"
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
      shortDesc: "Komponen instalasi: power supply box 12V, kabel RG59/Cat6, konektor BNC, dan box pelindung.",
      fullDesc: "Keandalan sistem CCTV bergantung pada kelengkapan dan standar aksesori instalasi: kabel, power supply box terpusat dengan proteksi sekering, dan konektor presisi.",
      specs: {
        "Power Supply": "Panel Box 12V DC 10A / 20A",
        Kabel: "Koaksial RG59+Power / UTP Cat6",
        Konektor: "BNC Drat, DC Jack, RJ45",
        Pelindung: "Junction Box Outdoor & Pipa Conduit"
      },
      features: [
        "Menjaga kestabilan arus listrik ke setiap kamera",
        "Melindungi sambungan kabel dari air dan korosi",
        "Mencegah gangguan sinyal atau video bergaris"
      ],
      recommendations: ["Kelengkapan untuk setiap proyek instalasi baru", "Penggantian kabel atau adaptor pada maintenance sistem"]
    }
  ];

  const FACETS = [
    { key: "kategori", label: "Kategori", get: (p) => [p.category], order: CATEGORIES.map((c) => c[0]) },
    { key: "brand", label: "Brand", get: (p) => [p.brand] },
    { key: "jenis", label: "Jenis kamera", get: (p) => (p.type ? [p.type] : []) },
    { key: "resolusi", label: "Resolusi", get: (p) => (p.resolution ? [p.resolution] : []) },
    { key: "fitur", label: "Fitur", get: (p) => p.tags },
    { key: "koneksi", label: "Teknologi koneksi", get: (p) => p.connectivity }
  ];
  const PAGE_SIZE = 6;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const detailUrl = (p) => `detail-produk.html?id=${encodeURIComponent(p.id)}`;
  const waLink = (p, label, cls) =>
    `<a href="${buildWhatsAppUrl(WA_TEMPLATES.product(p.name))}" target="_blank" rel="noopener noreferrer" class="${cls}">${label}</a>`;
  const modelText = (p) => p.model || "dikonfirmasi saat konsultasi";
  const valuesOf = (facet) => {
    const found = [...new Set(PRODUCTS_DATA.flatMap(facet.get))];
    return facet.order ? facet.order.filter((v) => found.includes(v)) : found.sort();
  };

  function cardHTML(p, { compare = false, checked = false, heading = "h3" } = {}) {
    const specs = Object.entries(p.specs).slice(0, 3);
    return `
      <article class="product-card">
        <a href="${detailUrl(p)}" tabindex="-1" aria-hidden="true">
          <img src="${IMG}${p.images[0]}" alt="" width="900" height="900" loading="lazy">
        </a>
        <div class="product-body">
          <p class="product-brand">${p.brand}</p>
          <${heading} class="product-name"><a href="${detailUrl(p)}">${p.name}</a></${heading}>
          <p class="product-model">${p.category}<br>Model: ${modelText(p)}</p>
          <p class="product-desc">${p.shortDesc}</p>
          <dl class="spec-mini">${specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
          ${compare ? `<label class="check"><input type="checkbox" data-compare="${p.id}"${checked ? " checked" : ""}> Bandingkan</label>` : ""}
          <div class="product-actions">
            <a href="${detailUrl(p)}" class="btn btn--outline btn--sm">Lihat Detail</a>
            ${waLink(p, "Tanyakan Produk", "btn btn--primary btn--sm")}
          </div>
        </div>
      </article>`;
  }

  function initHome() {
    const featured = document.getElementById("featured-grid");
    if (featured) featured.innerHTML = PRODUCTS_DATA.slice(0, 8).map((p) => cardHTML(p)).join("");

    const brands = document.getElementById("brand-row");
    if (brands) {
      brands.innerHTML = valuesOf(FACETS[1])
        .map((b) => {
          const n = PRODUCTS_DATA.filter((p) => p.brand === b).length;
          return `<li><a href="produk.html?brand=${encodeURIComponent(b)}">${b}<span>${n} produk di katalog</span></a></li>`;
        })
        .join("");
    }
  }

  function initCatalog() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const $ = (id) => document.getElementById(id);
    const form = $("filter-form");
    const search = $("product-search");
    const sort = $("product-sort");
    const strip = $("category-strip");
    const panel = $("filter-panel");
    const state = { q: "", solusi: "", sort: "", sets: {} };
    const compare = new Set();
    let shown = PAGE_SIZE;
    let showTable = false;

    // URL adalah sumber state, jadi hasil filter bisa dibagikan dan tombol Kembali tetap utuh
    const params = new URLSearchParams(location.search);
    state.q = params.get("q") || "";
    state.solusi = SOLUTIONS[params.get("solusi")] ? params.get("solusi") : "";
    state.sort = params.get("sort") || "";
    FACETS.forEach((f) => {
      const allowed = valuesOf(f);
      const picked = params.getAll(f.key).map((v) => (f.key === "kategori" && CATEGORY_ALIAS[v]) || v);
      state.sets[f.key] = new Set(picked.filter((v) => allowed.includes(v)));
    });

    form.innerHTML = FACETS.map(
      (f) => `
        <fieldset>
          <legend>${f.label}</legend>
          ${valuesOf(f)
            .map(
              (v) => `<label class="check"><input type="checkbox" name="${f.key}" value="${v}">
                <span>${v}</span><span class="count">${PRODUCTS_DATA.filter((p) => f.get(p).includes(v)).length}</span></label>`
            )
            .join("")}
        </fieldset>`
    ).join("") + `<button type="button" id="filters-done" class="btn btn--primary btn--block filters-done"></button>`;

    strip.innerHTML = ["", ...valuesOf(FACETS[0])]
      .map((v) => `<button type="button" data-category="${v}">${v || "Semua Produk"}</button>`)
      .join("");

    function matches(p) {
      const text = [p.name, p.brand, p.model, p.category, p.type, p.resolution, p.shortDesc, ...p.tags, ...p.connectivity, ...Object.values(p.specs)]
        .join(" ")
        .toLowerCase();
      return (
        state.q.toLowerCase().split(/\s+/).every((word) => text.includes(word)) &&
        (!state.solusi || p.uses.includes(state.solusi)) &&
        FACETS.every((f) => !state.sets[f.key].size || f.get(p).some((v) => state.sets[f.key].has(v)))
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
      if (state.q) next.set("q", state.q);
      if (state.solusi) next.set("solusi", state.solusi);
      if (state.sort) next.set("sort", state.sort);
      FACETS.forEach((f) => state.sets[f.key].forEach((v) => next.append(f.key, v)));
      const query = next.toString();
      history.replaceState(null, "", query ? `?${query}` : location.pathname);
    }

    function activeFilters() {
      const list = [];
      if (state.q) list.push(["q", "", `Kata kunci: ${state.q}`]);
      if (state.solusi) list.push(["solusi", "", `Solusi: ${SOLUTIONS[state.solusi]}`]);
      FACETS.forEach((f) => state.sets[f.key].forEach((v) => list.push([f.key, v, `${f.label}: ${v}`])));
      return list;
    }

    function render() {
      const result = sorted(PRODUCTS_DATA.filter(matches));
      grid.innerHTML = result
        .slice(0, shown)
        .map((p) => cardHTML(p, { compare: true, checked: compare.has(p.id), heading: "h2" }))
        .join("");
      $("result-count").textContent = `${result.length} produk`;
      $("filters-done").textContent = `Tampilkan ${result.length} produk`;
      $("catalog-empty").hidden = result.length > 0;
      $("load-more").hidden = result.length <= shown;

      const active = activeFilters();
      $("active-filters").hidden = !active.length;
      $("active-filters").innerHTML =
        active
          .map(([key, v, label]) => `<button type="button" data-remove="${key}" data-value="${esc(v)}">${esc(label)} <span aria-hidden="true">&times;</span><span class="sr-only">, hapus</span></button>`)
          .join("") + `<button type="button" class="clear" data-remove="all">Hapus semua filter</button>`;

      search.value = state.q;
      sort.value = state.sort;
      form.querySelectorAll("input").forEach((i) => (i.checked = state.sets[i.name].has(i.value)));
      const cats = state.sets.kategori;
      strip.querySelectorAll("button").forEach((b) => {
        const v = b.dataset.category;
        b.setAttribute("aria-pressed", String(v ? cats.size === 1 && cats.has(v) : !cats.size));
      });
    }

    function update() {
      shown = PAGE_SIZE;
      syncUrl();
      render();
    }

    function clearAll() {
      state.q = state.solusi = "";
      FACETS.forEach((f) => state.sets[f.key].clear());
      update();
    }

    function renderCompare() {
      const count = compare.size;
      if (count < 2) showTable = false;
      $("compare-bar").hidden = !count;
      $("compare-status").textContent = `${count} dari maksimal 3 produk dipilih`;
      $("compare-toggle").disabled = count < 2;
      $("compare-toggle").textContent = showTable ? "Tutup perbandingan" : "Bandingkan spesifikasi";
      $("compare-table").hidden = !showTable;
      if (!showTable) return;

      const items = PRODUCTS_DATA.filter((p) => compare.has(p.id));
      const keys = [...new Set(items.flatMap((p) => Object.keys(p.specs)))];
      const row = (label, cell) => `<tr><th scope="row">${label}</th>${items.map((p) => `<td>${cell(p)}</td>`).join("")}</tr>`;
      $("compare-table").innerHTML = `
        <table class="compare-table">
          <thead><tr><th scope="col">Spesifikasi</th>${items.map((p) => `<th scope="col">${p.name}</th>`).join("")}</tr></thead>
          <tbody>
            ${row("Brand dan kategori", (p) => `${p.brand}, ${p.category}`)}
            ${keys.map((k) => row(k, (p) => p.specs[k] || "-")).join("")}
            ${row("Konsultasi", (p) => waLink(p, "Tanyakan Produk", "btn btn--primary btn--sm"))}
          </tbody>
        </table>`;
    }

    form.addEventListener("change", (e) => {
      const set = state.sets[e.target.name];
      if (e.target.checked) set.add(e.target.value);
      else set.delete(e.target.value);
      update();
    });
    form.addEventListener("submit", (e) => e.preventDefault());
    $("filters-done").addEventListener("click", () => {
      panel.open = false;
      panel.querySelector("summary").focus();
      panel.scrollIntoView();
    });
    $("search-form").addEventListener("submit", (e) => e.preventDefault());
    search.addEventListener("input", () => {
      state.q = search.value.trimStart();
      update();
    });
    sort.addEventListener("change", () => {
      state.sort = sort.value;
      update();
    });
    strip.addEventListener("click", (e) => {
      const button = e.target.closest("button");
      if (!button) return;
      state.sets.kategori.clear();
      if (button.dataset.category) state.sets.kategori.add(button.dataset.category);
      update();
    });
    $("active-filters").addEventListener("click", (e) => {
      const button = e.target.closest("button");
      if (!button) return;
      const key = button.dataset.remove;
      if (key === "all") return clearAll();
      if (key === "q" || key === "solusi") state[key] = "";
      else state.sets[key].delete(button.dataset.value);
      update();
    });
    $("reset-filters").addEventListener("click", clearAll);
    $("load-more").addEventListener("click", () => {
      const first = shown;
      shown += PAGE_SIZE;
      render();
      grid.children[first]?.querySelector(".product-name a").focus();
    });
    grid.addEventListener("change", (e) => {
      const id = e.target.dataset.compare;
      if (!id) return;
      if (e.target.checked && compare.size >= 3) {
        e.target.checked = false;
        $("compare-status").textContent = "Maksimal 3 produk. Batalkan salah satu untuk menambah.";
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

    // Sidebar selalu terbuka di desktop, panel lipat di layar kecil
    const narrow = matchMedia("(max-width: 900px)");
    const syncPanel = () => (panel.open = !narrow.matches);
    narrow.addEventListener("change", syncPanel);
    syncPanel();

    render();
    if (location.hash === "#product-search") search.focus(); // dari ikon cari di navbar
  }

  function initDetail() {
    const container = document.getElementById("product-detail-container");
    if (!container) return;

    const product = PRODUCTS_DATA.find((p) => p.id === new URLSearchParams(location.search).get("id"));
    if (!product) {
      container.innerHTML = `
        <div class="empty-state">
          <h1 class="title--sub">Produk tidak ditemukan</h1>
          <p>Tautan produk ini tidak ada di katalog.</p>
          <a href="produk.html" class="btn btn--primary">Buka katalog produk</a>
        </div>`;
      return;
    }

    document.title = `${product.name} | Solusi CCTV`;
    const url = `https://solusi-cctv.com/${detailUrl(product)}`;
    document.querySelector('link[rel="canonical"]').href = url;
    document.querySelector('meta[property="og:url"]').content = url;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[name="description"]').content = product.shortDesc;

    // Kamera disandingkan dengan kamera, perekam/aksesori dengan sesamanya
    const score = (p) => (p.category === product.category ? 20 : 0) + (!p.resolution === !product.resolution ? 10 : 0) +p.connectivity.filter((c) => product.connectivity.includes(c)).length * 2 + p.uses.filter((u) => product.uses.includes(u)).length / 10;
    const related = PRODUCTS_DATA.filter((p) => p.id !== product.id)
      .sort((a, b) => score(b) - score(a))
      .slice(0, 4);
    const alt = (i) => `Foto ilustrasi ${product.category}${product.images.length > 1 ? `, tampilan ${i + 1}` : ""}`;

    container.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Beranda</a><span aria-hidden="true">/</span>
        <a href="produk.html">Produk</a><span aria-hidden="true">/</span>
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
          <p class="gallery-note">Foto ilustrasi jenis perangkat. Tampilan unit dapat berbeda.</p>
        </div>

        <div class="stack">
          <div>
            <p class="product-brand">${product.brand}</p>
            <h1>${product.name}</h1>
            <p class="product-model">Model: ${modelText(product)}<br>Kategori: ${product.category}</p>
          </div>
          <p>${product.shortDesc}</p>
          <ul class="bullet-list">${product.features.map((f) => `<li>${f}</li>`).join("")}</ul>
          <div class="actions">
            ${waLink(product, "Tanyakan Produk", "btn btn--primary")}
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
        <h2 class="title--sub">Deskripsi Produk</h2>
        <p>${product.fullDesc}</p>
        <h3 class="title--sub" style="margin-top: 1.5rem">Cocok digunakan untuk</h3>
        <ul class="bullet-list">${product.recommendations.map((r) => `<li>${r}</li>`).join("")}</ul>
      </section>

      <section class="detail-section">
        <h2 class="title--sub">Produk Terkait</h2>
        <div class="product-grid">${related.map((p) => cardHTML(p)).join("")}</div>
      </section>

      <section class="detail-section">
        <h2 class="title--sub">Minta penawaran untuk ${product.name}</h2>
        <p>Harga, ketersediaan stok, dan paket instalasi disesuaikan dengan kebutuhan lokasi Anda.</p>
        <div class="actions" style="margin-top: 1rem">
          ${waLink(product, "Tanyakan via WhatsApp", "btn btn--primary")}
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
