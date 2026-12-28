import { node } from './forms.js';
import {
  buildRadarLayout,
  buildHeatmapLayout,
  buildBoxPlotLayout,
  buildCandlestickLayout,
  buildWaterfallLayout,
} from '@dreadnought/core';
import { formatter, number, svg, hint, paint, canvas, text, line, caption } from './chartSvg.js';

export function radar(parent, opts, series, style, available) {
  const { metrics } = opts;
  if (!metrics.length || !series.length) return { head: [], rows: [], empty: true };
  const width = Math.max(260, available);
  const side = Math.min(116, width * 0.26);
  const radius = Math.min(opts.height / 2, width / 2 - side - 10);
  const { axes, seriesPoints } = buildRadarLayout({ metrics, series, radius });
  const root = canvas(parent, opts, width, radius * 2 + 58);
  const g = svg(root, 'g', { transform: 'translate(' + width / 2 + ' ' + (radius + 29) + ')' });
  const points = (items, k = 1) => items.map((p) => [p.x * k, p.y * k].join(',')).join(' ');
  for (const k of [0.25, 0.5, 0.75, 1])
    svg(g, 'polygon', {
      points: points(axes, k),
      fill: 'none',
      stroke: 'currentColor',
      opacity: 0.18,
    });
  for (const a of axes) {
    line(g, 0, 0, a.x, a.y, { opacity: 0.18 });
  }
  for (const s of seriesPoints) {
    const color = style(s.id);
    const polygon = svg(g, 'polygon', {
      points: points(s.points),
      ...color,
      'fill-opacity': 0.12,
      stroke: color.fill,
      'stroke-width': 2,
    });
    hint(polygon, s.label);
  }
  const used = new Set();
  for (const [i, a] of axes.entries()) {
    const x = a.x * (1 + 12 / radius),
      y = a.y * (1 + 12 / radius);
    const anchor = Math.abs(x) < 0.1 ? 'middle' : x < 0 ? 'end' : 'start';
    const key = anchor + Math.round(y / 18);
    if (!used.has(key))
      caption(
        g,
        x,
        y + 4,
        a.label,
        anchor === 'middle' ? width - 8 : width / 2 - Math.abs(x) - 3,
        anchor,
      );
    used.add(key);
    const groups = new Map();
    for (const s of seriesPoints) {
      const p = s.points[i];
      const group = groups.get(p.value) ?? [];
      group.push(s);
      groups.set(p.value, group);
    }
    for (const group of groups.values()) {
      const p = group[0].points[i];
      const label =
        a.label + ' — ' + group.map((s) => s.label).join(', ') + ' — ' + number(p.value);
      group.forEach((s, j) =>
        hint(
          svg(g, 'circle', {
            cx: p.x,
            cy: p.y,
            r: 3 + Math.min(6, (group.length - j - 1) * 2),
            ...style(s.id),
          }),
          label,
        ),
      );
    }
  }
  return {
    head: ['Метрика', ...series.map((s) => s.label)],
    rows: axes.map((a, i) => [a.label, ...seriesPoints.map((s) => number(s.points[i].value))]),
    empty: false,
  };
}

export function heatmapGrid(parent, legend, opts) {
  const { columns, rows, cells, domain } = buildHeatmapLayout(opts);
  const { classes: c, labels = {}, formatValue: format = String, colorScale = 'sequential' } = opts;
  const head = [labels.row ?? 'Строка', labels.column ?? 'Столбец', labels.value ?? 'Значение'];
  const text = (cell) =>
    cell.value === null ? (labels.missing ?? 'Нет данных') : format(cell.value);
  const name = (item) => item.label || item.id;
  legend.replaceChildren();
  legend.style.display = domain && cells.some((cell) => cell.value !== null) ? '' : 'none';
  legend.hidden = !domain || !cells.some((cell) => cell.value !== null);
  if (!legend.hidden) {
    legend.dataset.ui = 'heatmap-legend';
    legend.setAttribute('aria-label', labels.legend ?? 'Цветовая шкала');
    node(legend, 'span', null, head[2]);
    node(legend, 'span', null, format(domain[0]));
    const scale = node(legend, 'span', c.heatScale);
    scale.setAttribute('aria-hidden', 'true');
    scale.dataset.ui = 'heatmap-scale';
    if (domain[0] === domain[1]) scale.dataset.constant = 'true';
    else node(legend, 'span', null, format(domain[1]));
  }
  parent.dataset.ui = 'heatmap-viewport';
  const grid = node(parent, 'div', c.heatGrid);
  grid.dataset.ui = 'heatmap-grid';
  grid.setAttribute('role', 'group');
  grid.setAttribute('aria-label', opts.label);
  grid.style.display = 'grid';
  grid.style.gridTemplateColumns =
    'minmax(6rem, max-content) repeat(' +
    columns.length +
    ', minmax(var(--dreadnought-heatmap-cell-min-width, 44px), 1fr))';
  node(grid, 'span', c.heatAxis, head[0] + ' / ' + head[1]);
  columns.forEach((col) => node(grid, 'span', c.heatAxis, name(col)));
  rows.forEach((row, i) =>
    Object.assign(node(grid, 'span', c.heatAxis, name(row)).style, {
      gridColumn: 1,
      gridRow: i + 2,
    }),
  );
  for (const cell of cells) {
    const missing = cell.value === null;
    const mark = node(grid, 'span', c.heatCell, missing ? '—' : opts.showValues ? text(cell) : '');
    mark.dataset.ui = 'heatmap-cell';
    mark.dataset.columns = String(columns.length);
    if (missing) mark.dataset.missing = 'true';
    mark.setAttribute('aria-label', name(cell.row) + ', ' + name(cell.column) + ': ' + text(cell));
    Object.assign(mark.style, { gridColumn: cell.columnIndex + 2, gridRow: cell.rowIndex + 2 });
    for (const [key, value] of Object.entries(opts.cellStyle(cell.intensity, colorScale)))
      mark.style.setProperty(key, value);
  }
  return {
    head,
    rows: cells.map((cell) => [name(cell.row), name(cell.column), text(cell)]),
    empty: legend.hidden,
  };
}

