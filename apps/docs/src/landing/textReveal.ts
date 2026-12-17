const targets = [
  '.landing-header nav > div, .landing-header nav > a',
  '#product-name, #product-name ~ *',
  '#screens-title, #screens-title + div',
  '.chapter > .rule',
  '#layers h2, #layers h3, #layers p, #layers h3 ~ div',
  '#theme-title, #theme-title ~ *, #customization [data-ui="crud-view"] h3',
  '#customization [data-slot="toolbar"], #customization [data-slot="table-container"]',
  '#ai .split h2, #ai .split p, #ai .split a, #ai [role="tablist"]',
  '.benchmark .roll',
].join(',');

export function textReveal() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return () => {};

  const intro = document.querySelector('.intro');
  const active = new Map<Element, Animation>();
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      const animation = active.get(target);
      if (!animation) continue;
      const delay = intro?.hasAttribute('data-opening') && intro.isConnected ? 660 : 0;
      animation.effect?.updateTiming({ delay: delay + Math.min(order++, 5) * 65 });
      animation.play();
    }
  });

  function prepare() {
    for (const node of document.querySelectorAll(targets)) {
      const offset = node.matches('[data-slot="table-container"]') ? '28px' : '90%';
      const animation = node.animate([
        { translate: '0 ' + offset, clipPath: 'inset(0 -5% 90%)', opacity: 0 },
        { translate: '0 0%', clipPath: 'inset(0 -5% 0%)', opacity: 1 },
      ], { duration: 760, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      animation.pause();
      animation.onfinish = () => active.delete(node);
      active.set(node, animation);
    }
  }

  function start() {
    if (intro?.isConnected && !intro.hasAttribute('data-chosen')) return;
    opening.disconnect();
    intro?.removeEventListener('prepared', prepare);
    if (!active.size) prepare();
    for (const node of active.keys()) observer.observe(node);
  }

  function revealFocused(event: FocusEvent) {
    for (const [node, animation] of active) {
      if (node.contains(event.target as Node)) animation.finish();
    }
  }

  function dispose() {
    intro?.removeEventListener('prepared', prepare);
    opening.disconnect();
    observer.disconnect();
    for (const animation of active.values()) animation.cancel();
    active.clear();
    document.removeEventListener('focusin', revealFocused);
    reduced.removeEventListener('change', dispose);
  }

  const opening = new MutationObserver(start);
  if (intro) {
    intro.addEventListener('prepared', prepare, { once: true });
    opening.observe(intro, { attributes: true, attributeFilter: ['data-chosen'] });
    opening.observe(document.body, { childList: true });
  }
  document.addEventListener('focusin', revealFocused);
  reduced.addEventListener('change', dispose);
  start();
  return dispose;
}
