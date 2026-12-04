/**
 * Solusi CCTV — Core UI, Navigation, Config Hydration & Articles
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

  function initNavigation() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.querySelector(".nav-menu");

    if (header) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menu.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.classList.contains("is-open")) {
          menu.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }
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

  function initScrollReveal() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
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
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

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
        <article class="card product-card">
          <div class="product-thumb">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span class="meta-tag">${item.category}</span>
              ${item.isDraft ? '<span class="meta-tag meta-tag--muted">&bull; Contoh Artikel</span>' : ""}
            </div>
            <h2 class="card-title">${item.title}</h2>
            <p class="card-text" style="margin-bottom: 0.75rem;">${item.summary}</p>
            <p style="font-size: 0.8125rem; color: var(--color-text-muted); margin-bottom: 1rem;">Dipublikasikan: ${item.date}</p>
            <div style="margin-top: auto;">
              <a href="detail-artikel.html?slug=${encodeURIComponent(item.slug)}" class="btn btn--outline btn--sm btn--block">Baca Selengkapnya</a>
            </div>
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
      <article style="max-width: 820px;">
        <div class="product-meta" style="margin-bottom: 1rem;">
          <span class="meta-tag">${article.category}</span>
          ${article.isDraft ? '<span class="meta-tag meta-tag--muted">&bull; Contoh Artikel / Draft Edukasi</span>' : ""}
          <span style="font-size: 0.875rem; color: var(--color-text-muted);">&bull; ${article.date}</span>
        </div>
        <h1 class="section-title" style="margin-bottom: 1.5rem;">${article.title}</h1>
        <div style="border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--color-border); margin-bottom: 2rem;">
          <img src="${article.image}" alt="${article.title}" style="width: 100%; aspect-ratio: 16/9; object-fit: cover;">
        </div>
        <div style="display: flex; flex-direction: column; gap: 1.125rem; font-size: 1.0625rem;">
          ${article.content.map((p) => `<p>${p}</p>`).join("")}
        </div>
        <div class="info-notice" style="margin-top: 2.5rem;">
          <strong>Butuh rekomendasi sistem CCTV?</strong> Konsultasikan kebutuhan lokasi Anda bersama tim Solusi CCTV untuk mendapatkan saran perangkat dan estimasi instalasi yang tepat.
          <div style="margin-top: 0.875rem;">
            <a href="${buildWhatsAppUrl(WA_TEMPLATES.general)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Konsultasi Sekarang</a>
          </div>
        </div>
      </article>
      <section style="margin-top: 4rem; padding-top: 3rem; border-top: 1px solid var(--color-border);">
        <h2 class="section-title" style="font-size: 1.5rem; margin-bottom: 1.5rem;">Artikel Lainnya</h2>
        <div class="grid grid--3">
          ${related
            .map(
              (item) => `
            <article class="product-card" style="padding: 1.25rem;">
              <div class="product-meta"><span class="meta-tag">${item.category}</span></div>
              <h3 class="card-title">${item.title}</h3>
              <p class="card-text" style="margin-bottom: 1rem;">${item.summary}</p>
              <a href="detail-artikel.html?slug=${encodeURIComponent(item.slug)}" class="btn btn--outline btn--sm" style="margin-top: auto;">Baca Selengkapnya</a>
            </article>`
            )
            .join("")}
        </div>
      </section>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    hydrateCompanyConfig();
    initFloatingWhatsApp();
    initScrollReveal();
    initArticlesPage();
    initArticleDetailPage();
  });
})();

