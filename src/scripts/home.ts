import { onSwipe } from './swipe';

const root = document.querySelector<HTMLElement>('.vk-home');
if (root) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');

  // 1. Verkada-style Location Portrait Carousel with smooth unhurried glide
  const track = root.querySelector<HTMLElement>('#location-track');
  const controls = root.querySelector<HTMLElement>('.vk-carousel-controls');
  if (track && controls) {
    controls.hidden = false;
    const prevBtn = controls.querySelector<HTMLButtonElement>('[data-dir="-1"]');
    const nextBtn = controls.querySelector<HTMLButtonElement>('[data-dir="1"]');
    let glideRaf = 0;

    const syncButtons = () => {
      if (!prevBtn || !nextBtn) return;
      prevBtn.disabled = track.scrollLeft <= 4;
      nextBtn.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };

    const smoothGlide = (delta: number) => {
      if (glideRaf) cancelAnimationFrame(glideRaf);
      const start = track.scrollLeft;
      const maxScroll = track.scrollWidth - track.clientWidth;
      const target = Math.max(0, Math.min(maxScroll, start + delta));
      if (!motion.matches || Math.abs(target - start) < 2) {
        track.scrollLeft = target;
        syncButtons();
        return;
      }
      const duration = 760;
      const t0 = performance.now();
      track.classList.add('is-gliding');
      const easeInOutCubic = (t: number) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        track.scrollLeft = start + (target - start) * easeInOutCubic(p);
        syncButtons();
        if (p < 1) {
          glideRaf = requestAnimationFrame(tick);
        } else {
          track.classList.remove('is-gliding');
          glideRaf = 0;
        }
      };
      glideRaf = requestAnimationFrame(tick);
    };

    controls.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dir = Number(btn.dataset.dir || 1);
        const card = track.querySelector<HTMLElement>('.vk-loc-card');
        const step = (card?.offsetWidth || 360) + 20;
        smoothGlide(dir * step);
      });
    });

    track.addEventListener('scroll', syncButtons, { passive: true });
    window.addEventListener('resize', syncButtons, { passive: true });
    syncButtons();
  }

  // 2. Verkada-style Deep Teal Interactive Process Pill Tabs
  const tabList = root.querySelector<HTMLElement>('.vk-step-tabs');
  const tabs = tabList ? Array.from(tabList.querySelectorAll<HTMLButtonElement>('[role="tab"]')) : [];
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-step-panel]'));

  if (tabList && tabs.length && panels.length) {
    let activeIdx = 0;
    const slideOpts: KeyframeAnimationOptions = {
      duration: 680,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    };

    const activateStep = (idx: number, animate = true, forcedDir?: 1 | -1) => {
      const nextIdx = (idx + tabs.length) % tabs.length;
      if (animate && nextIdx === activeIdx) return;
      const prevIdx = activeIdx;
      const prevPanel = panels[prevIdx];
      const nextPanel = panels[nextIdx];
      const dir: 1 | -1 = forcedDir ?? (nextIdx > prevIdx ? 1 : -1);
      activeIdx = nextIdx;

      tabs.forEach((tab, i) => {
        const on = i === activeIdx;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
      });

      // Cancel any in-flight card slide animations cleanly
      panels.forEach((panel) => {
        panel.getAnimations().forEach((a) => a.cancel());
        panel.classList.remove('is-sliding');
        if (panel !== nextPanel && panel !== prevPanel) {
          panel.hidden = true;
        }
      });

      nextPanel.hidden = false;
      nextPanel.style.setProperty('--slide-dir', String(dir));
      const vid = nextPanel.querySelector<HTMLVideoElement>('video[autoplay]');
      if (vid) {
        vid.muted = true;
        if (vid.paused) vid.play().catch(() => {});
      }

      if (animate && motion.matches && prevPanel && prevPanel !== nextPanel) {
        // Forward (dir = 1, e.g. 01 -> 02): old exits left (-104%), new enters from right (+104% -> 0)
        // Backward (dir = -1, e.g. 02 -> 01): old exits right (+104%), new enters from left (-104% -> 0)
        prevPanel.hidden = false;
        const outAnim = prevPanel.animate(
          [
            { transform: 'translate3d(0, 0, 0)', opacity: 1 },
            { transform: `translate3d(${-dir * 104}%, 0, 0)`, opacity: 0.35 },
          ],
          slideOpts
        );
        outAnim.onfinish = () => {
          if (panels[activeIdx] !== prevPanel) prevPanel.hidden = true;
        };

        nextPanel.animate(
          [
            { transform: `translate3d(${dir * 104}%, 0, 0)`, opacity: 0.45 },
            { transform: 'translate3d(0, 0, 0)', opacity: 1 },
          ],
          slideOpts
        );
        void nextPanel.offsetWidth;
        nextPanel.classList.add('is-sliding');
      } else {
        panels.forEach((panel, i) => {
          panel.hidden = i !== activeIdx;
        });
      }

      const activeTab = tabs[activeIdx];
      if (tabList.scrollWidth > tabList.clientWidth) {
        tabList.scrollTo({
          left: activeTab.offsetLeft - (tabList.clientWidth - activeTab.offsetWidth) / 2,
          behavior: motion.matches ? 'smooth' : 'instant',
        });
      }
    };

    tabList.hidden = false;
    activateStep(0, false);

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activateStep(i));
    });

    tabList.addEventListener('keydown', (event) => {
      const last = tabs.length - 1;
      const map = new Map<string, [number, 1 | -1 | undefined]>([
        ['ArrowLeft', [activeIdx === 0 ? last : activeIdx - 1, -1]],
        ['ArrowRight', [activeIdx === last ? 0 : activeIdx + 1, 1]],
        ['Home', [0, undefined]],
        ['End', [last, undefined]],
      ]);
      const entry = map.get(event.key);
      if (!entry) return;
      event.preventDefault();
      activateStep(entry[0], true, entry[1]);
      tabs[entry[0]].focus({ preventScroll: true });
    });

    panels.forEach((panel) => {
      onSwipe(panel, (dir) => activateStep(activeIdx + dir, true, dir > 0 ? 1 : -1));
    });
  }

  // 3. Ensure all ambient videos autoplay smoothly without play/pause controls
  document.querySelectorAll<HTMLVideoElement>('video[autoplay]').forEach((video) => {
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    const start = () => {
      if (video.paused) video.play().catch(() => {});
    };
    start();
    video.addEventListener('canplay', start, { once: true });
  });
}
