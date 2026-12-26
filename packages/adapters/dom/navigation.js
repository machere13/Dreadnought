import {
  getNextTabValue,
  getNavigationDirection,
  getVisibleTreeRows,
  getTreeCheckState,
  getTreeKeyAction,
} from '@dreadnought/core';

export function watchWidth(element, callback) {
  const win = element.ownerDocument.defaultView;
  const measure = () => callback(element.clientWidth);
  const observer = win.ResizeObserver && new win.ResizeObserver(measure);
  observer?.observe(element);
  win.addEventListener('resize', measure);
  measure();
  return () => {
    observer?.disconnect();
    win.removeEventListener('resize', measure);
  };
}

export function splitBounds(size, width, minFirst, minSecond) {
  const total = Math.max(0, width - 10);
  const first = Math.max(0, minFirst),
    second = Math.max(0, minSecond);
  const min = Math.round(Math.min(first, (total * first) / (first + second || 1)));
  const max = Math.max(min, total - second);
  return { stacked: total < first + second, min, max, size: Math.min(max, Math.max(min, size)) };
}

export function splitDrag(event, update) {
  const handle = event.currentTarget;
  if (event.button !== 0 || handle.getAttribute('aria-disabled') === 'true') return;
  const id = event.pointerId;
  const start = event.clientX,
    initial = Number(handle.getAttribute('aria-valuenow'));
  handle.setPointerCapture(id);
  handle.parentElement.dataset.resizing = '';
  const move = (e) => {
    if (e.pointerId === id) update(initial + e.clientX - start);
  };
  function end(e) {
    if (e.pointerId !== id) return;
    delete handle.parentElement.dataset.resizing;
    handle.removeEventListener('pointermove', move);
    handle.removeEventListener('lostpointercapture', end);
  }
  handle.addEventListener('pointermove', move);
  handle.addEventListener('lostpointercapture', end);
}
export function splitKey(e, bounds, update) {
  const options = {
    ArrowLeft: bounds.size - 10,
    ArrowRight: bounds.size + 10,
    Home: bounds.min,
    End: bounds.max,
  };
  if (!Object.hasOwn(options, e.key)) return;
  e.preventDefault();
  update(options[e.key]);
}

export function navigateItems(e, items, current, vertical = false) {
  const direction = getNavigationDirection(e.key, {
    orientation: vertical ? 'vertical' : 'horizontal',
  });
  if (!direction) return;
  const value = getNextTabValue(items, current, direction);
  if (value === undefined) return;
  e.preventDefault();
  const container = e.currentTarget.closest('[data-navigation]');
  const next = Array.from(container.querySelectorAll('[data-nav-item]')).find(
    (el) => el.closest('[data-navigation]') === container && el.dataset.navItem === value,
  );
  next?.focus();
  return value;
}
const treeOptions = {
  getKey: (i) => i.value,
  getChildren: (i) => i.children,
  getDisabled: (i) => !!i.disabled,
};
export function treeModel(items, expanded, checked) {
  const rows = getVisibleTreeRows(items, { ...treeOptions, expandedKeys: expanded });
  const options = { ...treeOptions, checkedKeys: checked };
  const selection = getTreeCheckState(items, options);
  const enabled = rows.filter((row) => !row.record.disabled);
  return {
    rows,
    enabled,
    state: (key) =>
      selection.halfCheckedKeys.includes(key)
        ? 'mixed'
        : selection.checkedKeys.includes(key)
          ? 'true'
          : 'false',
    toggle: (key) =>
      getTreeCheckState(items, {
        ...options,
        action: { key, checked: !selection.checkedKeys.includes(key) },
      }).checkedKeys,
    keyAction: (key, event, checkable) =>
      getTreeKeyAction(enabled, key, event.key, { selectable: true, checkable }),
  };
}
