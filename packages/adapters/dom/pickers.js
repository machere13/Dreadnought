import { getCascaderState, getTreeCheckState, getTreeSearchRows } from '@dreadnought/core';
const children = {
  getKey: (i) => i.value,
  getChildren: (i) => i.children,
  getDisabled: (i) => !!i.disabled,
};
export function treePicker(items, value, query, multiple, checkStrictly = false, tagRender) {
  const { allRows, matchedKeys } = getTreeSearchRows(items, {
    ...children,
    getLabel: (i) => i.label,
    searchValue: query,
  });
  const byKey = new Map(allRows.map((row) => [row.key, row]));
  const visible = query.trim()
    ? matchedKeys.map((key) => {
        const row = byKey.get(key);
        const labels = [];
        for (let node = row; node; node = byKey.get(node.parentKey)) labels.push(node.record.label);
        return { ...row.record, label: labels.reverse().join(' / '), children: undefined };
      })
    : items;
  function choice(node) {
    return {
      ...node,
      selectable: node.selectable !== false && !node.checkDisabled,
      children: node.children?.map(choice),
    };
  }
  const options = multiple ? visible.map(choice) : visible;
  const checking = { ...children, getDisabled: (i) => !!(i.disabled || i.checkDisabled) };
  const checked = multiple
    ? getTreeCheckState(items, { ...checking, checkStrictly, checkedKeys: value }).checkedKeys
    : value;
  const selected = new Set(checked);
  const keys =
    multiple && !checkStrictly
      ? checked.filter((key) => !selected.has(byKey.get(key)?.parentKey))
      : multiple
        ? checked
        : value.slice(0, 1);
  const tags = keys.map((key) => {
    const item = byKey.get(key)?.record;
    return {
      key,
      label: item ? (tagRender?.(item) ?? item.label) : key,
      disabled: !!(item?.disabled || item?.checkDisabled),
    };
  });
  const title = tags.map((tag) => tag.label).join(', ');

  function choose(key) {
    if (!multiple) return [key];
    return getTreeCheckState(items, {
      ...checking,
      checkStrictly,
      checkedKeys: checked,
      action: { key, checked: !checked.includes(key) },
    }).checkedKeys;
  }
  function check(next) {
    if (visible === items) return next;
    const key = options.find((i) => next.includes(i.value) !== checked.includes(i.value))?.value;
    return key === undefined ? [...checked] : choose(key);
  }
  return { options, checked, title, tags, choose, check };
}
export function cascadePicker(options, value, path, displayRender) {
  const current = getCascaderState(options, value);
  const draft = getCascaderState(options, path ?? value);
  return {
    ...draft,
    title: current.complete
      ? (displayRender?.(current.path) ?? current.path.map((i) => i.label).join(' / '))
      : '',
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

export function transferCaption(list, labels) {
  const selected = list.selectedKeys.length;
  return (
    labels?.formatCount?.({ selected, visible: list.items.length, total: list.total }) ??
    'Отмечено ' + selected + ', показано ' + list.items.length + ' из ' + list.total
  );
}
