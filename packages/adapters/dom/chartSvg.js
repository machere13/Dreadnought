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
