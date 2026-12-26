const fmt = new Intl.NumberFormat('ru-RU', { maximumSignificantDigits: 6 });
export const number = (value) => (value == null ? '—' : fmt.format(value));
export function svg(parent, name, attrs, text) {
  const element = parent.ownerDocument.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [key, value] of Object.entries(attrs))
    if (value != null) element.setAttribute(key, String(value));
  if (text != null) element.textContent = text;
  parent.append(element);
  return element;
}
export function hint(mark, label) {
  svg(mark, 'title', {}, label);
  mark.setAttribute('aria-label', label);
}
export function paint(c, index) {
  return {
    class: c['series' + index],
    fill: c['series' + index]
      ? 'var(--bar-series-color)'
      : ['#5186cc', '#ba7438', '#3a917e', '#af67ad', '#7777cc', '#9a963b'][index],
  };
}

export function canvas(parent, opts, width, height) {
  return svg(parent, 'svg', {
    width,
    height,
    class: opts.classes.plot,
    role: 'img',
    'aria-label': opts.label,
  });
}
export function text(g, x, y, label, anchor = 'middle') {
  return svg(g, 'text', { x, y, fill: 'currentColor', 'text-anchor': anchor }, label);
}
export function line(g, x1, y1, x2, y2, attrs = {}) {
  return svg(g, 'line', { x1, y1, x2, y2, stroke: 'currentColor', ...attrs });
}
export function caption(g, x, y, label, space, anchor) {
  const max = Math.max(2, Math.floor(space / 8));
  if (label.length <= max) return text(g, x, y, label, anchor);
  hint(text(g, x, y, label.slice(0, max - 1) + '…', anchor), label);
}

export function formatter(format) {
  return (value) => (value == null || !format ? number(value) : format(value));
}
