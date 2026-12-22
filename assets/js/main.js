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

  // Header, footer, dan CTA didefinisikan sekali di sini untuk semua halaman
  const NAV_LINKS = [
    ["beranda", "index.html", "Beranda"],
    ["produk", "produk.html", "Rencanakan CCTV"],
    ["layanan", "layanan.html", "Layanan"],
    ["tentang", "tentang-kami.html", "Tentang Kami"],
    ["artikel", "artikel.html", "Artikel"],
    ["kontak", "kontak.html", "Kontak"]
  ];

  const brandHTML = `<a href="index.html" class="brand"><img src="assets/images/logo/logo.svg" alt="" width="34" height="34"><span>Solusi CCTV</span></a>`;

  const WA_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`;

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
          </ul>
        </nav>
        <div class="nav-actions">
          <a href="kontak.html" data-wa-link="general" class="btn btn--wa btn--sm"><span>Konsultasi<span class="long"> via WhatsApp</span></span></a>
        </div>
      </div>`;

    footer.innerHTML = `
      <div class="container">
        <div class="f-grid">
          <div>
            ${brandHTML}
            <p class="f-about">Konsultasi, perencanaan, instalasi, dan perawatan sistem CCTV untuk rumah, kantor, toko, gudang, dan industri.</p>
            <a href="kontak.html" data-wa-link="general" class="btn btn--wa">Konsultasi via WhatsApp</a>
          </div>
          <div>
            <h2>Layanan</h2>
            <ul class="f-links">
              <li><a href="produk.html#perencana-sistem">Rencanakan Kebutuhan CCTV</a></li>
              <li><a href="layanan.html#survey">Survei &amp; Konsultasi</a></li>
              <li><a href="layanan.html#instalasi">Instalasi CCTV</a></li>
              <li><a href="layanan.html#maintenance">Maintenance &amp; Perbaikan</a></li>
              <li><a href="layanan.html#upgrade">Upgrade Sistem Lama</a></li>
            </ul>
          </div>
          <div>
            <h2>Perusahaan</h2>
            <ul class="f-links">
              <li><a href="tentang-kami.html">Tentang Kami</a></li>
              <li><a href="artikel.html">Artikel</a></li>
              <li><a href="kontak.html">Kontak</a></li>
              <li><a href="kebijakan-privasi.html">Kebijakan Privasi</a></li>
            </ul>
          </div>
          <div>
            <h2>Hubungi Kami</h2>
            <ul class="f-contact">
              <li><b>WhatsApp</b><a href="kontak.html" data-wa-link="general" data-company-wa-display></a></li>
              <li><b>Email</b><a data-company-email></a></li>
              <li><b>Alamat</b><span data-company-address></span></li>
              <li><b>Jam operasional</b><span data-company-hours></span></li>
            </ul>
          </div>
        </div>
        <div class="f-bottom">
          <span>&copy; <span data-year></span> Solusi CCTV (solusi-cctv.com)</span>
          <span>Konsultasi &amp; instalasi CCTV profesional</span>
        </div>
      </div>`;
  }

  // CTA bersama: konten per halaman, tampilan seragam
  const CTA_VARIANTS = {
    home: {
      eyebrow: "Mulai dari percakapan singkat",
      title: "Ceritakan bangunan Anda. Kami bantu merencanakan sistemnya.",
      text: "Sampaikan jenis lokasi dan kebutuhan pengawasan. Tim teknis akan membantu menentukan langkah berikutnya, termasuk jadwal survei.",
      wa: () => WA_TEMPLATES.quote,
      cta: "Konsultasi via WhatsApp",
      alt: ["Rencanakan Kebutuhan", "produk.html#perencana-sistem"],
      video: "assets/videos/cctv-cta-home.mp4",
      poster: "assets/images/hero/poster-cta-home"
    },
    planner: {
      eyebrow: "Siap melangkah",
      title: "Bahas hasil rencana Anda langsung dengan tim teknis.",
      text: "Rekomendasi awal perlu dipastikan lewat konsultasi dan survei lokasi sebelum menjadi penawaran.",
      wa: () => WA_TEMPLATES.quote,
      cta: "Konsultasi via WhatsApp",
      alt: ["Isi Form Konsultasi", "kontak.html"],
      video: "assets/videos/cctv-cta-produk.mp4",
      poster: "assets/images/hero/poster-cta-produk"
    },
    services: {
      eyebrow: "Survei, instalasi, perawatan",
      title: "Butuh teknisi untuk survei atau instalasi?",
      text: "Ceritakan kondisi bangunan atau kendala sistem CCTV Anda. Kami bantu arahkan layanan yang paling sesuai.",
      wa: () => WA_TEMPLATES.service("Survei dan Instalasi CCTV"),
      cta: "Jadwalkan via WhatsApp",
      alt: ["Rencanakan Kebutuhan", "produk.html#perencana-sistem"],
      image: "assets/images/hero/cta-layanan"
    },
    tentang: {
      eyebrow: "Konsultasi aktif",
      title: "Siap merencanakan sistem keamanan bangunan Anda?",
      text: "Diskusikan pemasangan baru atau pembaruan sistem CCTV bersama tim teknis kami.",
      wa: () => WA_TEMPLATES.general,
      cta: "Konsultasi via WhatsApp",
      alt: ["Isi Form Konsultasi", "kontak.html"],
      video: "assets/videos/cctv-cta-tentang.mp4",
      poster: "assets/images/hero/poster-cta-tentang"
    },
    artikel: {
      eyebrow: "Konsultasi teknis",
      title: "Masih ragu menentukan spesifikasi CCTV?",
      text: "Tim kami siap membantu memetakan titik kamera dan kapasitas penyimpanan yang paling efisien untuk properti Anda.",
      wa: () => WA_TEMPLATES.general,
      cta: "Tanya Tim Teknis",
      alt: ["Buka Perencana Sistem", "produk.html#perencana-sistem"],
      image: "assets/images/hero/cta-artikel"
    }
  };

  function renderCTAs() {
    document.querySelectorAll("[data-cta]").forEach((el) => {
      const v = CTA_VARIANTS[el.dataset.cta];
      if (!v) return;
      const media = v.video
        ? `<video class="band-video" data-src="${v.video}" poster="${v.poster}.jpg" muted loop playsinline preload="none" aria-hidden="true"></video>`
        : `<picture><source srcset="${v.image}.webp" type="image/webp"><img class="band-bg" src="${v.image}.jpg" alt="" width="1400" height="787" loading="lazy" decoding="async" aria-hidden="true"></picture>`;
      el.classList.add("band");
      el.classList.remove("c-cta");
      el.innerHTML = `
        ${media}
        <div class="container">
          <div class="band-copy">
            <h2>${v.title}</h2>
            <p>${v.text}</p>
          </div>
          <div class="actions">
            <a href="${buildWhatsAppUrl(v.wa())}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">${v.cta} <span class="btn-arrow" aria-hidden="true">&rarr;</span></a>
            <a href="${v.alt[1]}" class="btn btn--light">${v.alt[0]}</a>
          </div>
        </div>`;
    });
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
      else if (type === "scenario" && param) message = WA_TEMPLATES.scenario(param);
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

  function renderTestimonials() {
    const box = document.getElementById("testimonials");
    if (!box || typeof COMPANY_CONFIG === "undefined") return;
    const list = (COMPANY_CONFIG.testimonials || []).filter((t) => t && t.quote && t.name);
    if (!list.length) return;
    const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    box.innerHTML = list
      .map((t) => `<blockquote class="c-quote"><p>&ldquo;${esc(t.quote)}&rdquo;</p><footer>${esc(t.name)}${t.location ? `, ${esc(t.location)}` : ""}</footer></blockquote>`)
      .join("");
    box.hidden = false;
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
      <span>Chat Konsultasi</span>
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

  function initSeoEnvironment() {
    const host = window.location.hostname;
    const isProd = host === "solusi-cctv.com" || host === "www.solusi-cctv.com";

    // Staging / preview environment harus noindex; produksi tetap indexable.
    if (!isProd && !document.querySelector('meta[name="robots"]')) {
      const meta = document.createElement("meta");
      meta.name = "robots";
      meta.content = "noindex, nofollow";
      document.head.appendChild(meta);
    }

    // Muat GA4 gtag.js secara otomatis jika ga4MeasurementId sudah diisi di config.js.
    const gaId = typeof COMPANY_CONFIG !== "undefined" ? String(COMPANY_CONFIG.ga4MeasurementId || "").trim() : "";
    if (gaId && !window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", gaId);
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(s);
    }
  }

  function initLeadTracking() {
    if (typeof trackGenerateLead !== "function") return;
    document.addEventListener("click", (event) => {
      const link = event.target.closest('a[data-wa-link], a.wa-float, a[href*="wa.me/"]');
      if (!link) return;
      const type = link.getAttribute("data-wa-link") || (link.classList.contains("wa-float") ? "floating_wa" : "whatsapp");
      const param = link.getAttribute("data-wa-param") || "";
      trackGenerateLead("whatsapp_click", param ? `${type}:${param}` : type);
    });
  }

  function initArticleDetailPage() {
    const container = document.getElementById("article-detail-container");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const article = ARTICLES_DATA.find((a) => a.slug === slug) || ARTICLES_DATA[0];

    document.title = `${article.title} | Solusi CCTV`;
    const canonical = document.querySelector('link[rel="canonical"]');
    const articleUrl = `https://solusi-cctv.com/detail-artikel.html?slug=${encodeURIComponent(article.slug)}`;
    if (canonical) canonical.href = articleUrl;

    const ldScript = document.createElement("script");
    ldScript.type = "application/ld+json";
    ldScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.summary,
      image: `https://solusi-cctv.com/${article.image}`,
      url: articleUrl,
      publisher: { "@type": "Organization", name: "Solusi CCTV", url: "https://solusi-cctv.com/" }
    });
    document.head.appendChild(ldScript);

    const related = ARTICLES_DATA.filter((a) => a.slug !== article.slug).slice(0, 3);

    container.innerHTML = `
      <article class="article-body stack">
        <p class="article-meta">${article.category}, ${article.date}${article.isDraft ? " (contoh artikel / draft)" : ""}</p>
        <h1>${article.title}</h1>
        ${picHTML(article.image, article.title, 1200, 750, 'fetchpriority="high" decoding="async"')}
        ${article.content.map((p) => `<p>${p}</p>`).join("")}
        <div class="article-cta-plain">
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
    const targets = document.querySelectorAll("main > section:not(.c-hero):not(.c-pagehead), .c-svc, .band, .c-areas > *, .c-steps > *");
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
    const videos = document.querySelectorAll("video.cctv-video, video.band-video");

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
    initSeoEnvironment();
    renderLayout();
    renderCTAs();
    initNavigation();
    hydrateCompanyConfig();
    renderTestimonials();
    initFloatingWhatsApp();
    initLeadTracking();
    initArticlesPage();
    initArticleDetailPage();
    initMotion();
    initCctvMedia();
  });
})();