export function heatmap(parent, opts, available) {
  const number = formatter(opts.formatValue);
  const { columns, rows, cells, domain } = buildHeatmapLayout(opts);
  const left = Math.min(144, Math.max(54, ...rows.map((r) => r.label.length * 8 + 12)));
  const band = Math.max(
    54,
    (available - left) / Math.max(1, columns.length),
    cells.reduce((size, c) => Math.max(size, number(c.value).length * 8 + 14), 0),
  );
  const step = Math.max(36, opts.height / Math.max(1, rows.length));
  const width = Math.max(
    left + columns.length * band,
    domain ? left + 84 + 8 * (number(domain[0]).length + number(domain[1]).length) : 0,
  );
  const root = canvas(parent, opts, width, step * rows.length + 66);
  const swatch = (i) => {
    const diverging = opts.colorScale === 'diverging';
    const level = diverging ? Math.abs(2 * i - 1) : i;
    return {
      ...paint(opts.classes, diverging && i < 0.5 ? 1 : 0),
      'fill-opacity': i === null ? 0 : 0.09 + 0.31 * level,
    };
  };
  columns.forEach((col, i) => caption(root, left + band * (i + 0.5), 16, col.label, band - 6));
  rows.forEach((row, i) =>
    caption(root, left - 8, 30 + step * (i + 0.5), row.label, left - 10, 'end'),
  );
  for (const cell of cells) {
    const { rowIndex: r, columnIndex: c, intensity, value } = cell;
    const x = left + c * band,
      y = 26 + r * step;
    const group = svg(root, 'g', {});
    hint(
      group,
      [cell.row.label, cell.column.label, value === null ? 'Нет данных' : number(value)].join(
        ' — ',
      ),
    );
    svg(group, 'rect', {
      x: x + 2,
      y: y + 2,
      width: band - 4,
      height: step - 4,
      rx: 5,
      ...swatch(intensity),
      stroke: 'currentColor',
      'stroke-opacity': intensity === null ? 0.28 : 0,
      'stroke-dasharray': '3 3',
    });
    if (opts.showValues !== false) text(group, x + band / 2, y + step / 2 + 4, number(value));
  }
  if (domain) {
    const y = step * rows.length + 49;
    const start = left + number(domain[0]).length * 8 + 6;
    text(root, left, y + 4, number(domain[0]), 'start');
    for (let i = 0; i < 5; i++)
      svg(root, 'rect', {
        x: start + i * 13,
        y: y - 5,
        width: 11,
        height: 10,
        rx: 2,
        ...swatch(i / 4),
      });
    text(root, start + 70, y + 4, number(domain[1]), 'start');
  }
  return {
    head: ['Строка', 'Столбец', 'Значение'],
    rows: cells.map((c) => [c.row.label, c.column.label, number(c.value)]),
    empty: !cells.some((c) => c.value !== null),
  };
}

