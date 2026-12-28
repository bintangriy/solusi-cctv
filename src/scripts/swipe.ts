// Leave vertical scrolling, pinch zoom and link activation to the browser.
export function onSwipe(element: HTMLElement, move: (direction: number) => void) {
  let start: Touch | null = null;
  element.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  element.addEventListener('touchend', event => {
    if (!start) return;
    const last = event.changedTouches[0];
    const dx = last.clientX - start.clientX;
    const dy = last.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) >= 50 && Math.abs(dx) > 1.6 * Math.abs(dy)) move(dx < 0 ? 1 : -1);
  }, { passive: true });
}
