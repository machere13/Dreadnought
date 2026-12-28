import {
  buildBarLayout,
  buildLineLayout,
  buildScatterLayout,
  buildPieLayout,
  buildHistogram,
} from '@dreadnought/core';

import { formatter, number, getChartSeriesIndex, hint, svg, paint, caption } from './chartSvg.js';
import { radar, heatmap, distributionPlot } from './chartAnalysis.js';
export { number } from './chartSvg.js';
function histogram(opts) {
  const number = opts.formatBoundary ?? String;
  const { bins, total } = buildHistogram(opts);
  const categories = bins.map((b, i) => ({
    id: String(i),
    label: '[' + number(b.lower) + '; ' + number(b.upper) + (b.inclusiveUpper ? ']' : ')'),
  }));
  const counts = bins.map((b) => b.count);
  return {
    categories,
    total,
    domain: [0, 4 * Math.ceil(Math.max(1, ...counts) / 4)],
    bounds: bins.length ? [bins[0].lower, ...bins.map((b) => b.upper)] : [],
    series: total
      ? [
          {
            id: 'histogram',
            label: opts.valueLabel ?? 'Наблюдения',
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
  const line = kind === 'LineChart';
  const c = opts.classes;
  const items = opts.series ?? (kind === 'PieChart' ? opts.data : []);
  let series = items.filter((s) => !hidden.has(s.id));
  const style = (id) => paint(c, getChartSeriesIndex(id, 6));
  if (kind === 'RadarChart') return radar(parent, opts, series, style, available);
  if (kind === 'Heatmap') return heatmap(parent, opts, available);
  if (['BoxPlot', 'CandlestickChart', 'WaterfallChart'].includes(kind))
    return distributionPlot(parent, kind, opts, available);
  if (kind === 'PieChart')
    return pie(parent, series, Math.min(opts.height, available), opts, style);
  const bar = kind === 'BarChart' || kind === 'Histogram';
  const hist = kind === 'Histogram' ? histogram(opts) : null;
  if (hist) series = hist.series;
  const horizontal = kind === 'BarChart' && opts.orientation === 'horizontal';
  const minBand = opts.minCategorySize ?? (hist ? (hist.categories.length <= 12 ? 16 : 96) : 64);
  const categoryLabel = opts.categoryLabel ?? (hist ? 'Интервал' : 'Категория');
  const valueLabel = opts.valueLabel ?? (hist ? 'Наблюдения' : 'Значение');
  const axisX = bar ? (horizontal ? valueLabel : categoryLabel) : (opts.xLabel ?? 'X');
  const axisY = bar ? (horizontal ? categoryLabel : valueLabel) : (opts.yLabel ?? 'Y');
  const drawable = line
    ? Math.max(1, (opts.height ?? available * 0.8) - 48)
    : bar
      ? Math.max(1, (opts.height ?? available * 0.8) - 60)
      : opts.height;
  const height = horizontal ? Math.max(drawable, opts.categories.length * minBand) : drawable;
  const fx = hist
      ? (opts.formatBoundary ?? String)
      : line
        ? (opts.formatX ?? String)
        : formatter(opts.formatX),
    fy = line ? (opts.formatY ?? String) : formatter(bar ? opts.formatTick : opts.formatY),
    fv = hist
      ? (value) =>
          value + ' (' + (hist.total ? Math.round((value / hist.total) * 1000) / 10 : 0) + '%)'
      : formatter(opts.formatValue);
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
      ? buildBarLayout({
          categories,
          series,
          domain,
          width,
          height,
          orientation: opts.orientation,
          gapRatio: hist ? 0 : opts.gapRatio,
        })
      : (kind === 'LineChart' ? buildLineLayout : buildScatterLayout)({
          series,
          width,
          height,
          xDomain,
          yDomain: opts.yDomain,
          pointRadius: opts.pointRadius,
          maxBubbleRadius: opts.maxBubbleRadius,
        });
  const left = horizontal
    ? Math.max(96, ...categories.map((item) => item.label.length * 8 + 8))
    : Math.max(
        bar || line ? 48 : 0,
        12 +
          Math.max(...(bar ? layout(1).ticks : layout(1).yTicks).map((t) => fy(t.value).length)) *
            8,
      );
  const right = bar || line ? 16 : Math.max(14, fx(xDomain.at(-1)).length * 4 + 8);
  const width = Math.max(
    160,
    available - left - right,
    bar && !horizontal ? categories.length * minBand : 0,
  );
  const chart = layout(width);
  if (line) {
    const [start, end] = xDomain,
      span = end - start;
    if (
      Number.isSafeInteger(span) &&
      Number.isSafeInteger(start) &&
      Number.isSafeInteger(end) &&
      span > 0 &&
      items.every((s) => s.data.every((p) => Number.isSafeInteger(p.x))) &&
      chart.xTicks.some((t) => !Number.isInteger(t.value))
    ) {
      const count = Math.min(span, Math.max(1, Math.floor(width / 76)));
      chart.xTicks = Array.from({ length: count + 1 }, (_, i) => {
        const offset = Math.round((i * span) / count);
        return { value: start + offset, position: width * (offset / span) };
      });
    }
  }
  const root = svg(parent, 'svg', {
    width: left + width + right,
    height: height + (line ? 48 : 60),
    preserveAspectRatio: 'none',
    viewBox: [0, 0, left + width + right, height + (line ? 48 : 60)].join(' '),
    role: 'img',
    'aria-label': opts.label,
    class: line ? c.linePlot : c.plot,
  });
  if (bar) Object.assign(root.style, { position: 'sticky', top: '0', left: '0' });
  const g = svg(root, 'g', { transform: 'translate(' + left + (line ? ' 16)' : ' 20)') });
  caption(g, 0, line ? -4 : -6, axisY, width, 'start');
  const titleX = caption(g, width, height + (line ? 30 : 34), axisX, width, 'end');
  titleX.dataset.chartAxisTitle = 'x';
  if (horizontal) {
    for (const t of chart.categories) caption(g, -10, t.position + 4, t.label, left - 12, 'end');
    for (const t of chart.ticks)
      svg(g, 'line', {
        x1: t.position,
        x2: t.position,
        y1: 0,
        y2: height,
        class: c.grid,
        stroke: 'currentColor',
        'stroke-opacity': c.grid ? 1 : 0.25,
      });
    svg(g, 'line', {
      x1: chart.baseline,
      x2: chart.baseline,
      y1: 0,
      y2: height,
      class: c.grid,
      stroke: 'currentColor',
      opacity: c.grid ? 1 : 0.45,
    });
  } else {
    if (line)
      for (const t of chart.xTicks)
        svg(g, 'line', {
          x1: t.position,
          x2: t.position,
          y1: 0,
          y2: height,
          class: c.lineGrid,
          stroke: 'currentColor',
        });
    for (const { position: y, value } of chart.ticks ?? chart.yTicks) {
      svg(g, 'line', {
        x1: 0,
        x2: width,
        y1: y,
        y2: y,
        class: line ? c.lineGrid : c.grid,
        stroke: 'currentColor',
        'stroke-opacity': c.grid ? 1 : 0.25,
      });
      svg(
        g,
        'text',
        { x: bar || line ? -8 : -10, y: bar || line ? y : y + 4, 'text-anchor': 'end' },
        fy(value),
      );
    }
    if (bar)
      svg(g, 'line', {
        x1: 0,
        x2: width,
        y1: chart.baseline,
        y2: chart.baseline,
        class: c.grid,
        stroke: 'currentColor',
        opacity: c.grid ? 1 : 0.45,
      });
  }
  const ticks = horizontal
    ? chart.ticks.map((t) => ({ ...t, label: fy(t.value) }))
    : hist && width / categories.length < 96
      ? hist.bounds.map((v, i) => ({
          label: fx(v),
          position: (i * width) / (hist.bounds.length - 1),
        }))
      : (chart.categories ?? chart.xTicks);
  let edge = -left;
  const label = (t) => t.label ?? fx(t.value);
  const end = ticks.at(-1),
    limit = end ? end.position - label(end).length * 4 - 8 : width;
  ticks.forEach((t, i) => {
    const text = label(t),
      half = text.length * 4;
    if (i !== ticks.length - 1 && (t.position - half < edge || t.position + half > limit)) return;
    const x = Math.min(width + right - half - 2, Math.max(-left + half + 2, t.position));
    const mark = svg(
      g,
      'text',
      {
        x,
        y: height + (bar || line ? 16 : 23),
        'text-anchor':
          (hist || line) && t.position === 0
            ? 'start'
            : (hist || line) && t.position === width
              ? 'end'
              : 'middle',
      },
      text,
    );
    if (half * 2 > width) {
      mark.textContent = text.slice(0, Math.floor(width / 8) - 1) + '…';
      mark.setAttribute('x', width / 2);
      hint(mark, text);
    }
    edge = x + half + 8;
  });
  if (bar) {
    const bars = svg(g, 'g', {
      'clip-path': 'inset(' + [0, right + left, 60, 0].join('px ') + 'px) view-box',
    });
    const names = new Map(categories.map((x) => [x.id, x.label]));
    const labels = new Map(series.map((x) => [x.id, x.label]));
    for (const b of chart.bars) {
      const group = svg(bars, 'g', { class: c.bar });
      const mark = svg(group, 'rect', {
        x: b.x,
        y: b.y,
        width: b.width,
        height: b.height,
        ...style(b.seriesId),
      });
      hint(
        mark,
        [
          names.get(b.categoryId),
          labels.get(b.seriesId),
          opts.valueLabel && !hist ? opts.valueLabel : null,
          fv(b.value),
        ]
          .filter(Boolean)
          .join(' — '),
      );
    }
    return {
      head: [
        categoryLabel,
        ...series.map((s) =>
          s.label === valueLabel ? s.label : (s.label || s.id) + ' (' + valueLabel + ')',
        ),
      ],
      rows: series.length
        ? categories.map((item) => [item.label, ...series.map((s) => fv(s.values[item.id]))])
        : [],
      empty: !chart.bars.length,
    };
  }
  const rows = [];
  const sizes = !line && series.some((s) => s.data.some((p) => p.size != null));
  const size = formatter(opts.formatSize);
  const sizeLabel = opts.sizeLabel ?? 'Размер';
  const marks = new Map();
  for (const s of chart.series) {
    const color = line
      ? { class: c['line' + getChartSeriesIndex(s.id, 6)], fill: 'currentColor' }
      : style(s.id);
    const points = line ? s.segments.flat() : s.points;
    if (line)
      for (const segment of s.segments) {
        svg(g, 'polyline', {
          points: segment.map((p) => p.x + ',' + p.y).join(' '),
          ...color,
          class: [c.lineSeries, color.class].join(' '),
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
        [
          label,
          p.value.label,
          fx(p.value.x),
          fy(p.value.y),
          !line && p.value.size != null ? sizeLabel + ' ' + size(p.value.size) : null,
        ]
          .filter(Boolean)
          .join(' — '),
      )
      .join('\n');
    group.forEach(({ p, color }, i) => {
      const r = (line ? 2 : (p.radius ?? 3.5)) + (group.length - i - 1) * 2;
      hint(
        svg(g, 'circle', {
          cx: p.x,
          cy: p.y,
          r: Math.min(12, r),
          ...color,
          class: line ? [c.linePoint, color.class].join(' ') : color.class,
        }),
        title,
      );
    });
  }
  if (line) {
    const values = items.map((s) => new Map(s.data.map((p) => [p.x, p.y])));
    const xs = Array.from(new Set(items.flatMap((s) => s.data.map((p) => p.x)))).sort(
      (a, b) => a - b,
    );
    return {
      head: [axisX, ...items.map((s) => (s.label || s.id) + ' (' + axisY + ')')],
      rows: xs.map((x) => [
        fx(x),
        ...values.map((map) => (map.get(x) == null ? '—' : fy(map.get(x)))),
      ]),
      empty: !xs.length,
    };
  }
  for (const s of series)
    for (const p of s.data)
      rows.push([
        s.label,
        p.label,
        fx(p.x),
        fy(p.y),
        ...(sizes ? [p.size == null ? '—' : size(p.size)] : []),
      ]);
  return {
    head: ['Серия', 'Точка', opts.xLabel ?? 'X', opts.yLabel ?? 'Y', ...(sizes ? [sizeLabel] : [])],
    rows,
    empty: !marks.size,
  };
}
