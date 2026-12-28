import { applySlot } from './slots.js';
import { getSelectState, getVirtualWindow } from '@dreadnought/core';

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
  function icon(host, name, fallback, content) {
    if (content !== undefined) {
      host.textContent = content;
      return;
    }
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
  box.dataset.ui = 'select';
  root.append(box, hidden, list);
  let props,
    state,
    open = false,
    query = '',
    active,
    localValue,
    form,
    windowRows;
  function resetForm(e) {
    queueMicrotask(() => {
      if (!e.defaultPrevented && root.isConnected) {
        localValue = props.defaultValue;
        search('');
        render();
      }
    });
  }
  function publish(value) {
    if (props.value === undefined) localValue = value;
    events.change(value);
  }
  function place() {
    const rect = box.getBoundingClientRect();
    const width = Math.min(rect.width, win.innerWidth);
    const below = win.innerHeight - rect.bottom - 4;
    const above = rect.top - 4;
    const top = props.placement?.startsWith('top');
    const alignRight = props.placement?.endsWith('Right');
    const maxHeight = props.virtual?.height ?? 300;
    const flip =
      props.autoAdjustOverflow !== false &&
      (top ? above : below) < Math.min(maxHeight, list.scrollHeight)
        ? above > below
        : !!top;
    Object.assign(list.style, {
      position: 'fixed',
      zIndex: '1000',
      left:
        Math.max(0, Math.min(alignRight ? rect.right - width : rect.left, win.innerWidth - width)) +
        'px',
      width: width + 'px',
      top: flip ? 'auto' : rect.bottom + 4 + 'px',
      bottom: flip ? win.innerHeight - rect.top + 4 + 'px' : 'auto',
      maxHeight: Math.max(0, Math.min(maxHeight, flip ? above : below)) + 'px',
      overflow: 'auto',
    });
  }

  function search(next) {
    if (next === query) return;
    query = next;
    events.search(query);
  }
  function setOpen(value, sync = false) {
    if (open === value || (value && props.disabled)) return;
    if (!sync && props.open !== undefined) {
      events.open(value);
      render();
      return;
    }
    open = value;
    active = undefined;
    if (!open) search('');
    win[open ? 'addEventListener' : 'removeEventListener']('resize', place);
    doc[open ? 'addEventListener' : 'removeEventListener']('scroll', place, true);
    doc[open ? 'addEventListener' : 'removeEventListener']('pointerdown', outside, true);
    if (!sync) events.open(open);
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
      publish(
        state.values.includes(value)
          ? state.values.filter((v) => v !== value)
          : [...state.values, value],
      );
      search('');
      render();
    } else {
      if (!state.values.includes(value)) publish(value);
      if (!open) render();
      else setOpen(false);
    }
    field.focus();
  }
  function highlight(scroll = true) {
    if (windowRows) windowRows(scroll);
    const rows = list.querySelectorAll('[role=option]');
    field.removeAttribute('aria-activedescendant');
    for (const row of rows) {
      const current = row.dataset.value === active;
      row.toggleAttribute('data-active', current);
      if (current) {
        field.setAttribute('aria-activedescendant', row.id);
        if (!windowRows && scroll) row.scrollIntoView?.({ block: 'nearest' });
      }
    }
  }
  function render() {
    const value = props.value === undefined ? localValue : props.value;
    state = getSelectState({ ...props, value: value === '' ? null : value, query });
    clear.setAttribute('aria-label', props.clearLabel ?? 'Очистить выбор');
    if (form !== field.form) {
      form?.removeEventListener('reset', resetForm);
      form = field.form;
      form?.addEventListener('reset', resetForm);
    }
    const classes = props.classes ?? {};
    icon(toggle, 'down', '⌄', props.indicator);
    icon(clear, 'close', '×', props.clearContent);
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
    const limit = props.maxTagCount ?? Infinity;
    if (props.maxTagCount !== undefined && (!Number.isSafeInteger(limit) || limit < 0))
      throw new RangeError('maxTagCount must be a nonnegative integer');
    for (const [index, item] of state.selectedOptions.entries()) {
      if (props.name) {
        const input = make('input');
        input.type = 'hidden';
        input.name = props.name;
        input.value = item.value;
        input.disabled = state.disabled;
        hidden.append(input);
      }
      if (props.multiple && index < limit) {
        const tag = make('span', 'tag');
        const remove = make('button', 'remove', '×');
        remove.type = 'button';
        remove.className = classes.clear ?? '';
        icon(remove, 'close', '×', props.removeContent);
        remove.disabled = state.disabled || !!item.disabled;
        remove.setAttribute('aria-label', props.removeLabel?.(item) ?? 'Удалить ' + item.label);
        remove.onmousedown = retain;
        remove.onclick = () => choose(item.value);
        tag.append(make('span', 'tag-label', props.tagRender?.(item) ?? item.label), remove);
        selection.insertBefore(tag, field);
      }
    }
    if (props.multiple && state.selectedOptions.length > limit)
      selection.insertBefore(
        make('span', 'tag', '+' + (state.selectedOptions.length - limit)),
        field,
      );
    windowRows = undefined;
    list.onscroll = null;
    list.replaceChildren();
    list.hidden = !open;
    for (const [key, el] of Object.entries({
      root: box,
      popup: list,
      control: field,
      selection,
      indicator: toggle,
      clear,
    }))
      applySlot(el, props.slotProps?.[key]);
    field.removeAttribute('aria-activedescendant');
    if (!open) return;
    list.setAttribute('aria-multiselectable', String(!!props.multiple));
    list.setAttribute('aria-label', field.getAttribute('aria-label'));
    if (props.loading || !state.filteredOptions.length) {
      active = undefined;
      const status = make(
        'div',
        props.loading ? 'loading' : 'empty',
        props.loading
          ? (props.loadingContent ?? 'Загрузка…')
          : (props.emptyContent ?? 'Нет вариантов'),
      );
      status.setAttribute('role', 'status');
      list.append(status);
      place();
      return;
    }

    function optionNode({ item, index, label }) {
      if (!item) {
        const title = make('div', 'group-label', label);
        title.className = classes.groupLabel ?? '';
        return title;
      }

      const option = make('div');
      option.className = classes.option ?? '';
      applySlot(option, props.slotProps?.option);
      option.id = list.id + '-' + index;
      option.dataset.value = item.value;
      option.setAttribute('role', 'option');
      option.setAttribute('aria-disabled', String(!!item.disabled));
      const selected = state.values.includes(item.value);
      option.setAttribute('aria-selected', String(selected));
      option.append(make('span', 'option-label', props.optionRender?.(item) ?? item.label));
      const check = make('span', 'option-check');
      check.className = classes.mark ?? '';
      check.setAttribute('aria-hidden', 'true');
      if (selected) icon(check, 'check', '✓');
      option.append(check);
      option.onclick = () => choose(item.value);

      if (label) option.setAttribute('aria-label', label + ' ' + item.label);
      option.setAttribute('aria-posinset', String(index + 1));
      option.setAttribute('aria-setsize', String(state.filteredOptions.length));
      return option;
    }
    const rows = [];
    let i = 0;
    for (const group of state.filteredGroups) {
      if (group.label) rows.push({ label: group.label });
      for (const item of group.options) rows.push({ item, index: i++, label: group.label });
    }
    if (props.virtual) {
      const { height = 256, itemHeight = 36, overscan = 3 } = props.virtual;
      const spacer = make('div', 'viewport');
      Object.assign(spacer.style, {
        position: 'relative',
        height: rows.length * itemHeight + 'px',
        flex: 'none',
        width: '100%',
      });
      list.append(spacer);
      const indicesByValue = new Map();
      rows.forEach((row, index) => {
        if (row.item) indicesByValue.set(row.item.value, index);
      });
      let last = '';
      windowRows = (scroll) => {
        const activeIndex = indicesByValue.get(active) ?? -1;
        const view = getVirtualWindow({
          count: rows.length,
          itemHeight,
          height: Math.min(height, list.clientHeight || height),
          overscan,
          scrollTop: list.scrollTop,
          activeIndex: scroll && activeIndex >= 0 ? activeIndex : undefined,
        });
        if (scroll && view.scrollTop !== list.scrollTop) list.scrollTop = view.scrollTop;
        const key = [view.start, view.end, activeIndex].join('/');
        if (last === key) return;
        last = key;
        const indices = [];
        for (let i = view.start; i < view.end; i++) indices.push(i);
        if (activeIndex >= 0 && activeIndex < view.start) indices.unshift(activeIndex);
        if (activeIndex >= view.end) indices.push(activeIndex);
        spacer.replaceChildren(
          ...indices.map((index) => {
            const el = optionNode(rows[index]);
            Object.assign(el.style, {
              position: 'absolute',
              top: index * itemHeight + 'px',
              height: itemHeight + 'px',
              minHeight: '0',
              width: '100%',
              boxSizing: 'border-box',
              overflow: 'hidden',
            });
            return el;
          }),
        );
      };
      list.onscroll = () => highlight(false);
    } else for (const row of rows) list.append(optionNode(row));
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
      publish(props.multiple ? [] : '');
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
    if (!open) return;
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
      const first = !props;
      if (first || props.multiple !== next.multiple) localValue = next.defaultValue;
      props = next;
      const target = !props.disabled && (props.open ?? (first ? !!props.defaultOpen : open));
      if (target !== open) setOpen(target, true);
      else render();
    },
    destroy() {
      win.removeEventListener('resize', place);
      doc.removeEventListener('scroll', place, true);
      doc.removeEventListener('pointerdown', outside, true);
      form?.removeEventListener('reset', resetForm);
      list.onscroll = null;
      root.onfocusout = null;
      root.replaceChildren();
    },
  };
}
