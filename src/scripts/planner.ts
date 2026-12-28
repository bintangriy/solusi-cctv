import { WA_TEMPLATES } from '../data/config';
import { SOLUTIONS, getRecommendedSystem, type SolutionKey } from '../data/products';
import { buildClientWhatsAppUrl } from './analytics';
import { showLocation } from './planner-preview';

const wizard = document.querySelector<HTMLElement>('#wizard')!;
const form = wizard.querySelector<HTMLFormElement>('#wiz-form')!;
const steps = [...wizard.querySelectorAll<HTMLLIElement>('#wiz-steps li')];
const panels = [...form.querySelectorAll<HTMLElement>('[data-step]')];
const preview = form.querySelector<HTMLElement>('.plan-visual')!;
const next = form.querySelector<HTMLButtonElement>('#wiz-next')!;
const back = form.querySelector<HTMLButtonElement>('#wiz-back')!;
const nav = form.querySelector<HTMLElement>('#wiz-nav')!;
const details = form.querySelector<HTMLElement>('.plan-details')!;
let step = 1;

function updatePlan() {
  const checked = (name: string) => form.querySelector<HTMLInputElement>(`[name="${name}"]:checked`);
  const location = checked('location')?.value as SolutionKey | undefined;
  const points = checked('points');
  const need = checked('need');
  next.disabled = !panels[step - 1].querySelector('input:checked');
  if (location && step > 1) {
    showLocation(location);
    const context = panels[step - 1].querySelector('[data-context]');
    if (context) {
      context.textContent = step === 3 && points
        ? `${SOLUTIONS[location]} · ${points.dataset.label}`
        : SOLUTIONS[location];
    }
  }
  if (!location || !points || !need) return;

  const rec = getRecommendedSystem({ location, points: points.value, need: need.value });
  const summary = {
    location: SOLUTIONS[location],
    points: points.dataset.label!,
    need: need.dataset.label!,
    recorder: rec.recorder,
  };
  for (const [key, value] of Object.entries(summary)) {
    form.querySelector(`[data-summary="${key}"]`)!.textContent = value;
  }
  form.querySelector('#h-wiz-result')!.textContent = rec.system;
  form.querySelector('#wiz-detail')!.textContent = rec.detail;
  const url = buildClientWhatsAppUrl(WA_TEMPLATES.planner({
    location: summary.location, points: points.value, need: need.value, system: rec.system, recorder: rec.recorder,
  }));
  document.querySelectorAll<HTMLAnchorElement>('[data-wa-link="planner"]').forEach(link => {
    link.href = url;
    link.dataset.waParam = summary.location;
  });
}

function showStep(target: number, initial = false) {
  const direction = Math.sign(target - step);
  step = target;
  const current = panels[step - 1];
  const last = step === panels.length;
  form.dataset.current = String(step);
  form.style.setProperty('--slide-from', `${direction * 48}px`);
  panels.forEach(panel => panel.hidden = panel !== current);
  preview.hidden = step === 1;
  steps.forEach((item, index) => {
    const active = index + 1 === step;
    item.classList.toggle('is-done', index + 1 < step);
    if (active) item.setAttribute('aria-current', 'step');
    else item.removeAttribute('aria-current');
    item.querySelector('button')!.disabled = index + 1 >= step;
  });
  back.hidden = step === 1;
  nav.hidden = last;
  details.hidden = !last;
  next.firstElementChild!.textContent = step === 3 ? 'Lihat hasil' : 'Lanjut';
  updatePlan();

  if (initial) return;
  current.querySelector<HTMLElement>('legend, h3')!.focus({ preventScroll: true });
  const navBottom = document.querySelector('.planner-nav')!.getBoundingClientRect().bottom;
  if (wizard.getBoundingClientRect().top < navBottom || wizard.getBoundingClientRect().bottom > innerHeight) {
    wizard.scrollIntoView({ block: 'start' });
  }
}

form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('change', updatePlan);
next.addEventListener('click', () => showStep(step + 1));
back.addEventListener('click', () => showStep(step - 1));
wizard.querySelectorAll<HTMLButtonElement>('[data-goto]').forEach(button => {
  button.addEventListener('click', () => showStep(Number(button.dataset.goto)));
});

function presetLocation(key: string | null, initial: boolean) {
  if (!key || !Object.hasOwn(SOLUTIONS, key)) return false;
  form.querySelector<HTMLInputElement>(`[name="location"][value="${key}"]`)!.checked = true;
  showStep(2, initial);
  return true;
}

const initial = new URLSearchParams(location.search).get('solusi');
if (!presetLocation(initial, true)) showStep(1, true);

// Keep existing camera and service choices when coming back from the simulator.
const guideLink = document.querySelector<HTMLAnchorElement>('.pov-plan');
guideLink?.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const url = new URL(guideLink.href);
  if (!presetLocation(url.searchParams.get('solusi'), false)) return;
  event.preventDefault();
  history.pushState(null, '', url);
});

// Browsers can restore radio selections after the initial scripts have run.
window.addEventListener('pageshow', event => {
  if (event.persisted) return;
  if (form.querySelectorAll('input:checked').length === 3) showStep(4, true);
  else updatePlan();
});
