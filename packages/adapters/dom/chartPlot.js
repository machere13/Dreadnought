import {
  buildBarLayout,
  buildLineLayout,
  buildScatterLayout,
  buildPieLayout,
  buildHistogram,
} from '@dreadnought/core';

const fmt = new Intl.NumberFormat('ru-RU', { maximumSignificantDigits: 6 });
export const number = (value) => (value == null ? '—' : fmt.format(value));
function svg(parent, name, attrs, text) {
  const element = parent.ownerDocument.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [key, value] of Object.entries(attrs))
    if (value != null) element.setAttribute(key, String(value));
  if (text != null) element.textContent = text;
  parent.append(element);
  return element;
}
function hint(mark, label) {
  svg(mark, 'title', {}, label);
  mark.setAttribute('aria-label', label);
}
function histogram(opts) {
  const { bins, total } = buildHistogram(opts);
  const categories = bins.map((b, i) => ({
    id: String(i),
    label: '[' + number(b.lower) + '; ' + number(b.upper) + (b.inclusiveUpper ? ']' : ')'),
  }));
  const counts = bins.map((b) => b.count);
  return {
    categories,
    domain: [0, 4 * Math.ceil(Math.max(1, ...counts) / 4)],
    bounds: bins.length ? [bins[0].lower, ...bins.map((b) => b.upper)] : [],
    series: total
      ? [
          {
            id: 'count',
            label: opts.valueLabel ?? 'Количество',
            values: Object.fromEntries(counts.map((v, i) => [i, v])),
          },
        ]
      : [],
  };
}

function pie(parent, items, size, opts, style) {
  const radius = size / 2;
  const layout = buildPieLayout({ data: items, radius, innerRadius: opts.innerRadius });
  const root = svg(parent, 'svg', {
    width: size,
    height: size,
    viewBox: [-radius, -radius, size, size].join(' '),
    role: 'img',
    'aria-label': opts.label,
    class: opts.classes.pie,
  });
  const point = (r, a) => [r * Math.cos(a), r * Math.sin(a)].join(' ');
  for (const slice of layout.slices) {
    const { startAngle: a, endAngle: b, share } = slice;
    const arc = (r, from, to, sweep) =>
      'A ' +
      r +
      ' ' +
      r +
      ' 0 0 ' +
      sweep +
      ' ' +
      point(r, (from + to) / 2) +
      ' A ' +
      r +
      ' ' +
      r +
      ' 0 0 ' +
      sweep +
      ' ' +
      point(r, to);
    const inner = layout.innerRadius;
    const d =
      'M ' +
      point(radius, a) +
      ' ' +
      arc(radius, a, b, 1) +
      (inner ? ' L ' + point(inner, b) + ' ' + arc(inner, b, a, 0) : ' L 0 0') +
      ' Z';
    const mark = svg(root, 'path', { d, ...style(slice.id) });
    hint(mark, slice.label + ' — ' + number(slice.value) + ' (' + number(share * 100) + '%)');
  }
  if (!layout.total) root.remove();
  return {
    head: ['Категория', opts.valueLabel ?? 'Значение', 'Доля'],
    rows: items.map((item) => [
      item.label,
      number(item.value),
      layout.total ? number((100 * item.value) / layout.total) + '%' : '—',
    ]),
    empty: !layout.total,
  };
}

