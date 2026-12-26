import { getResizeState } from '@dreadnought/core';

export function splitState(requested, dimensions, options) {
  const {
    orientation = 'horizontal',
    minSize = 80,
    minSecondarySize = 80,
    maxSize,
    step = 10,
    disabled = false,
    dir,
  } = options;
  if (!Number.isFinite(step) || step <= 0)
    throw new RangeError('Splitter step must be positive and finite.');
  const vertical = orientation === 'vertical';
  const extent = vertical ? dimensions.height : dimensions.width;
  const available = extent
    ? Math.max(0, extent - 10)
    : (maxSize ?? Math.max(minSize, requested)) + minSecondarySize;
  const bounds = getResizeState(requested, { available, minSize, minSecondarySize, maxSize });
  const stacked = extent > 0 && available < minSize + minSecondarySize;
  const locked = disabled || stacked || bounds.min === bounds.max;
  const tracks = bounds.size + 'px 10px minmax(0,1fr)';
  return {
    ...bounds,
    vertical,
    step,
    dir,
    locked,
    stacked,
    available,
    columns: vertical || stacked ? 'minmax(0,1fr)' : tracks,
    rows: vertical && !stacked ? tracks : 'auto',
    cursor: locked ? 'default' : vertical ? 'row-resize' : 'col-resize',
  };
}

let panelSequence = 0;
export function bindSplitter(root, measure, state, change, finish) {
  const win = root.ownerDocument.defaultView;
  const handle = root.children[1],
    panel = root.children[0];
  if (!panel.id) panel.id = 'dn-split-panel-' + ++panelSequence;
  handle.setAttribute('aria-controls', panel.id);
  const resize = () => measure({ width: root.clientWidth, height: root.clientHeight });
  const observer = win.ResizeObserver && new win.ResizeObserver(resize);
  observer?.observe(root);
  win.addEventListener('resize', resize);
  resize();
  let active;
  const direction = (b) =>
    !b.vertical && (b.dir || win.getComputedStyle(root).direction) === 'rtl' ? -1 : 1;
  const clamp = (n, b) => Math.max(b.min, Math.min(n, b.max));
  function end(cancel, silent = false) {
    if (!active) return;
    const { id, origin, last } = active;
    active = undefined;
    delete root.dataset.resizing;
    if (handle.hasPointerCapture?.(id)) handle.releasePointerCapture(id);
    if (silent) return;
    const b = state();
    const size = cancel ? clamp(origin, b) : last;
    if (cancel && size !== b.size) change(size);
    finish({ size, reason: cancel ? 'cancel' : 'commit' });
  }
  function check() {
    if (!active) return;
    const b = state();
    if (
      b.locked ||
      active.factor !== direction(b) ||
      ['vertical', 'available', 'min', 'max'].some((k) => b[k] !== active.bounds[k])
    )
      end(true);
  }
  function key(e) {
    const b = state();
    if (
      e.defaultPrevented ||
      e.isComposing ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.target !== handle ||
      b.locked
    )
      return;
    if (active) {
      if (e.key === 'Escape') e.preventDefault();
      if (e.key === 'Tab' || e.key === 'Escape') end(true);
      return;
    }
    const keys = {
      Home: b.min,
      End: b.max,
      [b.vertical ? 'ArrowDown' : 'ArrowRight']: b.size + direction(b) * b.step,
      [b.vertical ? 'ArrowUp' : 'ArrowLeft']: b.size - direction(b) * b.step,
    };
    if (!Object.hasOwn(keys, e.key)) return;
    e.preventDefault();
    const size = clamp(keys[e.key], b);
    if (size === b.size) return;
    change(size);
    finish({ size, reason: 'commit' });
  }
  function down(e) {
    const b = state(),
      point = b.vertical ? e.clientY : e.clientX;
    if (
      active ||
      b.locked ||
      e.defaultPrevented ||
      e.button !== 0 ||
      e.isPrimary === false ||
      !Number.isFinite(point)
    )
      return;
    e.preventDefault();
    active = {
      id: e.pointerId,
      point,
      origin: b.size,
      last: b.size,
      bounds: b,
      factor: direction(b),
    };
    root.dataset.resizing = '';
    handle.focus({ preventScroll: true });
    if (active) handle.setPointerCapture?.(e.pointerId);
  }
  function move(e) {
    check();
    if (!active || active.id !== e.pointerId || e.defaultPrevented) return;
    const point = active.bounds.vertical ? e.clientY : e.clientX;
    if (!Number.isFinite(point)) return;
    const size = clamp(active.origin + (point - active.point) * active.factor, active.bounds);
    if (size === active.last) return;
    active.last = size;
    if (size !== state().size) change(size);
  }
  function stop(e) {
    if (!active || e.pointerId !== active.id) return;
    const cancel = e.type !== 'pointerup' || e.defaultPrevented;
    if (!cancel) move(e);
    end(cancel);
  }
  const events = {
    keydown: key,
    pointerdown: down,
    pointermove: move,
    pointerup: stop,
    pointercancel: stop,
    lostpointercapture: stop,
    blur: () => end(true),
  };
  for (const [type, fn] of Object.entries(events)) handle.addEventListener(type, fn);
  return {
    check,
    destroy() {
      end(true, true);
      for (const [type, fn] of Object.entries(events)) handle.removeEventListener(type, fn);
      observer?.disconnect();
      win.removeEventListener('resize', resize);
    },
  };
}
