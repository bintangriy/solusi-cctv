/**
 * Solusi CCTV: Validasi Formulir Konsultasi & Integrasi WhatsApp (contact.js)
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("consultation-form");
    if (!form) return;

    const statusBox = document.getElementById("form-status");

    function setError(fieldId, message) {
      const input = document.getElementById(fieldId);
      const errorEl = document.getElementById(`${fieldId}-error`);
      if (input) input.classList.toggle("is-invalid", Boolean(message));
      if (errorEl) errorEl.textContent = message || "";
    }

    function clearAllErrors() {
      form.querySelectorAll(".field-control").forEach((el) => el.classList.remove("is-invalid"));
      form.querySelectorAll(".form-error").forEach((el) => (el.textContent = ""));
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearAllErrors();

      const nama = document.getElementById("nama").value.trim();
      const whatsapp = document.getElementById("whatsapp").value.trim();
      const email = document.getElementById("email").value.trim();
      const kebutuhan = document.getElementById("kebutuhan").value;
      const lokasi = document.getElementById("lokasi").value.trim();
      const jumlahKamera = document.getElementById("jumlah-kamera").value.trim();
      const jenisLokasi = document.getElementById("jenis-lokasi").value;
      const pesan = document.getElementById("pesan").value.trim();

      let valid = true;

      if (nama.length < 2) {
        setError("nama", "Nama lengkap wajib diisi minimal 2 karakter.");
        valid = false;
      }

      const phoneDigits = whatsapp.replace(/[^0-9]/g, "");
      if (phoneDigits.length < 9 || phoneDigits.length > 15) {
        setError("whatsapp", "Masukkan nomor WhatsApp yang valid (9–15 digit).");
        valid = false;
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("email", "Format email tidak valid.");
        valid = false;
      }

      if (!kebutuhan) {
        setError("kebutuhan", "Pilih jenis kebutuhan Anda.");
        valid = false;
      }

      if (lokasi.length < 3) {
        setError("lokasi", "Lokasi pemasangan wajib diisi.");
        valid = false;
      }

      if (!jumlahKamera || Number(jumlahKamera) < 1) {
        setError("jumlah-kamera", "Masukkan estimasi jumlah kamera minimal 1.");
        valid = false;
      }

      if (!jenisLokasi) {
        setError("jenis-lokasi", "Pilih jenis lokasi pemasangan.");
        valid = false;
      }

      if (!valid) {
        if (statusBox) {
          statusBox.className = "c-form-error";
          statusBox.hidden = false;
          statusBox.textContent = "Mohon lengkapi kolom wajib yang ditandai sebelum mengirim.";
        }
        return;
      }

      const lines = [
        "Halo Solusi CCTV, saya ingin mengajukan permintaan konsultasi:",
        "",
        `- Nama Lengkap: ${nama}`,
        `- Nomor WhatsApp: ${whatsapp}`,
        email ? `- Email: ${email}` : null,
        `- Jenis Kebutuhan: ${kebutuhan}`,
        `- Jenis Lokasi: ${jenisLokasi}`,
        `- Lokasi Pemasangan: ${lokasi}`,
        `- Estimasi Jumlah Kamera: ${jumlahKamera} unit`,
        pesan ? `- Pesan Tambahan: ${pesan}` : null
      ].filter(Boolean);

      const waUrl = buildWhatsAppUrl(lines.join("\n"));

      if (typeof trackGenerateLead === "function") {
        trackGenerateLead("consultation_form", `${kebutuhan} | ${jenisLokasi}`);
      }

      if (statusBox) {
        statusBox.className = "c-success";
        statusBox.hidden = false;
        statusBox.innerHTML = `<p>Validasi berhasil. Anda akan diarahkan ke WhatsApp tim Solusi CCTV. Jika jendela tidak terbuka otomatis, <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="link">klik di sini untuk membuka WhatsApp</a>.</p>`;
      }

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  });
})();

