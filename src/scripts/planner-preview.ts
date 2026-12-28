import { onSwipe } from './swipe';

const visual = document.querySelector<HTMLElement>('.plan-visual')!;
const view = visual.querySelector('figure')!;
const dialog = visual.querySelector('dialog')!;
const expand = visual.querySelector<HTMLButtonElement>('#area-expand')!;
const close = visual.querySelector<HTMLButtonElement>('#area-close')!;
const caption = view.querySelector('#area-description')!;
const canvas = view.querySelector<HTMLElement>('.area-canvas')!;
const scenes = [...view.querySelectorAll<HTMLElement>('[data-preview]')];
let markers: HTMLButtonElement[] = [];
let active = 0;

function centerMarker(behavior: ScrollBehavior) {
  if (!dialog.open || canvas.scrollWidth <= canvas.clientWidth) return;
  const marker = markers[active];
  canvas.scrollTo({ left: marker.offsetLeft + (marker.offsetWidth - canvas.clientWidth) / 2, behavior });
}

function selectArea(index: number) {
  active = (index + markers.length) % markers.length;
  markers.forEach((button, i) => button.setAttribute('aria-pressed', String(i === active)));
  const { name, detail } = markers[active].dataset;
  caption.querySelector('#area-number')!.textContent = String(active + 1);
  caption.querySelector('#area-name')!.textContent = name!;
  caption.querySelector('p')!.textContent = detail!;
  centerMarker(matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
}

export function showLocation(key: string) {
  const scene = scenes.find(item => item.dataset.preview === key);
  if (!scene || !scene.hidden) return;
  scenes.forEach(item => item.hidden = item !== scene);
  markers = [...scene.querySelectorAll('button')];
  selectArea(0);
}

view.addEventListener('click', event => {
  const button = (event.target as Element).closest('button');
  if (button?.dataset.move) selectArea(active + Number(button.dataset.move));
  if (button?.classList.contains('area-marker')) selectArea(markers.indexOf(button));
});
onSwipe(view, direction => {
  // On narrow screens the enlarged illustration can be panned directly.
  if (!dialog.open || canvas.scrollWidth <= canvas.clientWidth) selectArea(active + direction);
});

// Keep one set of interactive markers and preserve the selection in the enlarged view.
expand.addEventListener('click', () => {
  visual.style.minHeight = visual.offsetHeight + 'px';
  dialog.append(view);
  expand.hidden = true;
  close.hidden = false;
  dialog.showModal();
  centerMarker('instant');
});
close.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  visual.prepend(view);
  visual.style.minHeight = '';
  close.hidden = true;
  expand.hidden = false;
  expand.focus({ preventScroll: true });
});