export function plot(parent, kind, opts, hidden, range, available) {
  const c = opts.classes;
  const items = opts.series ?? (kind === 'PieChart' ? opts.data : []);
  let series = items.filter((s) => !hidden.has(s.id));
  const colors = new Map(items.map((s, i) => [s.id, i]));
  const style = (id) => {
    const index = (colors.get(id) ?? 0) % 6;
    return {
      class: c['series' + index],
      fill: c['series' + index]
        ? 'var(--bar-series-color)'
        : ['#5186cc', '#ba7438', '#3a917e', '#af67ad', '#7777cc', '#9a963b'][index],
    };
  };
  if (kind === 'PieChart')
    return pie(parent, series, Math.min(opts.height, available), opts, style);
  const bar = kind === 'BarChart' || kind === 'Histogram';
  const hist = kind === 'Histogram' ? histogram(opts) : null;
  if (hist) series = hist.series;
  const { height } = opts;
  const categories = hist?.categories ?? opts.categories;
  const domain = hist?.domain ?? opts.domain;
  const xDomain = range ?? opts.xDomain;
  if (range)
    series = series.map((s) => ({
      ...s,
      data: s.data.filter((p) => p.x >= range[0] && p.x <= range[1]),
    }));
  const layout = (width) =>
    bar
      ? buildBarLayout({ categories, series, domain, width, height })
      : (kind === 'LineChart' ? buildLineLayout : buildScatterLayout)({
          series,
          width,
          height,
          xDomain,
          yDomain: opts.yDomain,
        });
  const left =
    12 +
    Math.max(...(bar ? layout(1).ticks : layout(1).yTicks).map((t) => number(t.value).length)) * 8;
  const right =
    bar && !hist ? 10 : Math.max(14, number((hist?.bounds ?? xDomain).at(-1)).length * 4 + 8);
  const width = Math.max(
    160,
    available - left - right,
    bar ? categories.length * (hist ? 7 : Math.max(40, series.length * 14)) : 0,
  );
  const chart = layout(width);
  const root = svg(parent, 'svg', {
    width: left + width + right,
    height: height + 48,
    role: 'img',
    'aria-label': opts.label,
    class: c.plot,
  });
  const g = svg(root, 'g', { transform: 'translate(' + left + ' 14)' });
  for (const { position: y, value } of chart.ticks ?? chart.yTicks) {
    svg(g, 'line', {
      x1: 0,
      x2: width,
      y1: y,
      y2: y,
      class: c.grid,
      stroke: 'currentColor',
      'stroke-opacity': c.grid ? 1 : 0.25,
    });
    svg(g, 'text', { x: -10, y: y + 4, 'text-anchor': 'end' }, number(value));
  }
  if (bar)
    svg(g, 'line', {
      x1: 0,
      x2: width,
      y1: chart.baseline,
      y2: chart.baseline,
      stroke: 'currentColor',
      opacity: 0.45,
    });
  const ticks = hist
    ? hist.bounds.map((v, i) => ({
        label: number(v),
        position: (i * width) / (hist.bounds.length - 1),
      }))
    : (chart.categories ?? chart.xTicks);
  let edge = -left;
  const label = (t) => t.label ?? number(t.value);
  const end = ticks.at(-1),
    limit = end ? end.position - label(end).length * 4 - 8 : width;
  ticks.forEach((t, i) => {
    const text = label(t),
      half = text.length * 4;
    if (i !== ticks.length - 1 && (t.position - half < edge || t.position + half > limit)) return;
    const x = Math.min(width + right - half - 2, Math.max(-left + half + 2, t.position));
    const mark = svg(g, 'text', { x, y: height + 23, 'text-anchor': 'middle' }, text);
    if (half * 2 > width) {
      mark.textContent = text.slice(0, Math.floor(width / 8) - 1) + '…';
      mark.setAttribute('x', width / 2);
      hint(mark, text);
    }
    edge = x + half + 8;
  });
  if (bar) {
    const names = new Map(categories.map((x) => [x.id, x.label]));
    const labels = new Map(series.map((x) => [x.id, x.label]));
    for (const b of chart.bars) {
      const mark = svg(g, 'rect', {
        x: b.x,
        y: b.y,
        width: b.width,
        height: b.height,
        rx: Math.min(3, b.width / 5),
        ...style(b.seriesId),
      });
      hint(
        mark,
        [
          names.get(b.categoryId),
          labels.get(b.seriesId),
          opts.valueLabel && !hist ? opts.valueLabel : null,
          number(b.value),
        ]
          .filter(Boolean)
          .join(' — '),
      );
    }
    return {
      head: [
        opts.categoryLabel ?? (hist ? 'Интервал' : 'Категория'),
        ...series.map((s) => s.label),
      ],
      rows: series.length
        ? categories.map((item) => [item.label, ...series.map((s) => number(s.values[item.id]))])
        : [],
      empty: !chart.bars.length,
    };
  }
  const line = kind === 'LineChart',
    rows = [];
  const marks = new Map();
  for (const s of chart.series) {
    const color = style(s.id);
    const points = line ? s.segments.flat() : s.points;
    if (line)
      for (const segment of s.segments) {
        svg(g, 'polyline', {
          points: segment.map((p) => p.x + ',' + p.y).join(' '),
          ...color,
          stroke: color.fill,
          fill: 'none',
          'stroke-width': 2,
          'stroke-linejoin': 'round',
        });
      }
    for (const p of points) {
      const key = p.x + ',' + p.y;
      if (!marks.has(key)) marks.set(key, []);
      marks.get(key).push({ p, color, label: s.label });
    }
  }
  for (const group of marks.values()) {
    const title = group
      .map(({ p, label }) =>
        [label, p.value.label, number(p.value.x), number(p.value.y)].filter(Boolean).join(' — '),
      )
      .join('\n');
    group.forEach(({ p, color }, i) => {
      const r = (p.radius ?? 3.5) + (group.length - i - 1) * 2;
      hint(svg(g, 'circle', { cx: p.x, cy: p.y, r: Math.min(12, r), ...color }), title);
    });
  }
  for (const s of series)
    for (const p of s.data)
      rows.push([s.label, ...(line ? [] : [p.label]), number(p.x), number(p.y)]);
  return {
    head: ['Серия', ...(line ? [] : ['Точка']), opts.xLabel ?? 'X', opts.yLabel ?? 'Y'],
    rows,
    empty: !marks.size,
  };
}
