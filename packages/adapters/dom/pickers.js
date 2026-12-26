import { getCascaderState, getTreeCheckState } from '@dreadnought/core';
const children = {
  getKey: (i) => i.value,
  getChildren: (i) => i.children,
  getDisabled: (i) => !!i.disabled,
};
export function treePicker(items, value, query, multiple) {
  const q = query.trim().toLowerCase(),
    matches = [],
    labels = new Map(),
    parents = new Map();
  function visit(nodes, path = [], parent) {
    for (const node of nodes) {
      const full = [...path, node.label];
      labels.set(node.value, node.label);
      parents.set(node.value, parent);
      if (q && node.label.toLowerCase().includes(q))
        matches.push({ ...node, label: full.join(' / '), children: undefined });
      if (node.children) visit(node.children, full, node.value);
    }
  }
  visit(items);
  const checked = multiple
    ? getTreeCheckState(items, { ...children, checkedKeys: value }).checkedKeys
    : value;
  const keys = multiple
    ? checked.filter((key) => !checked.includes(parents.get(key)))
    : value.slice(0, 1);
  const title = keys.map((k) => labels.get(k) ?? k).join(', ');
  const options = q ? matches : items;
  function choose(key) {
    if (!multiple) return [key];
    return getTreeCheckState(items, {
      ...children,
      checkedKeys: checked,
      action: { key, checked: !checked.includes(key) },
    }).checkedKeys;
  }
  function check(next) {
    if (!q) return next;
    const key = options.find((i) => next.includes(i.value) !== checked.includes(i.value))?.value;
    return key === undefined ? [...checked] : choose(key);
  }
  return { options, checked, title, choose, check };
}
export function cascadePicker(options, value, path) {
  const current = getCascaderState(options, value);
  const draft = getCascaderState(options, path ?? value);
  return {
    ...draft,
    title: current.complete ? current.path.map((i) => i.label).join(' / ') : '',
    choose(depth, item) {
      const next = [...draft.path.slice(0, depth).map((i) => i.value), item.value];
      return { next, complete: getCascaderState(options, next).complete };
    },
  };
}
export function pickerKeys(event) {
  const target = event.target;
  const column = target.closest('[role=listbox]');
  const key = event.key;
  if (!column) {
    if (key === 'ArrowDown' && target.tagName === 'INPUT') {
      const tree = event.currentTarget.querySelector('[role=tree]');
      if (tree) {
        event.preventDefault();
        tree.focus();
      }
    }
    return;
  }
  const available = Array.from(column.querySelectorAll('button:enabled'));
  let next;
  if (key === 'ArrowLeft')
    next = column.previousElementSibling?.querySelector('[aria-selected=true]');
  else if (key === 'ArrowRight' && target.hasAttribute('data-parent')) target.click();
  else if (key === 'Home') next = available[0];
  else if (key === 'End') next = available.at(-1);
  else if (key === 'ArrowDown' || key === 'ArrowUp')
    next =
      available[
        (available.indexOf(target) + (key === 'ArrowDown' ? 1 : -1) + available.length) %
          available.length
      ];
  else return;
  event.preventDefault();
  next?.focus();
}
export function focusColumn(panel, depth) {
  const column = panel.querySelectorAll('[role=listbox]')[depth];
  const option =
    column?.querySelector('[aria-selected=true]') ?? column?.querySelector('button:enabled');
  option?.focus();
}
