/**
 * Solusi CCTV: perencana kebutuhan multi-langkah (produk.html).
 * Logika rekomendasi (getRecommendedSystem) dan template WhatsApp dipertahankan dari versi sebelumnya.
 */
(function () {
  "use strict";

  const SOLUTIONS = {
    rumah: "Rumah & Ruko",
    perkantoran: "Perkantoran",
    retail: "Retail & Toko",
    gudang: "Gudang & Logistik",
    gedung: "Gedung Komersial",
    industri: "Industri & Pabrik"
  };

  // Titik pantau yang umumnya diprioritaskan per jenis lokasi
  const FOCUS = {
    rumah: [["Pagar & garasi", "Kamera outdoor IP67 dengan night vision."], ["Teras & interior", "Kamera dome ringkas atau wireless."], ["Perekaman", "DVR 4–8 channel dengan live view di HP."]],
    perkantoran: [["Lobi & akses", "IP camera True WDR agar tidak silau."], ["Koridor & ruang kerja", "Kamera dome rapi di plafon."], ["Server & arsip", "NVR PoE multi-channel."]],
    retail: [["Meja kasir", "Kamera Full HD dengan sudut terarah."], ["Etalase & pintu", "Lensa lebar untuk rak dan akses masuk."], ["Pantauan cabang", "Satu aplikasi HP untuk beberapa lokasi."]],
    gudang: [["Area bongkar muat", "Bullet outdoor dengan IR jarak jauh."], ["Lorong rak", "IP camera PoE satu kabel LAN."], ["Arsip panjang", "NVR 2-bay harddisk untuk perekaman 24/7."]],
    gedung: [["Lobi & lift", "IP camera PoE terintegrasi jaringan."], ["Area parkir", "Outdoor IP67 dan PTZ untuk area luas."], ["Ruang kontrol", "NVR 16+ channel dengan output 4K."]],
    industri: [["Gerbang & perimeter", "PTZ zoom optik dengan IR jarak jauh."], ["Area produksi", "Casing logam IP67 tahan debu."], ["Pemeliharaan", "Maintenance berkala agar tidak ada downtime panjang."]]
  };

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
        detail: "Penarikan kabel jaringan terpusat, kamera outdoor IP67 atau PTZ untuk area luas, dan retensi rekaman panjang."
      };
    }
    if (location === "perkantoran" || location === "gudang" || points.includes("5–8")) {
      return {
        system: "Sistem IP Camera PoE / Analog HD 8 Channel + Akses HP",
        detail: "Kombinasi kamera dome indoor dan bullet outdoor dengan kapasitas penyimpanan disesuaikan durasi arsip."
      };
    }
    return {
      system: "Paket Kamera Indoor/Outdoor 4 Channel + Integrasi Smartphone",
      detail: "Kombinasi kamera teras/pagar tahan cuaca dan kamera dalam ruangan yang langsung terhubung ke aplikasi HP."
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("wiz-form");
    if (!form) return;

    const panels = [...form.querySelectorAll(".wiz-panel")];
    const stepsEl = document.getElementById("wiz-steps");
    const bar = document.getElementById("wiz-bar");
    const sum = document.getElementById("wiz-sum");
    const result = document.getElementById("wiz-result");
    const back = document.getElementById("wiz-back");
    const next = document.getElementById("wiz-next");
    const nav = document.getElementById("wiz-nav");
    const wizard = document.getElementById("wizard");

    const LABELS = ["Lokasi", "Kamera", "Layanan", "Ringkasan"];
    const state = { location: "", points: "", need: "" };
    let step = 1;
    let reached = 1; // langkah tertinggi yang sudah dicapai

    const checkedLabel = (name) => {
      const input = form.querySelector(`input[name="${name}"]:checked`);
      if (!input) return "";
      const lbl = input.closest("label").querySelector(".lbl, b");
      return lbl ? lbl.textContent.trim() : input.value;
    };

    function readState() {
      ["location", "points", "need"].forEach((k) => {
        const input = form.querySelector(`input[name="${k}"]:checked`);
        state[k] = input ? input.value : "";
      });
    }

    function renderSummary() {
      const rows = [
        ["Lokasi", state.location ? SOLUTIONS[state.location] : ""],
        ["Jumlah titik kamera", checkedLabel("points") ? checkedLabel("points") : ""],
        ["Layanan", checkedLabel("need")]
      ];
      sum.innerHTML = rows
        .map(([k, v]) => `<div><dt>${k}</dt><dd class="${v ? "" : "is-empty"}">${v || "Belum dipilih"}</dd></div>`)
        .join("");
    }

    function renderSteps() {
      stepsEl.innerHTML = LABELS.map((label, i) => {
        const n = i + 1;
        const cls = n === step ? "is-current" : n < step ? "is-done" : "";
        const num = n < step ? "&#10003;" : n;
        const inner = `<span class="n">${num}</span><span class="t">${label}</span>`;
        const canJump = n < step;
        return `<li class="${cls}"${n === step ? ' aria-current="step"' : ""}>${canJump ? `<button type="button" data-goto="${n}" aria-label="Kembali ke langkah ${n}: ${label}">${inner}</button>` : inner}</li>`;
      }).join("");
      bar.style.width = `${(step / LABELS.length) * 100}%`;
    }

    function renderResult() {
      const rec = getRecommendedSystem(state);
      const locLabel = SOLUTIONS[state.location];
      const need = checkedLabel("need");
      const needValue = state.need;
      const pointsLabel = state.points;
      const waUrl = buildWhatsAppUrl(
        WA_TEMPLATES.planner({ location: locLabel, points: pointsLabel, need: needValue, system: rec.system })
      );
      const check = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
      result.innerHTML = `
        <span class="tag">Rekomendasi awal</span>
        <h3 id="h-wiz-result" tabindex="-1">${rec.system}</h3>
        <p>${rec.detail} Termasuk konsultasi teknis, survei bila diperlukan, instalasi rapi, dan integrasi HP.</p>
        <h4>Untuk ${locLabel}, biasanya kami prioritaskan</h4>
        <ul class="wiz-checklist">
          ${FOCUS[state.location].map(([head, desc]) => `<li><span><strong>${head}.</strong> ${desc}</span></li>`).join("")}
        </ul>
        <div class="wiz-disclaimer"><strong>Ini bukan penawaran.</strong> Rekomendasi dibuat dari tiga pilihan Anda saja. Jumlah kamera, jenis perangkat, dan biaya akhir ditentukan setelah konsultasi teknis dan survei lokasi.</div>
        <div class="actions">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--wa btn--lg">Kirim Ringkasan via WhatsApp</a>
          <button type="button" class="btn btn--outline btn--lg" data-goto="1">Ubah pilihan</button>
        </div>
        <p class="c-note" style="margin-top:0.875rem">Pesan WhatsApp akan berisi: ${locLabel}, ${pointsLabel.toLowerCase()}, ${need.toLowerCase()}, dan rekomendasi awal di atas.</p>`;
    }

    function show(n, { focus = true, scroll = true } = {}) {
      step = n;
      reached = Math.max(reached, n);
      panels.forEach((p) => {
        const on = Number(p.dataset.step) === n;
        p.hidden = !on;
        p.classList.toggle("is-entering", on);
      });
      if (n === 4) renderResult();
      back.hidden = n === 1;
      next.hidden = n === 4;
      next.firstChild.textContent = n === 3 ? "Lihat Rekomendasi " : "Lanjut ";
      nav.style.justifyContent = n === 4 ? "flex-start" : "space-between";
      renderSteps();
      renderSummary();
      msg.textContent = "";
      if (scroll) {
        const top = wizard.getBoundingClientRect().top + window.scrollY - 90;
        if (Math.abs(window.scrollY - top) > 40) window.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      }
      if (focus) {
        const target = n === 4 ? document.getElementById("h-wiz-result") : panels[n - 1].querySelector("legend");
        if (target) {
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }
      }
    }

    const msg = document.createElement("p");
    msg.className = "wiz-msg";
    msg.setAttribute("role", "alert");
    nav.after(msg);

    const keyFor = { 1: "location", 2: "points", 3: "need" };
    const errFor = { 1: "Pilih jenis lokasi untuk melanjutkan.", 2: "Pilih perkiraan jumlah titik kamera untuk melanjutkan.", 3: "Pilih layanan yang Anda butuhkan untuk melanjutkan." };

    next.addEventListener("click", () => {
      readState();
      if (!state[keyFor[step]]) {
        msg.textContent = errFor[step];
        return;
      }
      show(step + 1);
    });
    back.addEventListener("click", () => show(step - 1));
    form.addEventListener("submit", (e) => e.preventDefault());

    document.getElementById("wizard").addEventListener("click", (e) => {
      const go = e.target.closest("[data-goto]");
      if (go) show(Number(go.dataset.goto));
    });

    form.addEventListener("change", () => {
      readState();
      msg.textContent = "";
      renderSummary();
      if (step === 4) renderResult();
    });

    // Prefill dari tautan beranda: produk.html?solusi=rumah
    const initial = new URLSearchParams(location.search).get("solusi");
    if (initial && SOLUTIONS[initial]) {
      const input = form.querySelector(`input[name="location"][value="${initial}"]`);
      if (input) input.checked = true;
      readState();
      show(2, { focus: false, scroll: false });
      if (location.hash === "#perencana-sistem") wizard.scrollIntoView();
    } else {
      renderSteps();
      renderSummary();
    }
  });
})();
