import { applySlot } from './slots.js';
import { getSteppedRange, getSteppedValue, getNavigationDirection } from '@dreadnought/core';
import { node } from './forms.js';
export function mountSlider(root, change) {
  const slot = (tag, name) => {
    const el = node(root, tag);
    el.dataset.slot = name;
    return el;
  };
  slot('div', 'rail');
  slot('div', 'track');
  let settings,
    grid,
    values,
    initial,
    stored,
    points,
    drag,
    form,
    last = 0;
  const thumbs = [],
    fields = [],
    marks = new Map();
  const disabled = () => settings.disabled || fields[0]?.matches(':disabled');
  const controlled = () => (settings.range ? settings.values : settings.value);
  function reset(e) {
    queueMicrotask(() => {
      if (!e.defaultPrevented && root.isConnected && controlled() === undefined) {
        stored = initial;
        paint();
      }
    });
  }
  function request(index, value) {
    if (disabled()) return;
    const next = settings.range
      ? getSteppedRange(values, grid, { index, value })
      : getSteppedValue(value, grid);
    if (Array.isArray(next) ? next.every((v, i) => v === values[i]) : next === values[0]) return;
    if (controlled() === undefined) {
      stored = next;
      paint();
    }
    change(Array.isArray(next) ? [...next] : next);
  }
  function closest(value) {
    if (!settings.range) return 0;
    const delta = Math.abs(values[0] - value) - Math.abs(values[1] - value);
    return delta === 0 ? last : delta < 0 ? 0 : 1;
  }
  function key(e, index) {
    const { orientation, step } = settings;
    if (
      disabled() ||
      e.defaultPrevented ||
      e.isComposing ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey
    )
      return;
    const direction =
      getNavigationDirection(e.key, { orientation }) ??
      (orientation === 'horizontal'
        ? getNavigationDirection(e.key, { homeEnd: false })
        : undefined);
    if (!direction) return;
    e.preventDefault();
    const sign = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : -1;
    const value = values[index];
    const next =
      direction === 'first'
        ? grid.min
        : direction === 'last'
          ? grid.max
          : step === null
            ? points[points.indexOf(value) + sign]
            : value + sign * step;
    if (next != null) request(index, next);
  }
  function paint() {
    const { orientation, range, label, name, form: formId, min, max, step } = settings;
    const current = controlled() ?? stored;
    const first = getSteppedValue(min, grid),
      upper = getSteppedValue(max, grid);
    values = range ? getSteppedRange(current, grid) : [getSteppedValue(current, grid)];
    const span = (step === null ? max : upper) - min;
    const pct = (v) => (span === 0 ? 0 : (100 * (v - min)) / span) + '%';
    const prop = (el, k, v) => el.style.setProperty('--dreadnought-slider-' + k, v);
    prop(root, 'start', range ? pct(values[0]) : '0%');
    prop(root, 'progress', pct(values.at(-1)));
    root.dataset.orientation = orientation;
    while (thumbs.length > values.length) {
      thumbs.pop().remove();
      fields.pop().remove();
    }
    values.forEach((v, i) => {
      if (!thumbs[i]) {
        const thumb = slot('div', 'thumb');
        thumb.dataset.index = String(i);
        thumb.setAttribute('role', 'slider');
        thumb.onfocus = () => {
          last = i;
        };
        thumb.onkeydown = (e) => key(e, i);
        thumbs.push(thumb);
        const field = slot('input', 'field');
        field.type = 'hidden';
        fields.push(field);
      }
      const thumb = thumbs[i],
        field = fields[i];
      field.name = name ?? '';
      field.value = String(v);
      field.disabled = settings.disabled;
      if (formId) field.setAttribute('form', formId);
      else field.removeAttribute('form');
      thumb.tabIndex = disabled() ? -1 : 0;
      prop(thumb, 'thumb-progress', pct(v));
      for (const [k, val] of Object.entries({
        label: range ? label + (i ? ' до' : ' от') : label,
        orientation,
        valuemin: i ? values[0] : first,
        valuemax: range && !i ? values[1] : upper,
        valuenow: v,
        disabled: !!disabled(),
      }))
        thumb.setAttribute('aria-' + k, String(val));
      const tooltip = settings.tooltip;
      const formatted = tooltip && tooltip.formatter?.(v);
      if (tooltip === false) thumb.removeAttribute('title');
      else thumb.title = formatted ?? String(v);
      if (typeof formatted === 'string') thumb.setAttribute('aria-valuetext', formatted);
      else thumb.removeAttribute('aria-valuetext');
      const content = settings.renderThumb?.(v, i) ?? '';
      if (thumb.textContent !== content) thumb.textContent = content;
    });
    root.toggleAttribute('data-disabled', !!disabled());
    if (form !== fields[0].form) {
      form?.removeEventListener('reset', reset);
      form = fields[0].form;
      form?.addEventListener('reset', reset);
    }
    for (const [value, button] of marks)
      if (!points.includes(value)) {
        marks.delete(value);
        button.remove();
      }
    for (const v of points) {
      if (!marks.has(v)) {
        const b = slot('button', 'mark');
        b.type = 'button';
        b.tabIndex = -1;
        b.onclick = () => {
          const index = closest(v);
          thumbs[index].focus();
          request(index, v);
        };
        marks.set(v, b);
      }
      const button = marks.get(v);
      button.textContent = settings.marks[v];
      button.disabled = !!disabled();
      button.toggleAttribute('data-active', (!range || values[0] <= v) && v <= values.at(-1));
      prop(button, 'mark-progress', pct(v));
    }
    applySlot(root, settings.slotProps?.root);
    for (const el of root.children) applySlot(el, settings.slotProps?.[el.dataset.slot]);
  }
  function pointerValue(e) {
    const rect = root.getBoundingClientRect();
    const vertical = settings.orientation === 'vertical';
    const t = vertical
      ? (rect.bottom - e.clientY) / (rect.height || 1)
      : (e.clientX - rect.left) / (rect.width || 1);
    const end = settings.step === null ? grid.max : getSteppedValue(grid.max, grid);
    return grid.min + (end - grid.min) * Math.max(0, Math.min(1, t));
  }
  root.onpointerdown = (e) => {
    if (e.button !== 0 || disabled() || drag || e.target.closest('button')) return;
    const value = pointerValue(e);
    const index =
      e.target.dataset.index === undefined ? closest(value) : Number(e.target.dataset.index);
    drag = { index, id: e.pointerId };
    root.setPointerCapture(e.pointerId);
    thumbs[index].focus({ preventScroll: true });
    request(index, value);
  };
  root.onpointermove = (e) => {
    if (drag?.id === e.pointerId) request(drag.index, pointerValue(e));
  };
  root.onlostpointercapture = (e) => {
    if (drag?.id === e.pointerId) drag = undefined;
  };
  return {
    update(next) {
      const { min, max, step, range } = next;
      if (!settings || settings.range !== range) {
        last = 0;
        drag = undefined;
        initial = range ? (next.defaultValues ?? [min, max]) : (next.defaultValue ?? min);
        stored = initial;
      }
      settings = next;
      points = Object.keys(next.marks ?? {})
        .map(Number)
        .filter((v) => v >= min && v <= max)
        .sort((a, b) => a - b);
      grid = { min, max, step, points };
      root.className = next.classes?.root ?? '';
      paint();
    },
    destroy() {
      form?.removeEventListener('reset', reset);
      root.onpointerdown = root.onpointermove = root.onlostpointercapture = null;
      root.replaceChildren();
    },
  };
}