function boxes(group, item, x, w, height, color, number) {
  if (!item.positions) return;
  const y = (t) => (1 - t) * height;
  const { q1, q3, median, lowerWhisker, upperWhisker } = item.positions;
  const stroke = { stroke: color.fill, class: color.class, 'stroke-width': 1.5 };
  line(group, x, y(upperWhisker), x, y(q3), stroke);
  line(group, x, y(lowerWhisker), x, y(q1), stroke);
  for (const v of [lowerWhisker, upperWhisker])
    line(group, x - w / 4, y(v), x + w / 4, y(v), stroke);
  svg(group, 'rect', {
    x: x - w / 2,
    y: y(q3),
    width: w,
    height: y(q1) - y(q3),
    ...color,
    ...stroke,
    'fill-opacity': 0.2,
  });
  line(group, x - w / 2, y(median), x + w / 2, y(median), { 'stroke-width': 2 });
  for (const o of item.outliers)
    hint(
      svg(group, 'circle', { cx: x, cy: y(o.position), r: 3, ...color }),
      number(o.value) + ' × ' + o.count,
    );
}
function candle(g, c, x, w, color) {
  line(g, x, c.highY, x, c.lowY);
  if (c.trend === 'flat') line(g, x - w / 2, c.y, x + w / 2, c.y, { 'stroke-width': 2 });
  else
    svg(g, 'rect', {
      x: x - w / 2,
      y: c.y,
      width: w,
      height: Math.max(1, c.height),
      ...color,
      stroke: color.fill,
      'fill-opacity': c.trend === 'up' ? 0.3 : 1,
    });
}
function waterfall(g, s, prev, width, color) {
  if (prev)
    line(g, (prev.x + prev.width) * width, prev.endY, s.x * width, prev.endY, {
      opacity: 0.55,
      'stroke-dasharray': '4 3',
    });
  svg(g, 'rect', {
    x: s.x * width,
    y: s.y,
    width: s.width * width,
    height: Math.max(1, s.height),
    ...color,
  });
}
function boxRow(item, number) {
  const summary = item.summary;
  return [
    item.label,
    String(item.count),
    ...['min', 'lowerWhisker', 'q1', 'median', 'q3', 'upperWhisker', 'max'].map((k) =>
      number(summary?.[k]),
    ),
    item.outliers.map((o) => number(o.value) + ' × ' + o.count).join(', ') || '—',
  ];
}
export function distributionPlot(parent, kind, opts, available) {
  const number = formatter(opts.formatValue);
  const { height } = opts;
  const box = kind === 'BoxPlot',
    candles = kind === 'CandlestickChart';
  const layout = box
    ? buildBoxPlotLayout(opts)
    : (candles ? buildCandlestickLayout : buildWaterfallLayout)({ ...opts, width: 1 });
  const items = layout.groups ?? layout.candles ?? layout.steps;
  const left = Math.max(26, ...layout.ticks.map((t) => number(t.value).length * 8 + 12));
  const band = Math.max(40, (available - left - 6) / Math.max(1, items.length));
  const width = band * items.length;
  const root = canvas(parent, opts, width + left + 6, height + 48);
  const g = svg(root, 'g', { transform: 'translate(' + left + ' 14)' });
  for (const t of layout.ticks) {
    const y = box ? (1 - t.position) * height : t.position;
    line(g, 0, y, width, y, { opacity: 0.18 });
    text(g, -10, y + 4, number(t.value), 'end');
  }
  if (layout.baseline != null)
    line(g, 0, layout.baseline, width, layout.baseline, { opacity: 0.55 });
  const head = box
    ? [
        'Группа',
        'Число',
        'Мин.',
        'Нижний ус',
        'Q1',
        'Медиана',
        'Q3',
        'Верхний ус',
        'Макс.',
        'Выбросы',
      ]
    : candles
      ? ['Период', 'Открытие', 'Макс.', 'Мин.', 'Закрытие']
      : ['Этап', 'Тип', 'Значение', 'Итог'];
  const rows = items.map((item, i) => {
    const x = (i + 0.5) * band,
      w = Math.min(70, band * 0.56);
    const space = band - 5;
    if (item.label.length * 8 > space && item.label.length * 6.5 <= space) {
      const label = text(g, x, height + 23, item.label);
      label.setAttribute('textLength', String(space));
      label.setAttribute('lengthAdjust', 'spacingAndGlyphs');
    } else caption(g, x, height + 23, item.label, space);
    const group = svg(g, 'g', {});
    const row = box
      ? boxRow(item, number)
      : candles
        ? [item.label, ...[item.open, item.high, item.low, item.close].map(number)]
        : [
            item.label,
            { start: 'Начало', change: 'Изменение', total: 'Итог' }[item.kind],
            number(item.value),
            number(item.after),
          ];
    hint(group, row.map((v, j) => head[j] + ' ' + v).join(', '));
    const color = paint(
      opts.classes,
      item.trend === 'down' || item.tone === 'negative' ? 1 : item.tone === 'positive' ? 2 : 0,
    );
    if (box) boxes(group, item, x, w, height, color, number);
    else if (candles) candle(group, item, x, w, color);
    else waterfall(group, item, items[i - 1], width, color);
    return row;
  });
  return { head, rows, empty: box ? !items.some((t) => t.summary) : !items.length };
}
