// Eased mouse-wheel scrolling. Touch, keyboard and scrollbar stay native.
export function initSmoothScroll(): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  let target = 0, current = 0, frame = 0, last = 0;

  const stop = () => { cancelAnimationFrame(frame); frame = 0; };
  const max = () => document.documentElement.scrollHeight - window.innerHeight;

  // True when the pointer is over a box that scrolls by itself (popup, textarea).
  const inScrollBox = (node: EventTarget | null) => {
    let el = node as HTMLElement | null;
    while (el && el !== document.body && el !== document.documentElement) {
      const style = getComputedStyle(el);
      if (style.position === 'fixed' && el.id !== 'header') return true;
      if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight) return true;
      el = el.parentElement;
    }
    return false;
  };

  const step = (now: number) => {
    // Something else moved the page (scrollbar, keys, a link): let it win.
    if (Math.abs(window.scrollY - current) > 2) return stop();
    const dt = Math.min(now - last, 50);
    last = now;
    let next = current + (target - current) * (1 - Math.exp(-dt / 120));
    if (Math.abs(target - next) < 1) next = target;
    window.scrollTo({ top: next, behavior: 'instant' });
    current = window.scrollY;
    if (next === target) return stop();
    // Keep the fraction so slow final frames still progress.
    if (Math.abs(current - next) < 1) current = next;
    frame = requestAnimationFrame(step);
  };

  const onWheel = (e: WheelEvent) => {
    if (e.defaultPrevented || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (inScrollBox(e.target)) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1;
    if (!frame) target = current = window.scrollY;
    target = Math.max(0, Math.min(max(), target + e.deltaY * unit));
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('pointerdown', stop);
  window.addEventListener('keydown', stop);
  window.addEventListener('hashchange', stop);
  return () => {
    stop();
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('pointerdown', stop);
    window.removeEventListener('keydown', stop);
    window.removeEventListener('hashchange', stop);
  };
}
