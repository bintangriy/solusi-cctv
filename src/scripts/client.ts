import { trackGenerateLead } from './analytics';

function initSeoEnvironment(): void {
  const host = window.location.hostname;
  const isProd = host === 'solusi-cctv.com' || host === 'www.solusi-cctv.com';

  if (!isProd && !document.querySelector('meta[name="robots"]')) {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
  }

  const gaId = (document.body?.dataset?.ga4Id || '').trim();
  if (gaId && !window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId);
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
  }
}

function initNavigation(): void {
  const toggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
  const menu = document.querySelector<HTMLElement>('.nav-menu');
  if (!toggle || !menu) return;

  const setOpen = (open: boolean) => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  const header = toggle.closest('header')!;
  const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 16);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  document.addEventListener('click', (event) => {
    if (!toggle.closest('nav')?.contains(event.target as Node)) setOpen(false);
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget as Node)) setOpen(false);
  });
  matchMedia('(max-width: 900px)').addEventListener('change', () => setOpen(false));
  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initLeadTracking(): void {
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const link = target?.closest<HTMLAnchorElement>('a[data-wa-link], a.wa-float, a[href*="wa.me/"]');
    if (!link) return;
    const type =
      link.getAttribute('data-wa-link') || (link.classList.contains('wa-float') ? 'floating_wa' : 'whatsapp');
    const param = link.getAttribute('data-wa-param') || '';
    trackGenerateLead('whatsapp_click', param ? `${type}:${param}` : type);
  });
}

function initCurrentYear(): void {
  const year = String(new Date().getFullYear());
  document.querySelectorAll<HTMLElement>('[data-year]').forEach((el) => {
    el.textContent = year;
  });
}

initSeoEnvironment();
initNavigation();
initLeadTracking();
initCurrentYear();
