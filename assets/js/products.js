/**
 * Solusi CCTV — Katalog Produk, Filter, Search & Detail Produk
 * Catatan: Website menggunakan model konsultatif (tanpa harga tetap).
 */
(function () {
  "use strict";

  const PRODUCTS_DATA = [
    {
      id: "dome-indoor-2mp",
      name: "Dome Indoor 2MP Full HD",
      brand: "Hikvision",
      category: "CCTV Indoor",
      image: "assets/images/products/cctv-indoor.jpg",
      gallery: [
        "assets/images/products/cctv-indoor.jpg",
        "assets/images/products/analog-camera.jpg",
        "assets/images/products/ip-camera.jpg"
      ],
      shortDesc: "Kamera dome ringkas untuk ruang kantor, kasir, lobi, dan interior rumah dengan inframerah hingga 20 meter.",
      fullDesc:
        "Kamera CCTV indoor tipe dome beresolusi 2MP Full HD yang dirancang khusus untuk pemasangan di plafon interior. Desainnya menyatu rapi dengan interior ruangan sekaligus memberikan hasil gambar tajam siang maupun malam hari.",
      specs: {
        Resolusi: "2 Megapixel (1920 x 1080)",
        Lensa: "2.8 mm / 3.6 mm Fixed Lens",
        "Jarak Inframerah": "Hingga 20 meter (Smart IR)",
        "Material Casing": "Polikarbonat & Metal Ringkas",
        Konektivitas: "Koaksial HD (TVI/AHD/CVI/CVBS)"
      },
      features: [
        "Sudut pandang lebar untuk memantau satu ruangan secara menyeluruh",
        "Teknologi Smart IR mencegah objek terlihat terlalu terang saat malam",
        "Desain dome minimalis dan rapi untuk plafon interior"
      ],
      recommendations: [
        "Ruang tamu dan koridor rumah tinggal",
        "Area kasir dan etalase toko",
        "Ruang kerja kantor dan lobi resepsionis"
      ]
    },
    {
      id: "bullet-outdoor-5mp",
      name: "Bullet Outdoor 5MP Weatherproof",
      brand: "Dahua",
      category: "CCTV Outdoor",
      image: "assets/images/products/cctv-outdoor.jpg",
      gallery: [
        "assets/images/products/cctv-outdoor.jpg",
        "assets/images/products/ip-camera.jpg",
        "assets/images/products/cctv-indoor.jpg"
      ],
      shortDesc: "Kamera luar ruangan tahan hujan dan debu (IP67) untuk pagar, area parkir, dan gerbang gudang.",
      fullDesc:
        "Kamera bullet outdoor beresolusi 5MP dengan perlindungan casing standar IP67 yang tangguh menghadapi hujan deras, panas matahari, dan debu. Ideal untuk pengawasan perimeter bangunan.",
      specs: {
        Resolusi: "5 Megapixel (2560 x 1944)",
        "Ketahanan Cuaca": "IP67 Weatherproof",
        "Jarak Inframerah": "Hingga 40 meter",
        Lensa: "3.6 mm Fixed Lens",
        "Material Casing": "Metal & Aluminium Alloy"
      },
      features: [
        "Perlindungan IP67 tahan air hujan dan debu ekstrem",
        "Resolusi 5MP untuk detail plat nomor atau wajah yang lebih jelas",
        "Bracket kokoh dengan jalur kabel terlindungi"
      ],
      recommendations: [
        "Pagar depan dan halaman rumah",
        "Area parkir kantor dan ruko",
        "Gerbang masuk gudang dan pabrik"
      ]
    },
    {
      id: "ip-cam-poe-4mp",
      name: "IP Camera PoE 4MP Pro",
      brand: "Hikvision",
      category: "IP Camera",
      image: "assets/images/products/ip-camera.jpg",
      gallery: [
        "assets/images/products/ip-camera.jpg",
        "assets/images/products/nvr.jpg",
        "assets/images/products/cctv-outdoor.jpg"
      ],
      shortDesc: "Kamera jaringan PoE dengan kompresi H.265+, fitur WDR 120dB, dan instalasi satu kabel LAN.",
      fullDesc:
        "IP Camera profesional 4MP dengan dukungan Power over Ethernet (PoE) sehingga instalasi cukup menggunakan satu kabel jaringan UTP untuk daya dan data. Dilengkapi WDR untuk mengatasi kontras cahaya tinggi.",
      specs: {
        Resolusi: "4 Megapixel (2688 x 1520)",
        Kompresi: "H.265+ / H.265 / H.264",
        Daya: "PoE (802.3af) atau 12V DC",
        "Wide Dynamic Range": "120dB True WDR",
        "Ketahanan Cuaca": "IP67"
      },
      features: [
        "Instalasi lebih rapi dengan teknologi PoE satu kabel",
        "True WDR menjaga detail objek di area pintu masuk yang silau",
        "Kompresi H.265+ menghemat kapasitas harddisk NVR"
      ],
      recommendations: [
        "Gedung perkantoran dan instansi",
        "Gudang logistik skala menengah hingga besar",
        "Kawasan komersial dan industri"
      ]
    },
    {
      id: "analog-hd-2mp",
      name: "Analog HD Turret 2MP",
      brand: "HiLook",
      category: "Analog Camera",
      image: "assets/images/products/analog-camera.jpg",
      gallery: [
        "assets/images/products/analog-camera.jpg",
        "assets/images/products/dvr.jpg",
        "assets/images/products/cctv-indoor.jpg"
      ],
      shortDesc: "Kamera analog HD 4-in-1 yang kompatibel dengan berbagai DVR untuk upgrade sistem lama secara efisien.",
      fullDesc:
        "Kamera Analog HD tipe turret yang mendukung empat sinyal video (TVI/AHD/CVI/CVBS), memudahkan pembaruan kamera pada instalasi kabel koaksial yang sudah ada.",
      specs: {
        Resolusi: "2 Megapixel (1080p)",
        "Output Video": "Switchable TVI/AHD/CVI/CVBS",
        "Jarak Inframerah": "Hingga 20 meter",
        Lensa: "2.8 mm",
        Daya: "12V DC"
      },
      features: [
        "Kompatibel dengan mayoritas DVR analog HD",
        "Efisien untuk penggantian kamera lama tanpa tarik kabel ulang",
        "Desain turret fleksibel untuk dinding maupun plafon"
      ],
      recommendations: [
        "Upgrade kamera toko dan rumah yang sudah memiliki kabel koaksial",
        "Ruko dan minimarket dengan anggaran efisien"
      ]
    },
    {
      id: "wireless-smart-3mp",
      name: "Wireless Smart Pan-Tilt 3MP",
      brand: "Ezviz",
      category: "CCTV Wireless",
      image: "assets/images/products/cctv-wireless.jpg",
      gallery: [
        "assets/images/products/cctv-wireless.jpg",
        "assets/images/products/cctv-indoor.jpg",
        "assets/images/products/cctv-ptz.jpg"
      ],
      shortDesc: "Kamera Wi-Fi dengan rotasi horizontal-vertikal, audio dua arah, dan pemantauan langsung dari aplikasi HP.",
      fullDesc:
        "Kamera CCTV nirkabel yang praktis dipasang tanpa penarikan kabel video panjang. Mendukung pergerakan pan-tilt 360 derajat, deteksi gerakan, dan komunikasi dua arah melalui smartphone.",
      specs: {
        Resolusi: "3 Megapixel (2304 x 1296)",
        Koneksi: "Wi-Fi 2.4 GHz & Port RJ45",
        Rotasi: "Pan 340°, Tilt 55°",
        Audio: "Built-in Mic & Speaker (Two-Way)",
        Penyimpanan: "Slot MicroSD & Cloud Opsional"
      },
      features: [
        "Pemasangan cepat tanpa instalasi kabel koaksial",
        "Kontrol arah kamera langsung dari aplikasi smartphone",
        "Audio dua arah untuk komunikasi jarak jauh"
      ],
      recommendations: [
        "Apartemen, kamar anak, dan rumah tinggal",
        "Kios atau ruang kantor kecil"
      ]
    },
    {
      id: "ptz-speed-dome-4mp",
      name: "PTZ Speed Dome 25x Optical Zoom",
      brand: "Dahua",
      category: "CCTV PTZ",
      image: "assets/images/products/cctv-ptz.jpg",
      gallery: [
        "assets/images/products/cctv-ptz.jpg",
        "assets/images/products/ip-camera.jpg",
        "assets/images/products/cctv-outdoor.jpg"
      ],
      shortDesc: "Kamera Pan-Tilt-Zoom jarak jauh dengan 25x optical zoom dan inframerah hingga 100 meter untuk area luas.",
      fullDesc:
        "Kamera PTZ Speed Dome yang mampu berputar 360 derajat tanpa henti serta melakukan pembesaran optik hingga 25 kali tanpa mengurangi ketajaman gambar, dirancang untuk pengawasan area terbuka yang luas.",
      specs: {
        Resolusi: "4 Megapixel",
        "Optical Zoom": "25x Optical Zoom",
        "Jarak Inframerah": "Hingga 100 meter",
        Rotasi: "Pan 360° Endless, Tilt -15° ~ 90°",
        Proteksi: "IP66 Weatherproof"
      },
      features: [
        "Pembesaran optik 25x untuk memantau objek dari jarak jauh",
        "Mendukung preset patrol otomatis sesuai jadwal",
        "Cocok dipadukan dengan NVR di ruang kontrol keamanan"
      ],
      recommendations: [
        "Kawasan industri, pabrik, dan pelabuhan",
        "Area parkir luas dan halaman gedung instansi"
      ]
    },
    {
      id: "dvr-8ch-hybrid",
      name: "DVR 8 Channel Hybrid Penta-brid",
      brand: "HiLook",
      category: "DVR",
      image: "assets/images/products/dvr.jpg",
      gallery: [
        "assets/images/products/dvr.jpg",
        "assets/images/products/analog-camera.jpg",
        "assets/images/products/nvr.jpg"
      ],
      shortDesc: "Unit perekam 8 channel untuk kamera analog HD dengan dukungan 1 slot harddisk hingga 10TB dan akses mobile.",
      fullDesc:
        "Digital Video Recorder 8 channel dengan kompatibilitas multi-format (HDTVI/AHD/HDCVI/CVBS + IP). Mendukung kompresi H.265 Pro+ untuk efisiensi ruang penyimpanan jangka panjang.",
      specs: {
        "Jumlah Channel": "8 Channel Video Input",
        Kompresi: "H.265 Pro+ / H.265 / H.264",
        "Output Layar": "HDMI & VGA Full HD",
        "Slot Penyimpanan": "1 SATA HDD (hingga 10TB)",
        "Akses Jaringan": "RJ45 + Aplikasi Smartphone"
      },
      features: [
        "Mendukung berbagai jenis kamera analog HD sekaligus",
        "Pemutaran ulang rekaman cepat berdasarkan deteksi gerakan",
        "Siap diintegrasikan ke smartphone untuk pantauan jarak jauh"
      ],
      recommendations: [
        "Sistem CCTV rumah dan ruko 4–8 titik kamera",
        "Kantor cabang dan toko retail"
      ]
    },
    {
      id: "nvr-16ch-poe",
      name: "NVR 16 Channel 16-Port PoE 4K",
      brand: "Hikvision",
      category: "NVR",
      image: "assets/images/products/nvr.jpg",
      gallery: [
        "assets/images/products/nvr.jpg",
        "assets/images/products/ip-camera.jpg",
        "assets/images/products/dvr.jpg"
      ],
      shortDesc: "Network Video Recorder 16 channel dengan 16 port PoE terintegrasi, output 4K, dan 2 slot harddisk.",
      fullDesc:
        "NVR kelas bisnis dengan 16 port PoE bawaan untuk menghubungkan hingga 16 IP Camera secara plug-and-play. Dilengkapi 2 bay harddisk untuk retensi rekaman yang lebih panjang.",
      specs: {
        "Jumlah Channel": "16 Channel IP Camera",
        "Port PoE": "16 Port RJ45 PoE Terintegrasi",
        "Output Layar": "HDMI hingga 4K & VGA",
        "Slot Penyimpanan": "2 SATA HDD",
        Bandwidth: "Incoming 160 Mbps"
      },
      features: [
        "16 port PoE bawaan mengurangi kebutuhan switch PoE terpisah",
        "Mendukung kamera hingga resolusi tinggi 4K",
        "2 slot harddisk untuk kapasitas arsip rekaman lebih lama"
      ],
      recommendations: [
        "Perkantoran bertingkat dan gedung komersial",
        "Gudang distribusi, sekolah, dan fasilitas industri"
      ]
    },
    {
      id: "aksesori-paket-instalasi",
      name: "Paket Aksesori Instalasi & Power Supply",
      brand: "Imou",
      category: "Aksesori CCTV",
      image: "assets/images/products/aksesori.jpg",
      gallery: [
        "assets/images/products/aksesori.jpg",
        "assets/images/products/dvr.jpg",
        "assets/images/products/nvr.jpg"
      ],
      shortDesc: "Komponen pendukung instalasi: Power Supply Box 12V, kabel RG59/Cat6, konektor BNC, dan box pelindung.",
      fullDesc:
        "Kualitas sistem CCTV sangat bergantung pada kelengkapan dan standar aksesori instalasi. Kami menyediakan kabel tembaga murni, power supply box terpusat dengan proteksi sekering, serta konektor presisi.",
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
      recommendations: [
        "Kelengkapan wajib untuk setiap proyek instalasi baru",
        "Penggantian kabel atau adaptor pada maintenance sistem"
      ]
    }
  ];

  const selectedCompareIds = new Set();

  function createProductCardHTML(product, showCompare = false) {
    const detailUrl = `detail-produk.html?id=${encodeURIComponent(product.id)}`;
    const waUrl = buildWhatsAppUrl(WA_TEMPLATES.product(product.name));
    const topSpecs = Object.entries(product.specs).slice(0, 3);
    const isChecked = selectedCompareIds.has(product.id) ? "checked" : "";

    return `
      <article class="product-card">
        <div class="product-thumb">
          <img src="${product.image}" alt="${product.name} - ${product.category}" loading="lazy">
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span class="meta-tag">${product.category}</span>
            <span class="meta-tag meta-tag--muted">&bull; ${product.brand}</span>
          </div>
          <h2 class="card-title">${product.name}</h2>
          <p class="card-text">${product.shortDesc}</p>
          <ul class="product-specs-mini">
            ${topSpecs.map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join("")}
          </ul>
          ${
            showCompare
              ? `<label class="compare-check">
                  <input type="checkbox" class="compare-checkbox" data-compare-id="${product.id}" ${isChecked}>
                  <span>Bandingkan spesifikasi</span>
                </label>`
              : ""
          }
          <div class="product-actions">
            <a href="${detailUrl}" class="btn btn--outline btn--sm">Detail Produk</a>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Tanyakan Produk</a>
          </div>
        </div>
      </article>
    `;
  }

  function initCatalogPage() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const searchInput = document.getElementById("product-search");
    const categorySelect = document.getElementById("product-category");
    const brandSelect = document.getElementById("product-brand");
    const emptyState = document.getElementById("catalog-empty");
    const resetBtn = document.getElementById("reset-filters");
    const compareBar = document.getElementById("compare-bar");
    const compareStatus = document.getElementById("compare-status");
    const compareToggleBtn = document.getElementById("compare-toggle-btn");
    const compareClearBtn = document.getElementById("compare-clear-btn");
    const compareTableWrap = document.getElementById("compare-table-wrap");
    let showCompareTable = false;

    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get("kategori");
    if (initialCat && categorySelect) {
      const optionExists = Array.from(categorySelect.options).some(
        (opt) => opt.value === initialCat
      );
      if (optionExists) categorySelect.value = initialCat;
    }

    const renderCompareUI = () => {
      if (!compareBar || !compareStatus || !compareToggleBtn || !compareTableWrap) return;
      const count = selectedCompareIds.size;
      compareBar.hidden = count === 0;
      compareStatus.textContent = `${count} produk dipilih untuk dibandingkan (maks. 3)`;
      compareToggleBtn.disabled = count < 2;
      compareToggleBtn.textContent = showCompareTable ? "Sembunyikan Perbandingan" : "Bandingkan Spesifikasi";

      if (count < 2) showCompareTable = false;
      compareTableWrap.hidden = !showCompareTable;

      if (!showCompareTable) {
        compareTableWrap.innerHTML = "";
        return;
      }

      const items = PRODUCTS_DATA.filter((p) => selectedCompareIds.has(p.id));
      const specKeys = Array.from(new Set(items.flatMap((p) => Object.keys(p.specs))));

      compareTableWrap.innerHTML = `
        <table class="compare-table">
          <thead>
            <tr>
              <th>Spesifikasi</th>
              ${items.map((p) => `<th>${p.name}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Brand &amp; Kategori</th>
              ${items.map((p) => `<td>${p.brand} &bull; ${p.category}</td>`).join("")}
            </tr>
            ${specKeys
              .map(
                (key) => `
              <tr>
                <th>${key}</th>
                ${items.map((p) => `<td>${p.specs[key] || "-"}</td>`).join("")}
              </tr>`
              )
              .join("")}
            <tr>
              <th>Konsultasi</th>
              ${items
                .map(
                  (p) =>
                    `<td><a href="${buildWhatsAppUrl(WA_TEMPLATES.product(p.name))}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Tanyakan Produk</a></td>`
                )
                .join("")}
            </tr>
          </tbody>
        </table>
      `;
    };

    const render = () => {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const cat = categorySelect ? categorySelect.value : "all";
      const brand = brandSelect ? brandSelect.value : "all";

      const filtered = PRODUCTS_DATA.filter((item) => {
        const matchCat = cat === "all" || item.category === cat;
        const matchBrand = brand === "all" || item.brand === brand;
        const matchQ =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q) ||
          item.shortDesc.toLowerCase().includes(q);
        return matchCat && matchBrand && matchQ;
      });

      if (!filtered.length) {
        grid.innerHTML = "";
        if (emptyState) emptyState.hidden = false;
        return;
      }

      if (emptyState) emptyState.hidden = true;
      grid.innerHTML = filtered.map((p) => createProductCardHTML(p, true)).join("");

      grid.querySelectorAll(".compare-checkbox").forEach((cb) => {
        cb.addEventListener("change", () => {
          const id = cb.getAttribute("data-compare-id");
          if (cb.checked) {
            if (selectedCompareIds.size >= 3) {
              cb.checked = false;
              compareStatus.textContent = "Maksimal 3 produk dapat dibandingkan sekaligus.";
              return;
            }
            selectedCompareIds.add(id);
          } else {
            selectedCompareIds.delete(id);
          }
          renderCompareUI();
        });
      });
    };

    if (compareToggleBtn) {
      compareToggleBtn.addEventListener("click", () => {
        showCompareTable = !showCompareTable;
        renderCompareUI();
      });
    }

    if (compareClearBtn) {
      compareClearBtn.addEventListener("click", () => {
        selectedCompareIds.clear();
        showCompareTable = false;
        renderCompareUI();
        render();
      });
    }

    if (searchInput) searchInput.addEventListener("input", render);
    if (categorySelect) categorySelect.addEventListener("change", render);
    if (brandSelect) brandSelect.addEventListener("change", render);
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        if (categorySelect) categorySelect.value = "all";
        if (brandSelect) brandSelect.value = "all";
        render();
      });
    }

    renderCompareUI();
    render();
  }

  function initProductDetailPage() {
    const container = document.getElementById("product-detail-container");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const product = PRODUCTS_DATA.find((p) => p.id === id) || PRODUCTS_DATA[0];

    document.title = `${product.name} | Solusi CCTV`;

    const waUrl = buildWhatsAppUrl(WA_TEMPLATES.product(product.name));
    const related = PRODUCTS_DATA.filter((p) => p.id !== product.id).slice(0, 3);

    const specsRows = Object.entries(product.specs)
      .map(([key, val]) => `<tr><th>${key}</th><td>${val}</td></tr>`)
      .join("");

    const galleryThumbs = product.gallery
      .map(
        (img, idx) => `
        <button type="button" class="gallery-thumb-btn ${idx === 0 ? "is-active" : ""}" data-gallery-src="${img}" aria-label="Lihat gambar ${idx + 1}">
          <img src="${img}" alt="${product.name} tampilan ${idx + 1}">
        </button>`
      )
      .join("");

    container.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Beranda</a>
        <span aria-hidden="true">/</span>
        <a href="produk.html">Produk</a>
        <span aria-hidden="true">/</span>
        <a href="produk.html?kategori=${encodeURIComponent(product.category)}">${product.category}</a>
        <span aria-hidden="true">/</span>
        <span>${product.name}</span>
      </nav>

      <div class="detail-grid">
        <div>
          <div class="gallery-main">
            <img id="gallery-main-img" src="${product.gallery[0]}" alt="${product.name}">
          </div>
          <div class="gallery-thumbs">
            ${galleryThumbs}
          </div>
        </div>

        <div>
          <div class="product-meta" style="margin-bottom: 0.75rem;">
            <span class="meta-tag">${product.category}</span>
            <span class="meta-tag meta-tag--muted">&bull; Brand: ${product.brand}</span>
          </div>
          <h1 class="section-title" style="margin-bottom: 1rem;">${product.name}</h1>
          <p style="font-size: 1.0625rem; color: var(--color-text); margin-bottom: 1.5rem;">${product.fullDesc}</p>

          <div class="info-notice" style="margin-bottom: 1.5rem;">
            Penawaran harga resmi, ketersediaan stok, dan paket instalasi disesuaikan dengan kebutuhan lokasi Anda.
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: 0.875rem; margin-bottom: 2rem;">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Tanyakan Produk Ini</a>
            <a href="kontak.html" class="btn btn--outline">Isi Form Konsultasi</a>
          </div>

          <h2 style="font-size: 1.125rem; color: var(--color-primary); margin-bottom: 0.5rem;">Spesifikasi Teknis</h2>
          <table class="specs-table">
            <tbody>${specsRows}</tbody>
          </table>
        </div>
      </div>

      <div class="grid grid--2" style="margin-top: 3rem; padding-top: 2.5rem; border-top: 1px solid var(--color-border);">
        <div>
          <h2 class="card-title" style="font-size: 1.25rem; margin-bottom: 1rem;">Fitur Unggulan</h2>
          <ul class="bullet-list">
            ${product.features.map((f) => `<li>${f}</li>`).join("")}
          </ul>
        </div>
        <div>
          <h2 class="card-title" style="font-size: 1.25rem; margin-bottom: 1rem;">Rekomendasi Penggunaan</h2>
          <ul class="bullet-list">
            ${product.recommendations.map((r) => `<li>${r}</li>`).join("")}
          </ul>
        </div>
      </div>

      <section style="margin-top: 4rem; padding-top: 3rem; border-top: 1px solid var(--color-border);">
        <h2 class="section-title" style="font-size: 1.5rem; margin-bottom: 1.5rem;">Produk Terkait</h2>
        <div class="grid grid--3">
          ${related.map(createProductCardHTML).join("")}
        </div>
      </section>
    `;

    const mainImg = document.getElementById("gallery-main-img");
    container.querySelectorAll(".gallery-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-gallery-src");
        if (mainImg && src) mainImg.src = src;
        container
          .querySelectorAll(".gallery-thumb-btn")
          .forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCatalogPage();
    initProductDetailPage();
  });
})();

