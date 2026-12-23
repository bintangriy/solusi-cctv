import { buildClientWhatsAppUrl, trackGenerateLead } from './analytics';

function initContactForm(): void {
  const form = document.getElementById('consultation-form') as HTMLFormElement | null;
  if (!form) return;

  const statusBox = document.getElementById('form-status');

  function setError(fieldId: string, message: string): void {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}-error`);
    if (input) input.classList.toggle('is-invalid', Boolean(message));
    if (errorEl) errorEl.textContent = message || '';
  }

  function clearAllErrors(): void {
    form!.querySelectorAll('.field-control').forEach((el) => el.classList.remove('is-invalid'));
    form!.querySelectorAll('.form-error').forEach((el) => {
      el.textContent = '';
    });
  }

  const getValue = (id: string) => (document.getElementById(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null)?.value.trim() || '';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearAllErrors();

    const nama = getValue('nama');
    const whatsapp = getValue('whatsapp');
    const email = getValue('email');
    const kebutuhan = getValue('kebutuhan');
    const lokasi = getValue('lokasi');
    const jumlahKamera = getValue('jumlah-kamera');
    const jenisLokasi = getValue('jenis-lokasi');
    const pesan = getValue('pesan');

    let valid = true;

    if (nama.length < 2) {
      setError('nama', 'Nama lengkap wajib diisi minimal 2 karakter.');
      valid = false;
    }

    const phoneDigits = whatsapp.replace(/[^0-9]/g, '');
    if (phoneDigits.length < 9 || phoneDigits.length > 15) {
      setError('whatsapp', 'Masukkan nomor WhatsApp yang valid (9–15 digit).');
      valid = false;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('email', 'Format email tidak valid.');
      valid = false;
    }

    if (!kebutuhan) {
      setError('kebutuhan', 'Pilih jenis kebutuhan Anda.');
      valid = false;
    }

    if (lokasi.length < 3) {
      setError('lokasi', 'Lokasi pemasangan wajib diisi.');
      valid = false;
    }

    if (!jumlahKamera || Number(jumlahKamera) < 1) {
      setError('jumlah-kamera', 'Masukkan estimasi jumlah kamera minimal 1.');
      valid = false;
    }

    if (!jenisLokasi) {
      setError('jenis-lokasi', 'Pilih jenis lokasi pemasangan.');
      valid = false;
    }

    if (!valid) {
      const first = form!.querySelector<HTMLElement>('.is-invalid');
      const extra = first?.closest('details');
      if (extra) extra.open = true;
      first?.focus();
      if (statusBox) {
        statusBox.className = 'c-form-error';
        statusBox.hidden = false;
        statusBox.textContent = 'Mohon lengkapi kolom wajib yang ditandai sebelum mengirim.';
      }
      return;
    }

    const lines = [
      'Halo Solusi CCTV, saya ingin mengajukan permintaan konsultasi:',
      '',
      `- Nama Lengkap: ${nama}`,
      `- Nomor WhatsApp: ${whatsapp}`,
      email ? `- Email: ${email}` : null,
      `- Jenis Kebutuhan: ${kebutuhan}`,
      `- Jenis Lokasi: ${jenisLokasi}`,
      `- Lokasi Pemasangan: ${lokasi}`,
      `- Estimasi Jumlah Kamera: ${jumlahKamera} unit`,
      pesan ? `- Pesan Tambahan: ${pesan}` : null,
    ].filter(Boolean);

    const waUrl = buildClientWhatsAppUrl(lines.join('\n'));
    trackGenerateLead('consultation_form', `${kebutuhan} | ${jenisLokasi}`);

    if (statusBox) {
      statusBox.className = 'c-success';
      statusBox.hidden = false;
      statusBox.textContent = '';

      const p = document.createElement('p');
      p.append('Validasi berhasil. Anda akan diarahkan ke WhatsApp tim Solusi CCTV. Jika jendela tidak terbuka otomatis, ');
      const link = document.createElement('a');
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'link';
      link.textContent = 'klik di sini untuk membuka WhatsApp';
      p.append(link, '.');
      statusBox.appendChild(p);
    }

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
}

initContactForm();

