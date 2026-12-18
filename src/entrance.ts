// Gentle fade-up as sections and cards scroll into view.
export function initEntrance(): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const seen = new WeakSet<Element>();
  const waiting = new Set<HTMLElement>();

  const io = new IntersectionObserver((entries) => {
    let order = 0;
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target as HTMLElement;
      io.unobserve(el);
      waiting.delete(el);
      el.style.opacity = '';
      el.animate(
        [{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'none' }],
        { duration: 700, delay: order++ * 120, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'backwards' },
      );
    });
  });

  // Walk down wrappers until reaching the separate blocks or cards inside them.
  const collect = (el: Element, depth: number) => {
    const kids = Array.from(el.children);
    const layout = /(^|\s)(tpv-container|container|row|grid|flex)(\s|$|-)|highlighted-sec/.test(el.getAttribute('class') || '');
    const list = el.tagName === 'UL';
    if (depth < 5 && kids.length && (el.tagName === 'SECTION' || el.tagName === 'FOOTER' || layout || list || kids.length === 1)) {
      kids.forEach((kid) => collect(kid, depth + 1));
      return;
    }
    const node = el as HTMLElement;
    // Skip blocks that already have their own reveal.
    if (seen.has(node) || node.closest('[class*="anim-"]') || node.querySelector('[class*="anim-"]')) return;
    seen.add(node);
    waiting.add(node);
    node.style.opacity = '0';
    io.observe(node);
  };

  const scan = () => document.querySelectorAll('main section:not(.cd-hero), main footer').forEach((s) => collect(s, 0));
  scan();
  const mo = new MutationObserver(scan);
  mo.observe(document.querySelector('main') ?? document.body, { childList: true, subtree: true });

  return () => {
    io.disconnect();
    mo.disconnect();
    waiting.forEach((el) => (el.style.opacity = ''));
  };
}
