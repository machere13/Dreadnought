export function scrollDepth() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const blocks = Array.from(document.querySelectorAll<HTMLElement>('[data-depth]'));
  let frame = 0;
  let lastTime = performance.now();
  let lastY = window.scrollY;
  let speed = 0;
  let bounds: { block: HTMLElement; top: number; size: number }[] = [];

  function measure() {
    bounds = blocks.map(block => {
      let top = 0;
      for (let node: HTMLElement | null = block; node; node = node.offsetParent as HTMLElement | null) {
        top += node.offsetTop;
      }
      return { block, top, size: block.offsetHeight };
    });
    schedule();
  }

  function draw(now: number) {
    frame = 0;
    const y = window.scrollY;
    const dt = Math.max(1, Math.min(34, now - lastTime));
    const velocity = Math.min(1, Math.abs(y - lastY) / (dt * 2.4));
    speed += (velocity - speed) * (1 - Math.exp(-dt / (velocity > speed ? 65 : 165)));
    lastY = y;
    lastTime = now;
    if (speed < 0.002) speed = 0;

    const height = innerHeight;
    const strength = 0.009 + 0.038 * speed;
    const depth = (edge: number) => {
      const distance = Math.min(1.25, Math.abs(2 * edge / height - 1));
      return distance ** 2 - 0.55;
    };
    bounds.forEach(({ block, top: origin, size }) => {
      const top = origin - y;
      const bottom = top + size;
      if (!size || bottom < 0 || top > height) return;
      // The canvas already curves its own content. A second resampling softens text.
      if (block.id === 'screen-list' && !speed) {
        block.style.transform = '';
        return;
      }
      const gallery = block.id === 'screen-list';
      const amount = gallery ? 0.038 * speed : strength;
      const base = gallery ? 1 + amount * 0.55 : 1;
      const start = base + amount * depth(top);
      const end = base + amount * depth(bottom);
      // Keep both horizontal edges at their layout Y while interpolating their widths.
      const ratio = start / end;
      block.style.transform = `matrix3d(${start},0,0,0, 0,${ratio},0,${(ratio - 1) / size}, 0,0,1,0, 0,0,0,1)`;
    });
    if (speed) schedule();
  }

  function schedule() {
    if (!frame && !reduced.matches && !intro?.isConnected) frame = requestAnimationFrame(draw);
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = speed = 0;
    lastY = scrollY;
    for (const block of blocks) block.style.removeProperty('transform');
  }

  function sync() {
    reset();
    schedule();
  }

  const intro = document.querySelector('.intro');
  const opening = new MutationObserver(() => {
    if (intro?.isConnected) return;
    opening.disconnect();
    sync();
  });
  if (intro) opening.observe(document.body, { childList: true });
  const observer = new ResizeObserver(measure);
  observer.observe(document.body);
  for (const block of blocks) observer.observe(block);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', measure);
  reduced.addEventListener('change', sync);
  schedule();
  return () => {
    observer.disconnect();
    opening.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', measure);
    reduced.removeEventListener('change', sync);
    reset();
  };
}
