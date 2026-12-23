import { WA_TEMPLATES } from '../data/config';
import { PLANNER_FOCUS, SOLUTIONS, getRecommendedSystem, type SolutionKey } from '../data/products';
import { buildClientWhatsAppUrl } from './analytics';

function initPlanner(): void {
  const form = document.getElementById('wiz-form') as HTMLFormElement | null;
  const stepsEl = document.getElementById('wiz-steps');
  const bar = document.getElementById('wiz-bar');
  const sum = document.getElementById('wiz-sum');
  const result = document.getElementById('wiz-result');
  const back = document.getElementById('wiz-back') as HTMLButtonElement | null;
  const next = document.getElementById('wiz-next') as HTMLButtonElement | null;
  const nav = document.getElementById('wiz-nav');
  const wizard = document.getElementById('wizard');

  if (!form || !stepsEl || !bar || !sum || !result || !back || !next || !nav || !wizard) return;

  const panels = [...form.querySelectorAll<HTMLElement>('.wiz-panel')];
  const LABELS = ['Lokasi', 'Kamera', 'Layanan', 'Ringkasan'];
  const state: { location: SolutionKey | ''; points: string; need: string } = {
    location: '',
    points: '',
    need: '',
  };
  let step = 1;

  const escapeHtml = (value: string) =>
    value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char] || char));

  const checkedLabel = (name: string): string => {
    const input = form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`);
    if (!input) return '';
    const lbl = input.closest('label')?.querySelector('.lbl, b');
    return lbl?.textContent?.trim() || input.value;
  };

  function readState(): void {
    const locInput = form!.querySelector<HTMLInputElement>('input[name="location"]:checked');
    const ptsInput = form!.querySelector<HTMLInputElement>('input[name="points"]:checked');
    const needInput = form!.querySelector<HTMLInputElement>('input[name="need"]:checked');

    state.location = (locInput?.value as SolutionKey) || '';
    state.points = ptsInput?.value || '';
    state.need = needInput?.value || '';
  }

  function renderSummary(): void {
    const rows: Array<[string, string]> = [
      ['Lokasi', state.location ? SOLUTIONS[state.location] : ''],
      ['Jumlah titik kamera', checkedLabel('points')],
      ['Layanan', checkedLabel('need')],
    ];
    sum!.innerHTML = rows
      .map(
        ([k, v]) =>
          `<div><dt>${escapeHtml(k)}</dt><dd class="${v ? '' : 'is-empty'}">${escapeHtml(v || 'Belum dipilih')}</dd></div>`
      )
      .join('');
  }

  function renderSteps(): void {
    stepsEl!.innerHTML = LABELS.map((label, i) => {
      const n = i + 1;
      const cls = n === step ? 'is-current' : n < step ? 'is-done' : '';
      const num = n < step ? '&#10003;' : String(n);
      const inner = `<span class="n">${num}</span><span class="t">${escapeHtml(label)}</span>`;
      const canJump = n < step;
      return `<li class="${cls}"${n === step ? ' aria-current="step"' : ''}>${
        canJump
          ? `<button type="button" data-goto="${n}" aria-label="Kembali ke langkah ${n}: ${escapeHtml(label)}">${inner}</button>`
          : inner
      }</li>`;
    }).join('');
    bar!.style.width = `${(step / LABELS.length) * 100}%`;
  }

  function renderResult(): void {
    if (!state.location) return;
    const rec = getRecommendedSystem(state);
    const locLabel = SOLUTIONS[state.location];
    const need = checkedLabel('need');
    const needValue = state.need;
    const pointsLabel = state.points;
    const waUrl = buildClientWhatsAppUrl(
      WA_TEMPLATES.planner({ location: locLabel, points: pointsLabel, need: needValue, system: rec.system })
    );

    result!.innerHTML = `
      <span class="tag">Rekomendasi awal</span>
      <h3 id="h-wiz-result" tabindex="-1">${escapeHtml(rec.system)}</h3>
      <p>${escapeHtml(rec.detail)} Termasuk konsultasi teknis, survei bila diperlukan, instalasi rapi, dan integrasi HP.</p>
      <h4>Untuk ${escapeHtml(locLabel)}, biasanya kami prioritaskan</h4>
      <ul class="wiz-checklist">
        ${PLANNER_FOCUS[state.location]
          .map(([head, desc]) => `<li><span><strong>${escapeHtml(head)}.</strong> ${escapeHtml(desc)}</span></li>`)
          .join('')}
      </ul>
      <div class="wiz-disclaimer"><strong>Ini bukan penawaran.</strong> Rekomendasi dibuat dari tiga pilihan Anda saja. Jumlah kamera, jenis perangkat, dan biaya akhir ditentukan setelah konsultasi teknis dan survei lokasi.</div>
      <div class="actions">
        <a href="${waUrl}" data-wa-link="planner" data-wa-param="${escapeHtml(locLabel)}" target="_blank" rel="noopener noreferrer" class="btn btn--wa btn--lg">Kirim Ringkasan via WhatsApp</a>
        <button type="button" class="btn btn--outline btn--lg" data-goto="1">Ubah pilihan</button>
      </div>
      <p class="c-note" style="margin-top:0.875rem">Pesan WhatsApp akan berisi: ${escapeHtml(locLabel)}, ${escapeHtml(
      pointsLabel.toLowerCase()
    )}, ${escapeHtml(need.toLowerCase())}, dan rekomendasi awal di atas.</p>`;
  }

  const msg = document.createElement('p');
  msg.className = 'wiz-msg';
  msg.setAttribute('role', 'alert');
  nav.after(msg);

  function show(n: number, { focus = true, scroll = true } = {}): void {
    step = n;
    panels.forEach((p) => {
      const on = Number(p.dataset.step) === n;
      p.hidden = !on;
      p.classList.toggle('is-entering', on);
    });
    if (n === 4) renderResult();
    back!.hidden = n === 1;
    next!.hidden = n === 4;
    next!.textContent = n === 3 ? 'Lihat Rekomendasi ' : 'Lanjut ';
    nav!.style.justifyContent = n === 4 ? 'flex-start' : 'space-between';
    renderSteps();
    renderSummary();
    msg.textContent = '';

    if (scroll) {
      const top = wizard!.getBoundingClientRect().top + window.scrollY - 90;
      if (Math.abs(window.scrollY - top) > 40) {
        window.scrollTo({
          top,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        });
      }
    }
    if (focus) {
      const target =
        n === 4
          ? document.getElementById('h-wiz-result')
          : panels[n - 1]?.querySelector<HTMLElement>('legend') || null;
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }
  }

  const keyFor: Record<number, 'location' | 'points' | 'need'> = { 1: 'location', 2: 'points', 3: 'need' };
  const errFor: Record<number, string> = {
    1: 'Pilih jenis lokasi untuk melanjutkan.',
    2: 'Pilih perkiraan jumlah titik kamera untuk melanjutkan.',
    3: 'Pilih layanan yang Anda butuhkan untuk melanjutkan.',
  };

  next.addEventListener('click', () => {
    readState();
    const key = keyFor[step];
    if (key && !state[key]) {
      msg.textContent = errFor[step] || '';
      return;
    }
    show(step + 1);
  });

  back.addEventListener('click', () => show(step - 1));
  form.addEventListener('submit', (e) => e.preventDefault());

  wizard.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    const go = target?.closest<HTMLElement>('[data-goto]');
    if (go?.dataset.goto) show(Number(go.dataset.goto));
  });

  form.addEventListener('change', () => {
    readState();
    msg.textContent = '';
    renderSummary();
    if (step === 4) renderResult();
  });

  const initial = new URLSearchParams(window.location.search).get('solusi') as SolutionKey | null;
  if (initial && Object.hasOwn(SOLUTIONS, initial)) {
    const input = form.querySelector<HTMLInputElement>(`input[name="location"][value="${initial}"]`);
    if (input) input.checked = true;
    readState();
    show(2, { focus: false, scroll: false });
    if (window.location.hash === '#perencana-sistem') wizard.scrollIntoView();
  } else {
    renderSteps();
    renderSummary();
  }
}

initPlanner();

