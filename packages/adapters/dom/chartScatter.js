import { buildScatterLayout } from '@dreadnought/core';
import { getChartSeriesIndex, svg, hint } from './chartSvg.js';
export function scatterColors(series, classes, prefix = 'scatter') {
  const used = new Set(),
    colors = new Map();
  for (const id of [...new Set(series.map((s) => s.id))].sort()) {
    let i = getChartSeriesIndex(id, 6);
    while (used.size < 6 && used.has(i)) i = (i + 1) % 6;
    used.add(i);
    colors.set(id, classes[prefix + i]);
  }
  return colors;
}
export function scatter(parent, opts, hidden, available) {
  const {
    classes: c,
    series,
    xDomain,
    yDomain,
    pointRadius = c.scatterRoot && series.reduce((n, s) => n + s.data.length, 0) <= 12 ? 7 : 5,
    maxBubbleRadius = 24,
    formatX = String,
    formatY = String,
    formatSize = String,
    xLabel = 'X',
    yLabel = 'Y',
    sizeLabel = 'Размер',
    labels = {},
  } = opts;
  const layout = buildScatterLayout({
    series,
    xDomain,
    yDomain,
    width: 1,
    height: 1,
    pointRadius,
    maxBubbleRadius,
  });
  const points = layout.series.flatMap((s) => s.points);
  const names = new Map(series.map((s) => [s.id, s.label || s.id]));
  const colors = scatterColors(series, c);
  const width = available,
    height = opts.height ?? Math.max(280, available * 0.8);
  const vw = Math.max(200, width),
    vh = Math.max(240, height);
  const largest = points.reduce((n, p) => Math.max(n, p.radius), 0);
  const scale = largest ? Math.min(1, Math.min(vw, vh) / 10 / largest) : 1;
  const inset = largest * scale + 4,
    left = 32 + inset,
    top = 24 + inset,
    w = vw - left - inset - 8,
    h = vh - top - inset - 40;
  const root = svg(parent, 'svg', {
    width,
    height,
    viewBox: [0, 0, vw, vh].join(' '),
    role: 'img',
    'aria-label': opts.label,
    class: c.scatterPlot,
  });
  const g = svg(root, 'g', { transform: 'translate(' + left + ' ' + top + ')' });
  const grid = svg(g, 'g', { class: c.scatterGrid, 'aria-hidden': true, stroke: 'currentColor' });
  for (const { position: t } of layout.xTicks)
    svg(grid, 'line', { x1: t * w, x2: t * w, y1: 0, y2: h });
  for (const { position: t } of layout.yTicks)
    svg(grid, 'line', { y1: t * h, y2: t * h, x1: 0, x2: w });
  function label(x, y, anchor, value) {
    svg(g, 'text', { x, y, 'text-anchor': anchor, class: c.scatterAxis }, value);
  }
  for (const { position: t, value } of layout.xTicks)
    label(t * w, h + inset + 16, t === 0 ? 'start' : t === 1 ? 'end' : 'middle', formatX(value));
  for (const { position: t, value } of layout.yTicks)
    label(-inset - 8, t * h, 'end', formatY(value));
  label(-inset, -inset - 8, 'start', yLabel);
  label(w + inset, h + inset + 36, 'end', xLabel);
  const groups = new Map();
  for (const p of points) {
    if (hidden.has(p.seriesId) || !p.radius) continue;
    const key = p.x + ',' + p.y;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(p);
  }
  for (const group of groups.values()) {
    const title = group
      .map(({ seriesId, id, value: v }) =>
        [
          names.get(seriesId),
          v.label || id,
          formatX(v.x),
          formatY(v.y),
          v.size == null ? null : sizeLabel + ' ' + formatSize(v.size),
        ]
          .filter(Boolean)
          .join(' — '),
      )
      .join('\n');
    for (const p of group)
      hint(
        svg(root, 'circle', {
          cx: left + p.x * w,
          cy: top + p.y * h,
          r: p.radius * scale,
          class: [c.scatterPoint, colors.get(p.seriesId)].join(' '),
          fill: 'currentColor',
        }),
        title,
      );
  }
  const sizes = points.some((p) => p.value.size != null);
  return {
    head: [
      labels.series ?? 'Серия',
      labels.observation ?? 'Наблюдение',
      xLabel,
      yLabel,
      ...(sizes ? [sizeLabel] : []),
    ],
    rows: points.map(({ seriesId, id, value: v }) => [
      names.get(seriesId),
      v.label || id,
      formatX(v.x),
      formatY(v.y),
      ...(sizes ? [v.size == null ? '—' : formatSize(v.size)] : []),
    ]),
    empty: !groups.size,
  };
}
