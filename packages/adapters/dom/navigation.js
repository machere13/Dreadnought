import {
  getCollectionNavigation,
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

export function navigateItems(e, items, current, vertical = false, loop = true) {
  const value = getCollectionNavigation(items, current, e.key, {
    orientation: vertical ? 'vertical' : 'horizontal',
    loop,
  });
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
export function treeItems(source) {
  if (!source.records) return source.items ?? [];
  if (!source.getKey || !source.getLabel)
    throw new TypeError('Tree records require getKey and getLabel');
  const keys = new Set();
  function visit(record) {
    const value = source.getKey(record);
    if (keys.has(value)) throw new TypeError('Duplicate tree key: ' + value);
    keys.add(value);
    return {
      value,
      label: source.getLabel(record),
      disabled: source.getDisabled?.(record),
      selectable: source.getSelectable?.(record),
      checkDisabled: source.getCheckDisabled?.(record),
      children: source.getChildren?.(record)?.map(visit),
    };
  }
  return source.records.map(visit);
}

export function treeModel(items, expanded, checked, checkStrictly = false, selectable = true) {
  const rows = getVisibleTreeRows(items, { ...treeOptions, expandedKeys: expanded });
  const options = {
    ...treeOptions,
    getDisabled: (i) => !!(i.disabled || i.checkDisabled),
    checkStrictly,
    checkedKeys: checked,
  };
  const selection = getTreeCheckState(items, options);
  const enabled = rows.filter((row) => !row.record.disabled);
  function allows(type, key) {
    const row = enabled.find((row) => row.key === key);
    if (type === 'expand') return !!row?.expandable;
    const node = row?.record;
    if (!node) return false;
    if (type === 'select') return selectable && node.selectable !== false;
    if (type === 'check') return !node.checkDisabled;
    return true;
  }
  const children = new Map();
  const parents = [-1];
  rows.forEach((row, index) => {
    const parent = parents[row.depth];
    if (!children.has(parent)) children.set(parent, []);
    children.get(parent).push({ index, row });
    parents[row.depth + 1] = index;
  });
  return {
    childrenOf: (parent) => children.get(parent) ?? [],
    rows,
    enabled,
    allows,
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
      getTreeKeyAction(enabled, key, event.key, { selectable, checkable }),
  };
}
