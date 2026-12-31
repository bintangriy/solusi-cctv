import { locations, type LocationName } from './camera-scenes';
import { createView, halfWidthAt } from './camera-view';

const copy: Record<LocationName, { ptz: string; fixed: string }> = {
  gudang: {
    ptz: 'Geser tampilan untuk melihat sekeliling rak penyimpanan dan pintu gudang. Klik dua kali pada rak untuk memperbesar detailnya.',
    fixed: 'Kamera tetap terarah ke lorong rak dari satu sudut pandang tetap. Perbesar gambar untuk melihat bagian yang keluar dari bingkai.',
  },
  toko: {
    ptz: 'Geser dari area pajang ke meja layanan dan ruang belakang toko. Coba perbesar salah satu rak untuk melihat detailnya.',
    fixed: 'Kamera tetap mengarah ke rak dan area transaksi dari satu sudut pandang. Saat diperbesar, bagian tepi tidak lagi terlihat.',
  },
  kantor: {
    ptz: 'Geser tampilan dari meja resepsionis ke lobi, koridor pintu, dan akses tangga kantor. Gunakan zoom untuk memeriksa area pintu lebih dekat.',
    fixed: 'Kamera tetap memantau akses koridor dan tangga dari satu arah. Perbesar gambar untuk melihat detail di tengah bingkai.',
  },
  pabrik: {
    ptz: 'Arahkan kamera ke jalur kerja, area penyimpanan material, atau ruang pengawas. Saat melihat satu sisi, sisi lainnya berada di luar bingkai.',
    fixed: 'Kamera tetap memantau area pengawas dan jalur kerja dari satu sudut pandang. Perbesar gambar untuk melihat area di tengah jalur.',
  },
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const bearing = (degrees: number) => (degrees % 360 + 360) % 360;

export function initGuide(root: HTMLElement) {
  const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const monitor = get('.pov-monitor');
  const mount = get('.pov-mount');
  const canvas = get<HTMLCanvasElement>('.pov-image');
  const loading = get('.pov-loading');
  const places = [...root.querySelectorAll<HTMLButtonElement>('[data-scene]')];
  const modes = [...root.querySelectorAll<HTMLButtonElement>('[data-type]')];
  const zoomBar = get<HTMLInputElement>('.pov-zoom input');
  const ratio = get('.pov-ratio');
  const scan = get('.pov-scan');
  const meter = get('.pov-meter');
  const reset = get('.pov-reset');
  const expand = get<HTMLButtonElement>('.pov-expand');
  const dialog = get<HTMLDialogElement>('#pov-dialog');
  const plan = get<HTMLAnchorElement>('.pov-plan');
  const clock = get('time');
  const model = get<HTMLCanvasElement>('.pov-device canvas');
  const view = createView(canvas, model);
  const locationChoice = document.querySelector<HTMLInputElement>('#wiz-form [name="location"]:checked');
  let active = places.find(place => place.dataset.location === locationChoice?.value) ?? places[0];
  let scene = active.dataset.scene as LocationName;
  let ptz = true;
  let pan = 0;
  let tilt = locations[scene].tilt;
  let zoom = 1;
  let lens = 1;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let remaining = 0;
  let frame = 0;
  let previous = 0;
  let loadId = 0;
  let ready = false;

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function render(now: number) {
    frame = 0;
    if (!ready) return;
    if (remaining > 0) {
      const step = Math.min(remaining, Math.max(0, now - previous) * .0225);
      pan = bearing(pan + step);
      remaining -= step;
      previous = now;
      if (!remaining) setScan(false);
      else schedule();
    }
    if (Math.abs(lens - zoom) < .01 || reducedMotion.matches) lens = zoom;
    else {
      lens += (zoom - lens) * .38;
      schedule();
    }
    view.draw(pan, tilt, lens, ptz);
    meter.textContent = ptz
      ? 'PAN ' + String(Math.round(pan) % 360).padStart(3, '0') + '°   TILT ' + Math.round(tilt) + '°'
      : 'FIXED';
    const value = zoom.toFixed(1);
    ratio.textContent = value + '×';
    zoomBar.value = value;
    zoomBar.setAttribute('aria-valuetext', value + ' kali');
    loading.hidden = true;
  }

  function setScan(on: boolean) {
    remaining = on && ptz && ready ? 360 : 0;
    scan.setAttribute('aria-pressed', String(remaining > 0));
    get('.pov-scan span').textContent = remaining ? 'Hentikan' : 'Putar 360°';
    if (remaining) {
      previous = performance.now();
      schedule();
    }
  }

  function move(x: number, y: number) {
    if (!ptz) return;
    if (remaining) setScan(false);
    pan = bearing(pan + x);
    tilt = clamp(tilt + y, -85, 8);
    schedule();
  }

  function setZoom(value: number, immediate = false) {
    if (remaining) setScan(false);
    zoom = clamp(value, 1, 6);
    if (immediate) lens = zoom;
    schedule();
  }

  function home() {
    setScan(false);
    pan = 0;
    tilt = locations[scene].tilt;
    lens = zoom = 1;
    schedule();
  }

  function updateMode(isPTZ: boolean) {
    ptz = isPTZ;
    modes.forEach(button => button.setAttribute('aria-pressed', String((button.dataset.type === 'ptz') === ptz)));
    get('.pov-pad').hidden = scan.hidden = !ptz;
    reset.hidden = ptz;
    canvas.classList.toggle('is-fixed', !ptz);
    model.classList.toggle('can-turn', ptz);
    get('.pov-copy h3').textContent = ptz ? 'Kamera PTZ' : 'Kamera tetap';
    get('.pov-copy p').textContent = ptz ? copy[scene].ptz : copy[scene].fixed;
    home();
  }

  async function selectPlace(button: HTMLButtonElement) {
    const id = ++loadId;
    ready = false;
    active = button;
    scene = button.dataset.scene as LocationName;
    const label = button.textContent!.trim();
    places.forEach(item => item.setAttribute('aria-pressed', String(item === active)));
    get('.pov-id').textContent = 'CAM 0' + (places.indexOf(button) + 1) + ' · ' + label.toUpperCase();
    canvas.setAttribute('aria-label', 'Pandangan kamera di ' + label.toLowerCase());
    plan.querySelector('span')!.textContent = 'Rencanakan CCTV ' + label.toLowerCase();
    plan.href = '/produk/?solusi=' + button.dataset.location + '#perencana-sistem';
    loading.textContent = 'Menyiapkan simulasi…';
    loading.hidden = false;
    updateMode(ptz);
    try {
      await view.load(scene);
      if (id !== loadId) return;
      ready = true;
      schedule();
    } catch {
      if (id !== loadId) return;
      loading.textContent = 'Tampilan belum bisa dimuat.';
      const retry = document.createElement('button');
      retry.textContent = 'Coba lagi';
      retry.onclick = () => selectPlace(button);
      loading.append(retry);
    }
  }

  places.forEach(button => button.onclick = () => {
    if (button !== active) selectPlace(button);
  });
  modes.forEach(button => button.onclick = () => {
    if (button.getAttribute('aria-pressed') !== 'true') updateMode(button.dataset.type === 'ptz');
  });
  get('.pov-home').onclick = reset.onclick = home;
  scan.onclick = () => setScan(!remaining);
  zoomBar.oninput = () => setZoom(zoomBar.valueAsNumber, true);
  root.querySelectorAll<HTMLButtonElement>('[data-zoom]').forEach(button => {
    button.onclick = () => setZoom(zoom + Number(button.dataset.zoom) * .5);
  });

  const directions: Record<string, [number, number]> = {
    up: [0, 1], down: [0, -1], left: [-1, 0], right: [1, 0],
  };
  root.querySelectorAll<HTMLButtonElement>('.pov-pad [data-move]').forEach(button => {
    const [x, y] = directions[button.dataset.move!];
    const nudge = (angle: number) => move(x * angle / zoom, y * angle / zoom);
    let timer: number;
    button.onpointerdown = event => {
      if (event.button !== 0 || !event.isPrimary) return;
      button.setPointerCapture(event.pointerId);
      nudge(10);
      timer = window.setTimeout(() => {
        timer = window.setInterval(() => nudge(3), 45);
      }, 280);
    };
    button.onlostpointercapture = () => clearTimeout(timer);
    button.onclick = event => { if (event.detail === 0) nudge(10); };
  });

  // Turn the housing directly, or drag the scene in the opposite direction.
  let grip: PointerEvent | null = null;
  model.onpointerdown = event => {
    if (!ptz || !event.isPrimary || event.button !== 0) return;
    setScan(false);
    model.setPointerCapture(event.pointerId);
    grip = event;
  };
  model.onpointermove = event => {
    if (grip?.pointerId !== event.pointerId) return;
    const scale = 180 / model.clientWidth;
    move((event.clientX - grip.clientX) * scale, (grip.clientY - event.clientY) * scale);
    grip = event;
  };
  model.onlostpointercapture = () => { grip = null; };

  // A second finger changes focal length.
  const pointers = new Map<number, PointerEvent>();
  function separation() {
    const [a, b] = pointers.values();
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  }
  canvas.onpointerdown = event => {
    if (event.button !== 0 || pointers.size >= 2) return;
    if (remaining) setScan(false);
    canvas.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, event);
  };
  canvas.onpointermove = event => {
    const last = pointers.get(event.pointerId);
    if (!last) return;
    const initial = pointers.size === 2 ? separation() : 0;
    pointers.set(event.pointerId, event);
    if (initial) setZoom(zoom * separation() / initial, true);
    else if (ptz) {
      const unit = 108 / (canvas.clientWidth * zoom);
      move((last.clientX - event.clientX) * unit, (event.clientY - last.clientY) * unit);
    }
  };
  canvas.onlostpointercapture = event => pointers.delete(event.pointerId);
  canvas.ondblclick = event => {
    // Aim the optical axis at the selected point before magnifying it.
    if (ptz && zoom < 6) {
      const aspect = canvas.clientWidth / canvas.clientHeight;
      const halfWidth = halfWidthAt(aspect, zoom);
      const x = (2 * event.offsetX / canvas.clientWidth - 1) * halfWidth;
      const y = (1 - 2 * event.offsetY / canvas.clientHeight) * halfWidth / aspect;
      const angle = tilt * Math.PI / 180;
      const ahead = Math.cos(angle) - y * Math.sin(angle);
      const up = Math.sin(angle) + y * Math.cos(angle);
      move(Math.atan2(x, ahead) * 180 / Math.PI, Math.atan2(up, Math.hypot(x, ahead)) * 180 / Math.PI - tilt);
    }
    setZoom(zoom >= 6 ? 1 : zoom * 2);
  };
  canvas.addEventListener('wheel', event => {
    if (event.ctrlKey || (!dialog.open && document.activeElement !== canvas)) return;
    if (!dialog.open && ((zoom === 1 && event.deltaY > 0) || (zoom === 6 && event.deltaY < 0))) return;
    event.preventDefault();
    setZoom(zoom - Math.sign(event.deltaY) * .25);
  }, { passive: false });
  canvas.onkeydown = event => {
    const key = event.key;
    if (key.startsWith('Arrow')) {
      const [x, y] = directions[key.slice(5).toLowerCase()];
      move(x * 10 / zoom, y * 10 / zoom);
    } else if (key === '+' || key === '=') setZoom(zoom + .5);
    else if (key === '-' || key === '_') setZoom(zoom - .5);
    else if (key === 'Home') home();
    else return;
    event.preventDefault();
  };

  // A native dialog also works on mobile browsers without element fullscreen.
  function syncExpand() {
    expand.title = dialog.open ? 'Tutup layar penuh' : 'Layar penuh';
    expand.setAttribute('aria-label', expand.title);
    expand.querySelector('path')!.setAttribute('d', dialog.open
      ? 'M5 5l14 14M5 19 19 5' : 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6');
  }
  expand.onclick = () => {
    if (dialog.open) return dialog.close();
    dialog.append(monitor);
    dialog.showModal();
    syncExpand();
    canvas.focus({ preventScroll: true });
  };
  dialog.onclose = () => {
    mount.append(monitor);
    syncExpand();
    expand.focus({ preventScroll: true });
  };

  const showTime = () => { clock.textContent = new Date().toTimeString().slice(0, 8); };
  let clockId: number;
  const visibility = new IntersectionObserver(([entry]) => {
    clearInterval(clockId);
    if (entry.isIntersecting || dialog.open) {
      showTime();
      clockId = window.setInterval(showTime, 1000);
    } else setScan(false);
  });
  visibility.observe(root);
  document.addEventListener('visibilitychange', () => { if (document.hidden) setScan(false); });
  new ResizeObserver(schedule).observe(canvas);
  canvas.addEventListener('webglcontextrestored', schedule);
  selectPlace(active);
}
