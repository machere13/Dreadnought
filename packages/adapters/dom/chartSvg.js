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
export function getChartSeriesIndex(id, count) {
  let hash = 0;
  for (const character of id) {
    hash = (Math.imul(hash, 31) + character.codePointAt(0)) >>> 0;
  }
  return hash % count;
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
  const el = text(g, x, y, label.slice(0, max - 1) + '…', anchor);
  hint(el, label);
  return el;
}

export function formatter(format) {
  return (value) => (value == null || !format ? number(value) : format(value));
}

export function enableChartKeys(viewport, restoreIndex = -1, activate) {
  viewport.onscroll = null;
  const marks = [
    ...viewport.querySelectorAll(
      'svg [aria-label]:not(text):not(svg), [data-ui=funnel-stage], [data-ui=heatmap-cell], [data-ui=candlestick-candle], [data-ui=waterfall-step], [data-ui=box-plot-group], [data-ui=sankey-item], [data-ui=treemap-tile]',
    ),
  ].filter(
    (mark) =>
      !mark.closest('[aria-hidden=true]') &&
      ([
        'radar-point',
        'box-plot-group',
        'treemap-tile',
        'sankey-item',
        'candlestick-candle',
        'waterfall-step',
        'heatmap-cell',
      ].includes(mark.dataset.ui) ||
        mark.dataset.ui === 'funnel-stage' ||
        mark.querySelector(':scope > title')),
  );
  if (!marks.length) return;
  const tip = viewport.ownerDocument.createElement('span');
  const hide = () => {
    activate?.(null);
    tip.hidden = true;
  };
  hide();
  tip.setAttribute('aria-hidden', 'true');
  Object.assign(tip.style, {
    position: 'fixed',
    zIndex: '1000',
    pointerEvents: 'none',
    maxWidth: 'min(300px,90vw)',
    padding: '6px 10px',
    background: 'Canvas',
    color: 'CanvasText',
    border: '1px solid currentColor',
    borderRadius: '6px',
    whiteSpace: 'pre-line',
    overflowWrap: 'anywhere',
  });
  viewport.append(tip);
  viewport.onscroll = () => {
    hide();
  };
  let current = Math.max(0, Math.min(restoreIndex, marks.length - 1));
  for (const [index, mark] of marks.entries()) {
    mark.ownerSVGElement?.setAttribute('role', 'group');
    if (mark.tagName !== 'BUTTON') mark.setAttribute('role', 'img');
    mark.setAttribute(
      'tabindex',
      mark.dataset.ui === 'radar-point' || index === current ? '0' : '-1',
    );
    mark.dataset.chartIndex = String(index);
    const show = () => {
      tip.textContent = mark.dataset.tooltip ?? mark.getAttribute('aria-label');
      activate?.(mark);
      tip.hidden = false;
      const rect = mark.getBoundingClientRect();
      const win = viewport.ownerDocument.defaultView;
      const left = Math.max(
        4,
        Math.min(
          win.innerWidth - tip.offsetWidth - 4,
          rect.left + (rect.width - tip.offsetWidth) / 2,
        ),
      );
      const top = rect.top - tip.offsetHeight - 6;
      tip.style.left = left + 'px';
      tip.style.top =
        Math.max(
          4,
          top > 0 ? top : Math.min(rect.bottom + 6, win.innerHeight - tip.offsetHeight - 4),
        ) + 'px';
    };
    mark.onfocus = () => {
      if (mark.dataset.ui !== 'radar-point') marks[current].setAttribute('tabindex', '-1');
      current = index;
      mark.setAttribute('tabindex', '0');
      show();
    };
    if (
      [
        'treemap-tile',
        'sankey-item',
        'candlestick-candle',
        'waterfall-step',
        'radar-point',
        'box-plot-group',
        'heatmap-cell',
        'funnel-stage',
        'pie-slice',
      ].includes(mark.dataset.ui)
    ) {
      mark.onpointerenter = show;
      mark.onpointerleave = () => {
        if (mark !== mark.ownerDocument.activeElement) hide();
      };
      if (!mark.onclick) mark.onclick = () => mark.focus();
    }
    mark.onblur = () => {
      hide();
    };

    mark.onkeydown = (e) => {
      if (e.key === 'Escape' && !tip.hidden) {
        e.stopPropagation();
        e.preventDefault();
        hide();
        return;
      }
      if (mark.dataset.ui === 'radar-point') return;
      const next = {
        Home: 0,
        End: marks.length - 1,
        ArrowRight: index + 1,
        ArrowDown: index + 1,
        ArrowLeft: index - 1,
        ArrowUp: index - 1,
      };
      if (mark.dataset.ui === 'heatmap-cell') {
        const width = Number(mark.dataset.columns);
        const first = index - (index % width),
          last = first + width - 1;
        Object.assign(next, {
          Home: first,
          End: last,
          ArrowRight: Math.min(last, index + 1),
          ArrowLeft: Math.max(first, index - 1),
          ArrowDown: index + width < marks.length ? index + width : index,
          ArrowUp: index >= width ? index - width : index,
        });
      }
      if (
        ['sankey-item', 'candlestick-candle', 'waterfall-step'].includes(mark.dataset.ui) &&
        ['ArrowDown', 'ArrowUp'].includes(e.key)
      )
        return;
      if (mark.dataset.ui === 'box-plot-group' && ['ArrowRight', 'ArrowLeft'].includes(e.key))
        return;
      if (!Object.hasOwn(next, e.key)) return;
      if (e.isComposing) return;
      e.preventDefault();
      const target =
        mark.dataset.ui === 'pie-slice'
          ? (next[e.key] + marks.length) % marks.length
          : Math.min(marks.length - 1, Math.max(0, next[e.key]));
      marks[target].focus();
    };
  }
  if (restoreIndex >= 0) marks[current].focus({ preventScroll: true });
}
