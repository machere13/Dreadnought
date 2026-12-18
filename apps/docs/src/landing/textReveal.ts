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
  '#faq-title, #faq .question, #start-title, .start a',
].join(',');

function cacheWrappedGradient(heading: HTMLElement) {
  const observer = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (!width || height < 1.5 * parseFloat(getComputedStyle(heading).lineHeight)) {
      heading.style.removeProperty('--silver-texture');
      return;
    }
    const strip = document.createElement('canvas');
    const w = strip.width = Math.round(width * 1.75);
    const h = strip.height = heading.offsetHeight;
    const ctx = strip.getContext('2d');
    if (!ctx) return;
    const angle = Math.PI / 12;
    const x = Math.cos(angle);
    const y = Math.sin(angle);
    const length = w * x + h * y;
    const gradient = ctx.createLinearGradient(0, 0, length * x, length * y);
    for (const [stop, color] of [[.12, '#ffffff70'], [.25, '#ffffff94'], [.39, '#ffffffdc'], [.47, '#fff']] as const) {
      gradient.addColorStop(stop, color);
      gradient.addColorStop(1 - stop, color);
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
    heading.style.setProperty('--silver-texture', 'url(' + strip.toDataURL() + ')');
  });
  observer.observe(heading);
  return observer;
}

export function textReveal() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return () => {};

  const intro = document.querySelector('.intro');
  const heading = document.querySelector<HTMLElement>('#layers h2');
  const gradient = heading && cacheWrappedGradient(heading);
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
      const offset = node.matches('[data-slot="table-container"]') ? '28px' : 'min(90%, 6vw)';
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
    gradient?.disconnect();
    heading?.style.removeProperty('--silver-texture');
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
