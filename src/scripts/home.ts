const header = document.querySelector<HTMLElement>('.site-header')!;
function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 16);
}
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const root = document.querySelector<HTMLElement>('.home-content')!;
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const picker = root.querySelector<HTMLElement>('.places')!;
const buttons = picker.querySelectorAll('button');
const panels = root.querySelectorAll<HTMLElement>('.place');
const timing = { duration: 450, easing: 'ease-out' };

function selectLocation(button: HTMLButtonElement) {
  const selected = document.getElementById(button.getAttribute('aria-controls')!)!;
  const previous = root.querySelector<HTMLImageElement>('.place:not([hidden]) img');
  if (picker.scrollWidth > picker.clientWidth) {
    picker.scrollTo({
      left: button.offsetLeft - (picker.clientWidth - button.offsetWidth) / 2,
      behavior: motion.matches ? 'smooth' : 'instant',
    });
  }
  buttons.forEach(item => {
    item.tabIndex = item === button ? 0 : -1;
    item.setAttribute('aria-pressed', String(item === button));
  });
  panels.forEach(panel => { panel.hidden = panel !== selected; });

  if (!motion.matches || !previous) return;
  selected.querySelector('.scenario-copy')?.animate(
    [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], timing
  );
  const frame = selected.querySelector<HTMLElement>('.home-frame')!;
  const photo = frame.querySelector('img')!;
  frame.querySelector('.outgoing')?.remove();
  const overlay = previous.cloneNode() as HTMLImageElement;
  overlay.alt = '';
  overlay.className = 'outgoing';
  frame.append(overlay);
  const fade = () => {
    if (selected.hidden || !motion.matches) return overlay.remove();
    const animation = overlay.animate([{ opacity: 1 }, { opacity: 0 }], timing);
    animation.onfinish = () => overlay.remove();
  };
  photo.decode().then(fade, () => overlay.remove());
}

panels.forEach((panel, index) => { panel.hidden = index !== 0; });
picker.hidden = false;
buttons.forEach(button => button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') !== 'true') selectLocation(button);
}));

picker.addEventListener('keydown', event => {
  const index = Array.from(buttons).indexOf(event.target as HTMLButtonElement);
  if (index < 0) return;
  const last = buttons.length - 1;
  const next = new Map([
    ['ArrowLeft', index === 0 ? last : index - 1],
    ['ArrowRight', index === last ? 0 : index + 1],
    ['Home', 0],
    ['End', last],
  ]).get(event.key);
  if (next === undefined) return;
  event.preventDefault();
  buttons[next].focus({ preventScroll: true });
  buttons[next].click();
});

const stepImages = root.querySelectorAll<HTMLImageElement>('.step-visual img');
root.querySelectorAll<HTMLDetailsElement>('.step-list details').forEach((step, index) => {
  step.addEventListener('toggle', () => {
    if (!step.open) return;
    const image = stepImages[index];
    image.loading = 'eager';
    image.decode().then(() => {
      if (!step.open) return;
      stepImages.forEach(item => { item.hidden = item !== image; });
      if (motion.matches) image.animate([{ opacity: .25 }, { opacity: 1 }], timing);
    }).catch(() => {
      // Keep the last available photograph while the step description stays readable.
    });
  });
});

if ('IntersectionObserver' in window && motion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      observer.unobserve(element);
      if (!motion.matches) continue;
      const image = element.matches('.home-frame');
      const frames = image
        ? [{ opacity: 0, clipPath: 'inset(0 0 12% 0)' }, { opacity: 1, clipPath: 'inset(0)' }]
        : [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }];
      const order = [...element.parentElement!.children].indexOf(element);
      element.animate(frames, {
        ...timing,
        duration: 550,
        delay: image ? 0 : Math.min(order, 4) * 70,
        fill: 'backwards',
      });
    }
  }, { threshold: 0.08 });
  root.querySelectorAll('.equipment a, .c-trust-list li, .standards .home-frame, .step-visual, .consult-banner h2')
    .forEach(element => observer.observe(element));
}
