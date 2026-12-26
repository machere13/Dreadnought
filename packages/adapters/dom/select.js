import { getSelectState } from '@dreadnought/core';

let serial = 0;
export function mountSelect(root, events) {
  const doc = root.ownerDocument,
    win = doc.defaultView;
  function make(tag, slot, text) {
    const node = doc.createElement(tag);
    if (slot) node.dataset.slot = slot;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function icon(host, name, fallback) {
    const classes = props.classes;
    const data = classes?.icons?.[name];
    if (!data) {
      host.textContent = fallback;
      return;
    }
    const wrapper = make('span');
    wrapper.className = classes.icon ?? '';
    wrapper.setAttribute('aria-hidden', 'true');
    const ns = 'http://www.w3.org/2000/svg';
    const svg = doc.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', data.viewBox);
    svg.setAttribute('fill', 'currentColor');
    for (const d of data.paths) {
      const path = doc.createElementNS(ns, 'path');
      path.setAttribute('d', d);
      svg.append(path);
    }
    wrapper.append(svg);
    host.replaceChildren(wrapper);
  }
  const box = make('div'),
    selection = make('span', 'selection'),
    field = make('input', 'control'),
    list = make('div'),
    hidden = make('span'),
    toggle = make('span', 'indicator', '⌄');
  const clear = make('button', 'clear', '×');
  clear.type = 'button';
  clear.setAttribute('aria-label', 'Очистить');
  toggle.setAttribute('aria-hidden', 'true');
  field.setAttribute('role', 'combobox');
  field.setAttribute('aria-haspopup', 'listbox');
  field.autocomplete = 'off';
  list.id = 'dn-list-' + ++serial;
  list.setAttribute('role', 'listbox');
  field.setAttribute('aria-controls', list.id);
  hidden.hidden = true;
  selection.append(field);
  box.append(selection, clear, toggle);
  root.append(box, hidden, list);
  let props,
    state,
    open = false,
    query = '',
    active;
  function place() {
    const rect = box.getBoundingClientRect();
    const width = Math.min(rect.width, win.innerWidth);
    const below = win.innerHeight - rect.bottom - 4;
    const above = rect.top - 4;
    const flip = below < Math.min(240, list.scrollHeight) && above > below;
    Object.assign(list.style, {
      position: 'fixed',
      zIndex: '1000',
      left: Math.max(0, Math.min(rect.left, win.innerWidth - width)) + 'px',
      width: width + 'px',
      top: flip ? 'auto' : rect.bottom + 4 + 'px',
      bottom: flip ? win.innerHeight - rect.top + 4 + 'px' : 'auto',
      maxHeight: Math.max(0, Math.min(300, flip ? above : below)) + 'px',
      overflow: 'auto',
    });
  }

  function search(next) {
    if (next === query) return;
    query = next;
    events.search(query);
  }
  function setOpen(value) {
    if (open === value || (value && props.disabled)) return;
    open = value;
    active = undefined;
    if (!open) search('');
    win[open ? 'addEventListener' : 'removeEventListener']('resize', place);
    doc[open ? 'addEventListener' : 'removeEventListener']('scroll', place, true);
    doc[open ? 'addEventListener' : 'removeEventListener']('pointerdown', outside, true);
    events.open(open);
    render();
  }
  function outside(event) {
    if (!root.contains(event.target)) setOpen(false);
  }
  function choose(value) {
    if (
      props.disabled ||
      props.loading ||
      !state.options.some((o) => o.value === value && !o.disabled)
    )
      return;
    if (props.multiple) {
      events.change(
        state.values.includes(value)
          ? state.values.filter((v) => v !== value)
          : [...state.values, value],
      );
      search('');
      render();
    } else {
      if (!state.values.includes(value)) events.change(value);
      setOpen(false);
    }
    field.focus();
  }
  function highlight() {
    const rows = list.querySelectorAll('[role=option]');
    field.removeAttribute('aria-activedescendant');
    for (const row of rows) {
      const current = row.dataset.value === active;
      row.toggleAttribute('data-active', current);
      if (current) {
        field.setAttribute('aria-activedescendant', row.id);
        row.scrollIntoView?.({ block: 'nearest' });
      }
    }
  }
  function render() {
    state = getSelectState({ ...props, query });
    const classes = props.classes ?? {};
    icon(toggle, 'down', '⌄');
    icon(clear, 'close', '×');
    box.className = classes.root ?? '';
    list.className = classes.popup ?? '';
    clear.className = classes.clear ?? '';
    box.toggleAttribute('data-disabled', state.disabled);
    box.toggleAttribute('data-invalid', state.invalid);
    box.toggleAttribute('data-open', open);
    field.disabled = state.disabled;
    field.readOnly = !props.showSearch;
    field.required = !!state.required && !state.values.length;
    field.setAttribute('aria-required', String(state.required));
    field.setAttribute('aria-invalid', String(state.invalid));
    field.setAttribute('aria-expanded', String(open));
    field.setAttribute('aria-label', props.label || props.placeholder || 'Выберите значение');
    field.setAttribute('aria-autocomplete', props.showSearch ? 'list' : 'none');
    field.setAttribute('aria-busy', String(!!props.loading));
    const display = state.selectedOptions[0]?.label;
    field.placeholder =
      props.multiple && state.values.length ? '' : display || props.placeholder || '';
    field.value = open && props.showSearch ? query : props.multiple ? '' : (display ?? '');
    clear.hidden = !props.allowClear || !state.values.length;
    clear.disabled = state.disabled;
    clear.style.display = clear.hidden ? 'none' : '';
    hidden.replaceChildren();
    for (const child of [...selection.children]) if (child !== field) child.remove();
    for (const item of state.selectedOptions) {
      if (props.name) {
        const input = make('input');
        input.type = 'hidden';
        input.name = props.name;
        input.value = item.value;
        input.disabled = state.disabled;
        hidden.append(input);
      }
      if (props.multiple) {
        const tag = make('span', 'tag');
        const remove = make('button', 'remove', '×');
        remove.type = 'button';
        remove.className = classes.clear ?? '';
        icon(remove, 'close', '×');
        remove.disabled = state.disabled || !!item.disabled;
        remove.setAttribute('aria-label', 'Удалить ' + item.label);
        remove.onmousedown = retain;
        remove.onclick = () => choose(item.value);
        tag.append(make('span', 'tag-label', item.label), remove);
        selection.insertBefore(tag, field);
      }
    }
    list.replaceChildren();
    list.hidden = !open;
    field.removeAttribute('aria-activedescendant');
    if (!open) return;
    list.setAttribute('aria-multiselectable', String(!!props.multiple));
    list.setAttribute('aria-label', field.getAttribute('aria-label'));
    if (props.loading || !state.filteredOptions.length) {
      active = undefined;
      list.append(make('div', 'empty', props.loading ? 'Загрузка' : 'Нет вариантов'));
      place();
      return;
    }

    let i = 0;
    for (const group of state.filteredGroups) {
      if (group.label) {
        const title = make('div', 'group-label', group.label);
        title.className = classes.groupLabel ?? '';
        list.append(title);
      }
      for (const item of group.options) {
        const option = make('div');
        option.className = classes.option ?? '';
        option.id = list.id + '-' + i++;
        option.dataset.value = item.value;
        option.setAttribute('role', 'option');
        option.setAttribute('aria-disabled', String(!!item.disabled));
        const selected = state.values.includes(item.value);
        option.setAttribute('aria-selected', String(selected));
        option.append(make('span', 'option-label', item.label));
        const check = make('span', 'option-check');
        check.className = classes.mark ?? '';
        check.setAttribute('aria-hidden', 'true');
        if (selected) icon(check, 'check', '✓');
        option.append(check);
        option.onclick = () => choose(item.value);
        list.append(option);
      }
    }
    const available = state.filteredOptions.filter((o) => !o.disabled);
    if (!available.some((o) => o.value === active))
      active = (available.find((o) => state.values.includes(o.value)) ?? available[0])?.value;
    place();
    highlight();
  }
  box.onclick = (e) => {
    if (e.target.closest('button')) return;
    field.focus();
    setOpen((props.showSearch && e.target === field) || !open);
  };
  function retain(event) {
    event.preventDefault();
  }
  list.onmousedown = retain;
  clear.onmousedown = retain;
  clear.onclick = () => {
    if (!props.disabled) {
      events.change(props.multiple ? [] : '');
      search('');
      field.focus();
      render();
    }
  };
  root.onfocusout = (e) => {
    if (!root.contains(e.relatedTarget)) setOpen(false);
  };
  field.oninput = () => {
    if (props.disabled || !props.showSearch) return;
    search(field.value);
    active = undefined;
    if (!open) setOpen(true);
    else render();
  };
  field.onkeydown = (e) => {
    if (e.isComposing || props.disabled) return;
    const key = e.key;
    if (key === 'Escape' && open) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
      return;
    }
    if (key === 'Backspace' && !query && props.multiple && state.values.length) {
      choose(state.values.at(-1));
      return;
    }
    if (key === 'Enter' || (key === ' ' && !props.showSearch)) {
      e.preventDefault();
      if (!open) setOpen(true);
      else if (active !== undefined) choose(active);
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) return;
    if ((key === 'Home' || key === 'End') && (!open || props.showSearch)) return;
    e.preventDefault();
    const wasOpen = open;
    setOpen(true);
    const choices = state.filteredOptions.filter((o) => !o.disabled);
    if (!choices.length || props.loading) return;
    const index = choices.findIndex((o) => o.value === active);
    const last = choices.length - 1;
    const position =
      key === 'Home'
        ? 0
        : key === 'End'
          ? last
          : !wasOpen
            ? key === 'ArrowUp'
              ? last
              : Math.max(index, 0)
            : (index + (key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length;
    active = choices[position].value;
    highlight();
  };
  return {
    update(next) {
      props = next;
      if (props.disabled && open) setOpen(false);
      else render();
    },
    destroy() {
      win.removeEventListener('resize', place);
      doc.removeEventListener('scroll', place, true);
      doc.removeEventListener('pointerdown', outside, true);
      root.onfocusout = null;
      root.replaceChildren();
    },
  };
}
