import type Lenis from 'lenis';

export function pageScroll(scroll: Lenis) {
  const rail = document.createElement('div');
  rail.className = 'page-scroll';
  rail.setAttribute('aria-hidden', 'true');
  const thumb = rail.appendChild(document.createElement('div'));
  document.body.append(rail);

  let travel = 0;
  let limit = 0;
  let grab = 0;
  function update() {
    const progress = limit ? Math.max(0, Math.min(1, window.scrollY / limit)) : 0;
    thumb.style.transform = `translateY(${progress * travel}px)`;
  }
  function resize() {
    const height = document.documentElement.clientHeight;
    limit = Math.max(0, document.documentElement.scrollHeight - height);
    const size = Math.max(44, height * height / (limit + height));
    travel = height - size;
    rail.hidden = !limit || travel <= 0;
    thumb.style.height = size + 'px';
    update();
  }
  function move(event: PointerEvent) {
    if (!rail.hasPointerCapture(event.pointerId) || !travel) return;
    scroll.scrollTo((event.clientY - grab) / travel * limit, { immediate: true });
  }
  rail.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    const rect = thumb.getBoundingClientRect();
    grab = event.target === thumb ? event.clientY - rect.top : rect.height / 2;
    rail.setPointerCapture(event.pointerId);
    move(event);
  };
  rail.onpointermove = move;
  const observer = new ResizeObserver(resize);
  observer.observe(document.body);
  window.addEventListener('resize', resize);
  window.addEventListener('scroll', update, { passive: true });
  resize();
  return () => {
    observer.disconnect();
    window.removeEventListener('resize', resize);
    window.removeEventListener('scroll', update);
    rail.remove();
  };
}
