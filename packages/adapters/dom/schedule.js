import { svg } from './chartSvg.js';
import {
  parseCalendarDate,
  isCalendarDateAllowed,
  getCalendarGrid,
  searchCalendarDate,
  getCalendarRange,
  parseClockTime,
  formatClockTime,
  isClockTimeAllowed,
  getTimeOptions,
  getTimeSelection,
} from '@dreadnought/core';
import { bindTrigger } from './index.js';

let sequence = 0;
const keys = {
  ArrowLeft: 'previousDay',
  ArrowRight: 'nextDay',
  ArrowUp: 'previousWeek',
  ArrowDown: 'nextWeek',
  Home: 'weekStart',
  End: 'weekEnd',
  PageUp: 'previousMonth',
  PageDown: 'nextMonth',
};
const clock = (s) => (s?.length === 5 ? s + ':00' : s);
const today = () =>
  new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
export const mountDatePicker = (root, change, openChange) => mount(root, change, false, openChange);
export const mountTimePicker = (root, change, openChange) => mount(root, change, true, openChange);
function mount(root, change, time, openChange) {
  let localOpen = false,
    draftInvalid = false;
  const doc = root.ownerDocument;
  let opts = {},
    c = {},
    value = '',
    active,
    rangeStart,
    selection;
  function el(parent, tag, slot, text) {
    const node = parent.appendChild(doc.createElement(tag));
    if (slot) {
      node.dataset.slot = slot;
      node.className = c[slot] ?? '';
    }
    if (text != null) node.textContent = text;
    return node;
  }
  function button(parent, text, label, fn, slot = 'button') {
    const b = el(parent, 'button', slot, text);
    b.dataset.ui = 'button';
    b.type = 'button';
    b.setAttribute('aria-label', label);
    b.onclick = fn;
    return b;
  }
  const fields = el(root, 'div', time ? 'field' : 'fields');
  function input() {
    const field = time ? fields : el(fields, 'div', 'field');
    const wrap = el(field, 'div', 'input');
    wrap.dataset.ui = 'input';
    const node = el(wrap, 'input', 'control');
    node.placeholder = time ? 'ЧЧ:ММ' : 'ГГГГ-ММ-ДД';
    node.onchange = () => {
      if (panel.hidden) submit();
    };
    node.onkeydown = (e) => {
      if (e.isComposing || e.ctrlKey || e.metaKey) return;
      if (e.key === 'Enter' && !e.altKey) {
        e.preventDefault();
        submit();
      }
      if (e.key === 'ArrowDown' && e.altKey) {
        e.preventDefault();
        open.click();
      }
      if (e.key === 'Escape') {
        reset();
        invalid(false);
      }
    };
    return node;
  }
  const first = input(),
    last = time ? null : input();
  const endField = last?.parentElement.parentElement;
  const actions = el(fields, 'div', 'actions');
  const clear = button(actions, '×', 'Очистить', () => {
    commit('');
    first.focus();
  });
  const open = button(actions, '▾', time ? 'Выбрать время' : 'Открыть календарь');
  clear.dataset.action = 'clear';
  open.dataset.action = time ? 'clock' : 'calendar';
  const error = el(root, 'span', 'error');
  error.setAttribute('role', 'alert');
  const panel = el(root, 'div', 'popup');
  panel.id = 'dn-schedule-' + ++sequence;
  panel.tabIndex = -1;
  panel.setAttribute('role', 'dialog');
  open.setAttribute('aria-controls', panel.id);
  open.setAttribute('aria-expanded', 'false');
  open.setAttribute('aria-haspopup', 'dialog');
  const trigger = bindTrigger(open, panel, {
    tooltip: false,
    delay: 0,
    get placement() {
      return opts.placement ?? 'bottom';
    },
    requestOpen(show) {
      if (opts.open === undefined) localOpen = show;
      openChange?.(show);
      return opts.open === undefined;
    },
    onOpen(show) {
      rangeStart = null;
      if (!show) {
        if (time) reset();
        panel.replaceChildren();
        return;
      }
      if (time) {
        selection = parseClockTime(clock(value)) ?? { hour: null, minute: null, second: null };
        if (!opts.showSeconds && selection.second) selection.second = 0;
        drawTime('hour');
      } else {
        active = value.split('/')[0];
        if (!parseCalendarDate(active)) active = today();
        if (opts.minDate && active < opts.minDate) active = opts.minDate;
        if (opts.maxDate && active > opts.maxDate) active = opts.maxDate;
        drawCalendar();
      }
    },
  });
  function invalid(flag) {
    draftInvalid = flag;
    root.toggleAttribute('data-invalid', flag || !!opts.invalid);
    error.textContent = flag ? (time ? 'Недоступное время' : 'Недоступная дата') : '';
    error.style.display = flag ? '' : 'none';
    for (const node of [first, last])
      node?.setAttribute('aria-invalid', String(flag || !!opts.invalid));
  }
  function reset() {
    first.value = time
      ? opts.showSeconds
        ? clock(value)
        : value.slice(0, 5)
      : value.split('/')[0];
    if (last) last.value = value.split('/')[1] ?? '';
    clear.style.display = value && opts.allowClear !== false && !opts.readOnly ? '' : 'none';
  }
  function commit(next) {
    if (opts.disabled || opts.readOnly) return reset();
    trigger.close();
    invalid(false);
    const changed = value !== next;
    value = opts.value ?? next;
    reset();
    if (changed) change(next);
  }
  function submit() {
    if (opts.readOnly || opts.disabled) return reset();
    const start = first.value.trim(),
      end = opts.range ? last.value.trim() : '';
    if (!start && !end) return commit('');
    if (time) {
      const t = clock(start),
        p = parseClockTime(t);
      if (
        !p ||
        (opts.showSeconds ? start.length !== 8 || p.second % (opts.secondStep ?? 1) : p.second) ||
        p.minute % opts.minuteStep ||
        p.hour % opts.hourStep ||
        !isClockTimeAllowed(t, opts)
      )
        return invalid(true);
      return commit(t);
    }
    if (!parseCalendarDate(start) || !isCalendarDateAllowed(start, opts)) return invalid(true);
    if (opts.range) {
      if (!end && doc.activeElement === first) {
        last.focus();
        return;
      }
      if (
        !parseCalendarDate(end) ||
        end < start ||
        !isCalendarDateAllowed(end, opts, start) ||
        !isCalendarDateAllowed(end, opts)
      )
        return invalid(true);
    }
    commit(end ? start + '/' + end : start);
  }
  function navigate(action) {
    const search = searchCalendarDate(
      active,
      action,
      opts,
      opts.weekStartsOn ?? 1,
      rangeStart ?? undefined,
    );
    for (let i = 0; i < 366; i++) {
      const result = search.next();
      if (result.done) {
        active = result.value;
        drawCalendar();
        break;
      }
    }
  }
  function choose(date) {
    if (!opts.range) return commit(date);
    const { start, end } = getCalendarRange({ start: rangeStart, end: null }, date, opts);
    if (end) return commit(start + '/' + end);
    rangeStart = start;
    active = date;
    drawCalendar();
  }
  function drawCalendar() {
    panel.replaceChildren();
    const header = el(panel, 'div', 'header');
    button(header, '‹', 'Предыдущий месяц', () => navigate('previousMonth'));
    const title = el(
      header,
      'span',
      null,
      new Date(active + 'T12:00Z').toLocaleString(opts.locale ?? 'ru', {
        month: 'long',
        timeZone: 'UTC',
      }),
    );
    title.setAttribute('aria-live', 'polite');
    el(header, 'span', null, active.slice(0, 4));
    button(header, '›', 'Следующий месяц', () => navigate('nextMonth'));
    const grid = el(panel, 'div', 'grid');
    grid.setAttribute('role', 'grid');
    let row = el(grid, 'div');
    row.setAttribute('role', 'row');
    const weekday = new Intl.DateTimeFormat(opts.locale ?? 'ru', {
      weekday: 'short',
      timeZone: 'UTC',
    });
    for (let i = 0; i < 7; i++) {
      const label = weekday.format(Date.UTC(2023, 0, 1 + (opts.weekStartsOn ?? 1) + i));
      el(row, 'span', null, label).setAttribute('role', 'columnheader');
    }
    const [from, to] = rangeStart ? [rangeStart] : value.split('/');
    const current = today();
    let focus;
    getCalendarGrid(active, opts.weekStartsOn ?? 1).forEach(({ date, inMonth }, i) => {
      if (i % 7 === 0) {
        row = el(grid, 'div');
        row.setAttribute('role', 'row');
      }
      const cell = el(row, 'div');
      cell.setAttribute('role', 'gridcell');
      if (!date) return;
      const selected = date === from || date === to;
      cell.setAttribute('aria-selected', String(selected));
      cell.toggleAttribute('data-selected', selected);
      cell.toggleAttribute('data-range', date > from && date < to);
      cell.toggleAttribute('data-outside', !inMonth);
      cell.toggleAttribute('data-today', date === current);
      const b = button(cell, String(Number(date.slice(-2))), date, () => choose(date), 'day');
      b.disabled = !!opts.readOnly || !isCalendarDateAllowed(date, opts, rangeStart ?? undefined);
      b.tabIndex = -1;
      if (!b.disabled && (!focus || date === active)) focus = b;
      b.onkeydown = (e) => {
        if (keys[e.key]) {
          e.preventDefault();
          active = date;
          navigate(keys[e.key]);
        }
      };
    });
    if (focus) {
      focus.tabIndex = 0;
      focus.focus({ preventScroll: true });
    } else header.firstChild.focus();
  }
  function drawTime(focusPart) {
    panel.replaceChildren();
    const columns = el(panel, 'div', 'columns');
    let target;
    for (const part of opts.showSeconds ? ['hour', 'minute', 'second'] : ['hour', 'minute']) {
      const col = el(columns, 'div', 'column');
      col.setAttribute('role', 'listbox');
      col.setAttribute(
        'aria-label',
        part === 'hour' ? 'Часы' : part === 'minute' ? 'Минуты' : 'Секунды',
      );
      let selected;
      for (const option of getTimeOptions(part, selection, opts)) {
        const b = button(
          col,
          option.label,
          option.label,
          () => {
            selection = getTimeSelection(selection, part, option.value, opts);
            if (Object.values(selection).some((v) => v === null)) return;
            const draft = formatClockTime(selection);
            first.value = opts.showSeconds ? draft : draft.slice(0, 5);
            invalid(false);
            drawTime(part);
          },
          'option',
        );
        b.disabled = !!opts.readOnly || option.disabled;
        b.dataset.action = 'option';
        b.setAttribute('role', 'option');
        b.tabIndex = -1;
        b.setAttribute('aria-selected', String(option.value === selection[part]));
        if (!b.disabled && (!selected || option.value === selection[part])) selected = b;
        b.dataset.timePart = part;
        b.dataset.timeValue = String(option.value);
        b.onkeydown = (e) => {
          if (e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const neighbor =
              e.key === 'ArrowRight' ? col.nextElementSibling : col.previousElementSibling;
            neighbor?.querySelector('button[tabindex="0"]')?.focus();
            return;
          }
          if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
          e.preventDefault();
          const list = Array.from(col.querySelectorAll('button:enabled'));
          const next =
            e.key === 'Home'
              ? list[0]
              : e.key === 'End'
                ? list.at(-1)
                : list[list.indexOf(b) + (e.key === 'ArrowUp' ? -1 : 1)];
          if (next) {
            col.querySelector('button[tabindex="0"]')?.setAttribute('tabindex', '-1');
            next.tabIndex = 0;
            next.focus();
          }
        };
      }
      if (selected) {
        selected.tabIndex = 0;
        col.scrollTop = selected.offsetTop - col.offsetTop;
        if (part === focusPart) target = selected;
      }
    }
    const footer = el(panel, 'div', 'footer');
    const confirm = button(footer, 'Подтвердить', 'Подтвердить время', submit, 'confirm');
    confirm.disabled = opts.readOnly || draftInvalid || !first.value;
    (target ?? panel).focus({ preventScroll: true });
  }
  return {
    update(options) {
      const old = opts;
      opts = time
        ? {
            ...options,
            minTime: clock(options.minTime),
            maxTime: clock(options.maxTime),
            disabledTime: { hours: options.disabledHours, ...options.disabledTime },
          }
        : { ...options, range: options.mode ? options.mode === 'range' : options.range };
      c = opts.classes;
      root.className = c.root ?? '';
      root.dataset.ui = time ? 'time-picker' : 'date-picker';
      root.toggleAttribute('data-disabled', opts.disabled);
      if (c.icon && c !== old.classes) {
        for (const [button, key] of [
          [clear, 'close'],
          [open, 'open'],
        ]) {
          button.replaceChildren();
          const holder = el(button, 'span', 'icon');
          holder.className = '';
          holder.setAttribute('aria-hidden', 'true');
          const icon = el(holder, 'span');
          icon.className = c.icon;
          icon.dataset.ui = 'icon';
          svg(svg(icon, 'svg', { viewBox: c[key + 'Box'], fill: 'currentColor' }), 'path', {
            d: c[key + 'Path'],
          });
        }
      }
      if (endField) {
        if (opts.range) fields.insertBefore(endField, actions);
        else endField.remove();
      }
      for (const node of root.querySelectorAll('[data-slot]'))
        if (node.dataset.slot !== 'icon') node.className = c[node.dataset.slot] ?? '';
      for (const node of [first, last])
        if (node) {
          node.disabled = opts.disabled;
          node.readOnly = !!opts.readOnly;
          node.required = !!opts.required;
        }
      open.disabled = !!opts.disabled;
      clear.disabled = open.disabled || !!opts.readOnly;
      const placeholder =
        opts.placeholder ?? (time ? (opts.showSeconds ? 'ЧЧ:ММ:СС' : 'ЧЧ:ММ') : 'ГГГГ-ММ-ДД');
      first.placeholder = Array.isArray(placeholder) ? placeholder[0] : placeholder;
      if (last) last.placeholder = Array.isArray(placeholder) ? placeholder[1] : placeholder;
      first.setAttribute('aria-label', opts.label);
      panel.setAttribute('aria-label', opts.label);
      if (last) {
        last.setAttribute('aria-label', opts.label + ' — конец');
      }
      const initial = !old.classes;
      if (initial) localOpen = !!opts.defaultOpen;
      const changed =
        initial ||
        old.value !== opts.value ||
        old.range !== opts.range ||
        old.showSeconds !== opts.showSeconds;
      if (changed) {
        value = opts.value ?? (initial ? (opts.defaultValue ?? '') : value);
        reset();
        invalid(false);
      } else {
        invalid(draftInvalid);
        clear.style.display = value && opts.allowClear !== false && !opts.readOnly ? '' : 'none';
      }
      if (open.disabled) localOpen = false;
      const visible = !open.disabled && (opts.open ?? localOpen);
      if (!panel.hidden && visible && (changed || old.placement !== opts.placement))
        trigger.sync(false);
      if (visible && !panel.hidden) {
        if (time) drawTime('hour');
        else drawCalendar();
      } else trigger.sync(visible, panel.contains(doc.activeElement));
    },
    destroy() {
      trigger.destroy();
      root.replaceChildren();
    },
  };
}
