/**
 * Solusi CCTV: header/footer, navigasi, config, dan artikel
 */
(function () {
  "use strict";

  const ARTICLES_DATA = [
    {
      slug: "cara-memilih-cctv-untuk-rumah",
      title: "Cara Memilih CCTV untuk Rumah yang Tepat Sesuai Kebutuhan",
      category: "Edukasi CCTV",
      date: "12 November 2026",
      isDraft: true,
      image: "assets/images/articles/artikel-1.jpg",
      summary:
        "Panduan praktis menentukan jenis kamera, resolusi, fitur malam hari, dan kapasitas penyimpanan untuk pengawasan rumah tinggal.",
      content: [
        "Memilih sistem CCTV untuk rumah tidak harus dimulai dari perangkat paling mahal, melainkan dari pemetaan area yang ingin diawasi. Area teras, pagar depan, garasi, dan ruang keluarga memiliki kebutuhan sudut pandang serta pencahayaan yang berbeda.",
        "Untuk area luar ruangan seperti pagar dan halaman, gunakan kamera outdoor dengan standar ketahanan cuaca minimal IP66 agar tahan terhadap hujan dan debu. Sementara untuk area dalam rumah, kamera dome indoor berdesain ringkas lebih rapi dan tidak mencolok.",
        "Perhatikan pula dukungan penglihatan malam (inframerah atau full-color low light) serta akses pemantauan melalui smartphone. Jika Anda ragu menentukan kombinasi kamera dan kapasitas harddisk yang pas, tim Solusi CCTV siap membantu melalui konsultasi dan survey lokasi."
      ]
    },
    {
      slug: "perbedaan-cctv-analog-dan-ip-camera",
      title: "Perbedaan CCTV Analog dan IP Camera: Mana yang Lebih Cocok?",
      category: "Teknologi CCTV",
      date: "18 November 2026",
      isDraft: true,
      image: "assets/images/articles/artikel-2.jpg",
      summary:
        "Memahami perbedaan sistem kabel koaksial (Analog HD) dan jaringan LAN/PoE (IP Camera) dari sisi kualitas gambar, instalasi, dan skalabilitas.",
      content: [
        "CCTV Analog HD modern (seperti HDTVI atau HDCVI) menggunakan kabel koaksial RG59/RG6 yang terhubung ke DVR. Keunggulannya terletak pada efisiensi biaya untuk instalasi skala kecil hingga menengah serta kemudahan upgrade dari sistem analog lama.",
        "Sebaliknya, IP Camera mentransmisikan data video secara digital melalui jaringan kabel LAN (Cat5e/Cat6) menuju NVR. Dengan dukungan PoE (Power over Ethernet), satu kabel dapat menyalurkan daya sekaligus data sehingga penarikan kabel lebih ringkas.",
        "IP Camera umumnya dipilih untuk kantor, gudang, dan area komersial yang membutuhkan resolusi tinggi, analitik video, serta ekspansi jaringan jangka panjang."
      ]
    },
    {
      slug: "berapa-jumlah-kamera-cctv-yang-dibutuhkan",
      title: "Berapa Jumlah Kamera CCTV yang Dibutuhkan untuk Properti Anda?",
      category: "Panduan Instalasi",
      date: "22 November 2026",
      isDraft: true,
      image: "assets/images/articles/artikel-3.jpg",
      summary:
        "Cara menghitung kebutuhan jumlah kamera berdasarkan luas bangunan, jumlah akses keluar-masuk, dan titik blind spot.",
      content: [
        "Kesalahan umum saat memasang CCTV adalah menentukan jumlah kamera hanya berdasarkan perkiraan tanpa memetakan jalur akses. Sebagai langkah awal, prioritaskan seluruh pintu masuk utama, area parkir, serta koridor penghubung.",
        "Untuk rumah tinggal standar, 4 kamera sering kali sudah cukup mencakup pagar depan, garasi, ruang utama, dan halaman belakang. Untuk toko atau kantor kecil, 4 hingga 8 kamera membantu memantau kasir, etalase, pintu masuk, dan area kerja.",
        "Sedangkan gudang atau kawasan industri memerlukan perencanaan sudut pandang lensa dan jarak pandang agar tidak ada area krusial yang terlewat."
      ]
    },
    {
      slug: "tips-menentukan-titik-pemasangan-cctv",
      title: "Tips Menentukan Titik Pemasangan CCTV agar Pengawasan Optimal",
      category: "Tips Keamanan",
      date: "27 November 2026",
      isDraft: true,
      image: "assets/images/articles/artikel-4.jpg",
      summary:
        "Hindari backlight dan blind spot dengan teknik penempatan ketinggian, sudut kemiringan, dan arah cahaya yang tepat.",
      content: [
        "Kamera dengan resolusi tinggi sekalipun tidak akan menghasilkan rekaman yang jelas jika dipasang menghadap langsung ke sumber cahaya terang seperti matahari terbit atau lampu sorot.",
        "Pasang kamera pada ketinggian ideal sekitar 2,7 hingga 3,5 meter agar wajah dan aktivitas tetap terlihat jelas sekaligus aman dari jangkauan tangan. Pastikan tidak ada penghalang seperti kanopi, dedaunan, atau papan nama.",
        "Jika lokasi memiliki kontur bangunan yang kompleks, lakukan survey lokasi terlebih dahulu bersama teknisi untuk memastikan setiap sudut strategis terlindungi."
      ]
    },
    {
      slug: "perbedaan-dvr-dan-nvr",
      title: "Perbedaan DVR dan NVR pada Sistem Perekam CCTV",
      category: "Perawatan CCTV",
      date: "01 Desember 2026",
      isDraft: true,
      image: "assets/images/articles/artikel-5.jpg",
      summary:
        "Kenali fungsi DVR dan NVR sebagai pusat perekaman CCTV serta faktor penting dalam memilih kapasitas penyimpanannya.",
      content: [
        "DVR (Digital Video Recorder) bekerja memproses sinyal video dari kamera analog melalui kabel koaksial, sedangkan NVR (Network Video Recorder) menerima aliran video digital yang sudah diproses oleh IP Camera melalui jaringan.",
        "Keduanya membutuhkan harddisk khusus pengawasan (surveillance grade) yang dirancang untuk beroperasi terus-menerus selama 24 jam. Pemilihan jumlah channel (4, 8, 16, atau 32 channel) sebaiknya mempertimbangkan kemungkinan penambahan kamera di masa depan.",
        "Pemeliharaan rutin seperti pemeriksaan kondisi harddisk, kipas pendingin, dan pembaruan firmware membantu menjaga keandalan perekaman jangka panjang."
      ]
    }
  ];

  // Header dan footer didefinisikan sekali di sini untuk semua halaman
  const NAV_LINKS = [
    ["beranda", "index.html", "Beranda"],
    ["produk", "produk.html", "Solusi & Perencanaan"],
    ["layanan", "layanan.html", "Layanan Instalasi"],
    ["tentang", "tentang-kami.html", "Tentang Kami"],
    ["artikel", "artikel.html", "Artikel"]
  ];

  const brandHTML = `<a href="index.html" class="brand"><img src="assets/images/logo/logo.svg" alt="" width="34" height="34"><span>Solusi CCTV</span></a>`;

  function renderLayout() {
    const page = document.body.dataset.page;
    const header = document.querySelector(".site-header");
    const footer = document.querySelector(".site-footer");

    header.innerHTML = `
      <div class="container navbar">
        ${brandHTML}
        <nav class="nav" aria-label="Navigasi utama">
          <button type="button" class="nav-toggle" aria-label="Menu navigasi" aria-expanded="false" aria-controls="nav-menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
          <ul class="nav-menu" id="nav-menu">
            ${NAV_LINKS.map(([key, href, label]) => `<li><a href="${href}" class="nav-link"${key === page ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}
            <li class="nav-menu-contact"><a href="kontak.html" class="nav-link">Kontak</a></li>
          </ul>
        </nav>
        <div class="nav-actions">
          <a href="produk.html#perencana-sistem" class="nav-search" aria-label="Rencanakan sistem CCTV">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          </a>
          <a href="kontak.html" class="nav-contact"${page === "kontak" ? ' aria-current="page"' : ""}>Kontak</a>
          <a href="kontak.html" data-wa-link="general" class="btn btn--navy btn--sm">Konsultasi</a>
        </div>
      </div>`;

    footer.innerHTML = `
      <div class="footer-bg-media" aria-hidden="true">
        <video data-src="assets/videos/cctv-footer.mp4" poster="assets/images/hero/poster-footer.jpg" muted loop playsinline preload="none"></video>
      </div>
      <svg class="footer-lens" viewBox="0 0 320 320" fill="none" aria-hidden="true">
        <circle cx="160" cy="160" r="154" stroke="#8FDDF0" stroke-width="1" stroke-dasharray="6 10"/>
        <circle cx="160" cy="160" r="118" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.6"/>
        <circle cx="160" cy="160" r="76" stroke="#00A6C7" stroke-width="1.2" stroke-dasharray="2 8"/>
        <path d="M160 6v24M160 290v24M6 160h24M290 160h24" stroke="#8FDDF0" stroke-width="1"/>
      </svg>
      <div class="footer-watermark" aria-hidden="true">SOLUSI CCTV</div>
      <div class="container">
        <div class="footer-status-bar">
          <span class="footer-signal"><span class="footer-signal-dot" aria-hidden="true"></span>SOLUSI-CCTV.COM &middot; INTEGRATED SURVEILLANCE</span>
          <span>KONSULTASI &amp; INSTALASI &middot; INDONESIA</span>
        </div>
        <div class="footer-grid">
          <div>
            ${brandHTML}
            <p class="muted" style="margin-top: 0.75rem; color: #9FB1C5; max-width: 28ch;">Perencanaan, instalasi, dan pemeliharaan sistem keamanan CCTV terintegrasi.</p>
          </div>
          <div>
            <h2>Solusi &amp; Layanan</h2>
            <ul class="footer-links">
              <li><a href="produk.html#perencana-sistem">Perencana Sistem</a></li>
              <li><a href="produk.html#skenario">Solusi per Lokasi</a></li>
              <li><a href="produk.html#tipe-sistem">Tipe Perangkat</a></li>
              <li><a href="layanan.html">Jasa Instalasi &amp; Maintenance</a></li>
            </ul>
          </div>
          <div>
            <h2>Perusahaan</h2>
            <ul class="footer-links">
              <li><a href="tentang-kami.html">Tentang Kami</a></li>
              <li><a href="artikel.html">Artikel</a></li>
              <li><a href="kontak.html">Kontak</a></li>
              <li><a href="kebijakan-privasi.html">Kebijakan Privasi</a></li>
            </ul>
          </div>
          <div>
            <h2>Hubungi Kami</h2>
            <ul class="footer-contact">
              <li>WhatsApp: <a href="kontak.html" data-wa-link="general" data-company-wa-display style="color: #8FDDF0;"></a></li>
              <li>Email: <a data-company-email></a></li>
              <li data-company-address></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; <span data-year></span> Solusi CCTV (solusi-cctv.com)</span>
          <span data-company-hours></span>
        </div>
      </div>`;
  }

  function initNavigation() {
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.querySelector(".nav-menu");
    const setOpen = (open) => {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function hydrateCompanyConfig() {
    if (typeof COMPANY_CONFIG === "undefined") return;

    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      const type = el.getAttribute("data-wa-link") || "general";
      const param = el.getAttribute("data-wa-param") || "";
      let message = WA_TEMPLATES.general;
      if (type === "product" && param) message = WA_TEMPLATES.product(param);
      else if (type === "service" && param) message = WA_TEMPLATES.service(param);
      else if (type === "quote") message = WA_TEMPLATES.quote;

      el.setAttribute("href", buildWhatsAppUrl(message));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    document.querySelectorAll("[data-company-email]").forEach((el) => {
      el.textContent = COMPANY_CONFIG.email;
      if (el.tagName === "A") el.setAttribute("href", `mailto:${COMPANY_CONFIG.email}`);
    });

    document.querySelectorAll("[data-company-address]").forEach((el) => {
      el.textContent = COMPANY_CONFIG.address;
    });

    document.querySelectorAll("[data-company-hours]").forEach((el) => {
      el.textContent = COMPANY_CONFIG.operatingHours;
    });

    document.querySelectorAll("[data-company-wa-display]").forEach((el) => {
      el.textContent = COMPANY_CONFIG.whatsappDisplay;
    });

    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function initFloatingWhatsApp() {
    if (typeof COMPANY_CONFIG === "undefined" || document.querySelector(".wa-float")) return;
    const btn = document.createElement("a");
    btn.className = "wa-float";
    btn.href = buildWhatsAppUrl(WA_TEMPLATES.general);
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
    btn.setAttribute("aria-label", "Konsultasi via WhatsApp");
    btn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
      </svg>
      <span>Konsultasi WhatsApp</span>
    `;
    document.body.appendChild(btn);
  }

  const toWebp = (p) => p.replace(/\.(jpe?g|png)$/i, ".webp");
  const picHTML = (src, alt, w, h, attrs = 'loading="lazy" decoding="async"') =>
    `<picture><source srcset="${toWebp(src)}" type="image/webp"><img src="${src}" alt="${alt}" width="${w}" height="${h}" ${attrs}></picture>`;

  function initArticlesPage() {
    const grid = document.getElementById("articles-grid");
    if (!grid) return;

    const searchInput = document.getElementById("article-search");
    const categorySelect = document.getElementById("article-category");
    const emptyState = document.getElementById("articles-empty");

    const render = () => {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const cat = categorySelect ? categorySelect.value : "all";

      const filtered = ARTICLES_DATA.filter((item) => {
        const matchCat = cat === "all" || item.category === cat;
        const matchQuery =
          !query ||
          item.title.toLowerCase().includes(query) ||
          item.summary.toLowerCase().includes(query);
        return matchCat && matchQuery;
      });

      if (!filtered.length) {
        grid.innerHTML = "";
        if (emptyState) emptyState.hidden = false;
        return;
      }

      if (emptyState) emptyState.hidden = true;
      grid.innerHTML = filtered
        .map(
          (item) => `
        <article class="article-card">
          <a href="detail-artikel.html?slug=${encodeURIComponent(item.slug)}" class="article-card-media" tabindex="-1" aria-hidden="true">
            ${picHTML(item.image, "", 1200, 750)}
          </a>
          <div class="article-card-body">
            <p class="article-meta">${item.category} &middot; ${item.date}</p>
            <h2><a href="detail-artikel.html?slug=${encodeURIComponent(item.slug)}" class="link">${item.title}</a></h2>
            <p class="article-excerpt">${item.summary}</p>
          </div>
        </article>`
        )
        .join("");
    };

    if (searchInput) searchInput.addEventListener("input", render);
    if (categorySelect) categorySelect.addEventListener("change", render);
    render();
  }

  function initArticleDetailPage() {
    const container = document.getElementById("article-detail-container");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const article = ARTICLES_DATA.find((a) => a.slug === slug) || ARTICLES_DATA[0];

    document.title = `${article.title} | Solusi CCTV`;

    const related = ARTICLES_DATA.filter((a) => a.slug !== article.slug).slice(0, 3);

    container.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Beranda</a>
        <span aria-hidden="true">/</span>
        <a href="artikel.html">Artikel</a>
        <span aria-hidden="true">/</span>
        <span>${article.title}</span>
      </nav>
      <article class="article-body stack">
        <p class="article-meta">${article.category}, ${article.date}${article.isDraft ? " (contoh artikel / draft)" : ""}</p>
        <h1>${article.title}</h1>
        ${picHTML(article.image, article.title, 1200, 750, 'fetchpriority="high" decoding="async"')}
        ${article.content.map((p) => `<p>${p}</p>`).join("")}
        <div class="notice">
          <strong>Butuh rekomendasi sistem CCTV?</strong> Konsultasikan kebutuhan lokasi Anda bersama tim Solusi CCTV.
          <div class="actions" style="margin-top: 0.75rem">
            <a href="${buildWhatsAppUrl(WA_TEMPLATES.general)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Konsultasi via WhatsApp</a>
          </div>
        </div>
      </article>
      <section class="detail-section">
        <h2 class="title--sub">Artikel Lainnya</h2>
        <div class="article-grid">
          ${related
            .map(
              (item) => `
            <article class="article-card">
              <a href="detail-artikel.html?slug=${encodeURIComponent(item.slug)}" class="article-card-media" tabindex="-1" aria-hidden="true">
                ${picHTML(item.image, "", 1200, 750)}
              </a>
              <div class="article-card-body">
                <p class="article-meta">${item.category}</p>
                <h3><a href="detail-artikel.html?slug=${encodeURIComponent(item.slug)}" class="link">${item.title}</a></h3>
                <p class="article-excerpt">${item.summary}</p>
              </div>
            </article>`
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function initMotion() {
    const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll("main > section:not(.hero):not(.home-hero), .service-row, .band");
    if (!targets.length) return;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    targets.forEach((el) => {
      el.setAttribute("data-reveal", "");
      observer.observe(el);
    });
  }

  function initCctvMedia() {
    const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const videos = document.querySelectorAll("video.cctv-video, video.band-video, .footer-bg-media video");

    videos.forEach((vid) => {
      const markReady = () => vid.classList.add("is-ready");
      if (vid.readyState >= 2) markReady();
      vid.addEventListener("loadeddata", markReady, { once: true });
      vid.addEventListener("canplay", markReady, { once: true });

      if (prefersReduced) {
        vid.pause();
        vid.removeAttribute("autoplay");
      }
    });

    if (!prefersReduced && videos.length && "IntersectionObserver" in window) {
      const vidObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const vid = entry.target;
            if (entry.isIntersecting) {
              if (vid.dataset.src && !vid.getAttribute("src")) {
                vid.src = vid.dataset.src;
                vid.load();
              }
              vid.play().catch(() => {});
            } else if (!vid.paused) {
              vid.pause();
            }
          });
        },
        { rootMargin: "200px 0px", threshold: 0.05 }
      );
      videos.forEach((vid) => vidObs.observe(vid));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderLayout();
    initNavigation();
    hydrateCompanyConfig();
    initFloatingWhatsApp();
    initArticlesPage();
    initArticleDetailPage();
    initMotion();
    initCctvMedia();
  });
})();

