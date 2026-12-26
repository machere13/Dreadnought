import {
  buildFunnelLayout,
  buildGaugeLayout,
  buildSankeyLayout,
  buildTreemapLayout,
} from '@dreadnought/core';
import { node, action } from './forms.js';
import { formatter, number, svg, hint, paint, canvas, text, line, caption } from './chartSvg.js';

function defaultPercent(value) {
  return value === null ? '—' : number(100 * value) + '%';
}

export function funnel(parent, opts, width) {
  const number = formatter(opts.formatValue);
  const percent = (ratio) =>
    ratio == null || !opts.formatPercent ? defaultPercent(ratio) : opts.formatPercent(ratio);
  const { stages } = buildFunnelLayout(opts);
  const step = Math.max(40, opts.height / Math.max(1, stages.length));
  const left = Math.min(160, width * 0.33),
    right = Math.max(44, ...stages.map((s) => number(s.value).length * 8 + 8));
  const size = Math.max(80, width - left - right),
    x = left + size / 2;
  const root = canvas(parent, opts, left + size + right, step * stages.length);
  const rows = stages.map((s, i) => {
    const top = i * step + 2,
      bottom = (i + 1) * step - 2,
      y = (top + bottom) / 2;
    const a = (s.width * size) / 2,
      b = (s.nextWidth * size) / 2;
    const color = paint(opts.classes, 0);
    const mark = a
      ? svg(root, 'polygon', {
          points: [
            [x - a, top],
            [x + a, top],
            [x + b, bottom],
            [x - b, bottom],
          ].join(' '),
          ...color,
          'fill-opacity': 1 - (0.6 * i) / stages.length,
        })
      : line(root, x - 4, y, x + 4, y);
    hint(mark, s.label + ' — ' + number(s.value));
    caption(root, 0, y + 4, s.label, left - 6, 'start');
    text(root, left + size + right - 2, y + 4, number(s.value), 'end');
    return [
      s.label,
      number(s.value),
      percent(s.fromFirst),
      percent(s.fromPrevious),
      number(s.drop),
    ];
  });
  return {
    head: ['Этап', 'Количество', 'От начала', 'От предыдущего', 'Потери'],
    rows,
    empty: !rows.length,
  };
}

export function gauge(parent, opts, width) {
  const number = formatter(opts.formatValue);
  const chart = buildGaugeLayout(opts);
  const { min, max, needle, segments, startAngle, endAngle, value } = chart;
  const circle = chart.variant === 'circle';
  const radius = Math.max(28, Math.min(width / 2 - 22, (opts.height - 42) / (circle ? 1.8 : 1)));
  const root = canvas(parent, opts, width, radius * (circle ? 1.8 : 1) + 42);
  const g = svg(root, 'g', { transform: 'translate(' + width / 2 + ' ' + (radius + 12) + ')' });
  const point = (angle, r) => [Math.cos(angle) * r, Math.sin(angle) * r];
  const arc = (a, b, color, opacity) => {
    const d =
      'M ' +
      point(a, radius).join(' ') +
      ' A ' +
      radius +
      ' ' +
      radius +
      ' 0 ' +
      (b - a > Math.PI ? 1 : 0) +
      ' 1 ' +
      point(b, radius).join(' ');
    return svg(g, 'path', {
      d,
      class: color.class,
      stroke: color.fill,
      'stroke-width': 12,
      fill: 'none',
      opacity,
    });
  };
  for (const segment of segments) {
    const active = segment.id === chart.activeSegmentId;
    hint(
      arc(
        segment.startAngle,
        segment.endAngle,
        paint(opts.classes, segment.index % 6),
        active ? 1 : 0.45,
      ),
      segment.label,
    );
  }
  if (!segments.length) {
    arc(startAngle, endAngle, { fill: 'currentColor' }, 0.16);
    if (chart.ratio)
      arc(
        startAngle,
        startAngle + (endAngle - startAngle) * chart.ratio,
        paint(opts.classes, 0),
        1,
      );
  }
  if (needle)
    line(
      g,
      needle.x * (radius - 18),
      needle.y * (radius - 18),
      needle.x * (radius + 10),
      needle.y * (radius + 10),
      { 'stroke-width': 3 },
    );
  for (const [angle, label] of [
    [startAngle, min],
    [endAngle, max],
  ]) {
    const [x, y] = point(angle, radius);
    text(g, x, y + 23, number(label));
  }
  const label = text(g, 0, 0, value == null ? (opts.labels?.empty ?? 'Нет данных') : number(value));
  label.style.fontSize = Math.min(radius * 0.38, (1.35 * radius) / label.textContent.length) + 'px';
  root.setAttribute(
    'aria-label',
    [opts.label, label.textContent, segments.find((s) => s.id === chart.activeSegmentId)?.label]
      .filter(Boolean)
      .join(', '),
  );
  if (segments.length) {
    const legend = node(parent, 'div', opts.classes.legend);
    legend.style.justifyContent = 'center';
    legend.style.marginBlockStart = '12px';
    for (const segment of segments) {
      const item = node(legend, 'span');
      item.style.display = 'inline-flex';
      item.style.alignItems = 'center';
      const color = paint(opts.classes, segment.index % 6);
      svg(svg(item, 'svg', { width: 16, height: 12, 'aria-hidden': true }), 'circle', {
        cx: 6,
        cy: 6,
        r: 5,
        ...color,
      });
      const active = segment.id === chart.activeSegmentId;
      node(
        item,
        active ? 'strong' : 'span',
        null,
        segment.label +
          ' ' +
          number(segment.from) +
          '–' +
          number(segment.to) +
          (active ? ' ✓' : ''),
      );
    }
  }
}

export function sankey(parent, opts, available) {
  const number = formatter(opts.formatValue);
  const nodeWidth = 12;
  const layout = buildSankeyLayout({
    nodes: opts.nodes,
    links: opts.links,
    nodeWidth,
    nodeGap: opts.nodeGap ?? 24,
  });
  const { nodes, links } = layout;
  const layers = nodes.reduce((max, n) => Math.max(max, n.layer), 0);
  const margin = Math.min(124, Math.max(58, available * 0.22));
  const width = Math.max(available, 2 * margin + nodeWidth + layers * 72);
  const height = opts.height + (layout.height - 320);
  const factor = height / layout.height;
  const mapX = (x) =>
    margin + ((x - 140) * (width - 2 * margin - nodeWidth)) / (layout.width - 280 - nodeWidth);
  const root = canvas(parent, opts, width, height + 24);
  const g = svg(root, 'g', { transform: 'translate(0 12)' });
  const rows = links.map((l) => {
    const x = mapX(l.sourceX - nodeWidth) + nodeWidth,
      y = factor * l.sourceY,
      u = mapX(l.targetX),
      v = factor * l.targetY,
      m = (x + u) / 2;
    const color = paint(opts.classes, l.sourceIndex % 6);
    const d = 'M ' + [x, y] + ' C ' + [m, y] + ' ' + [m, v] + ' ' + [u, v];
    const mark = svg(g, 'path', {
      d,
      fill: 'none',
      stroke: color.fill,
      class: color.class,
      'stroke-width': l.width * factor,
      'stroke-opacity': 0.38,
    });
    const row = [l.sourceLabel, l.targetLabel, number(l.value)];
    hint(mark, row.join(' — '));
    return row;
  });
  for (const n of nodes) {
    const x = mapX(n.x),
      y = n.y * factor,
      w = nodeWidth,
      h = n.height * factor;
    const mark = svg(g, 'rect', { x, y, width: w, height: h, ...paint(opts.classes, n.index % 6) });
    hint(mark, n.label + ' — ' + number(n.value));
    if (n.layer === 0) caption(g, x - 6, y + h / 2 + 4, n.label, margin - 6, 'end');
    else if (n.layer === layers) caption(g, x + w + 6, y + h / 2 + 4, n.label, margin - 6, 'start');
    else {
      const center = x + w / 2,
        mid = y + h / 2;
      const space = Math.min(8, n.label.length) * 8 + 12;
      svg(g, 'rect', {
        x: center - space / 2,
        y: mid - 10,
        width: space,
        height: 20,
        rx: 4,
        fill: 'var(--dreadnought-color-surface-canvas, Canvas)',
      });
      caption(g, center, mid + 4, n.label, space - 12);
    }
  }
  return { head: ['Источник', 'Назначение', 'Поток'], rows, empty: !links.length };
}

export function treemap(parent, opts, width, rootId, go) {
  const number = formatter(opts.formatValue);
  const percent = (ratio) =>
    ratio == null || !opts.formatPercent ? defaultPercent(ratio) : opts.formatPercent(ratio);
  const chart = buildTreemapLayout({ data: opts.data, width, height: opts.height, rootId });
  const nav = node(parent, 'nav', opts.classes.legend);
  nav.setAttribute('aria-label', 'Путь по группам');
  for (const part of chart.path) {
    if (nav.childElementCount) node(nav, 'span', null, '/').setAttribute('aria-hidden', 'true');
    if (part.id !== chart.root.id) action(nav, part.label, opts.classes.button, () => go(part.id));
    else {
      const current = node(nav, 'strong', null, part.label);
      current.tabIndex = -1;
      current.setAttribute('aria-current', 'location');
    }
  }
  const area = node(parent, 'div');
  area.style.cssText = 'position:relative;margin-block-start:12px';
  const root = canvas(area, opts, width, opts.height);
  const rows = chart.items.map((item) => {
    const r = item.rect;
    if (r) {
      const color = paint(opts.classes, item.categoryIndex % 6);
      const rect = svg(root, 'rect', {
        x: r.x + 1,
        y: r.y + 1,
        width: Math.max(0, r.width - 2),
        height: Math.max(0, r.height - 2),
        rx: 5,
        ...color,
        'fill-opacity': item.group ? 0.32 : 0.18,
      });
      const title = item.label + ' — ' + number(item.value);
      hint(rect, title);
      if (r.width > 38 && r.height > 22) {
        caption(
          root,
          r.x + r.width / 2,
          r.y + r.height / 2 + (r.height >= 54 ? -5 : 4),
          item.label,
          r.width - 12,
        );
        if (r.height >= 54)
          caption(
            root,
            r.x + r.width / 2,
            r.y + r.height / 2 + 15,
            number(item.value),
            r.width - 12,
          );
      }
      if (item.group && r.width > 4 && r.height > 4) {
        if (r.width > 56 && r.height > 66) {
          const x = r.x + r.width - 15,
            y = r.y + 15;
          svg(root, 'path', {
            d: 'M ' + (x - 2) + ' ' + (y - 4) + ' l 4 4 -4 4',
            fill: 'none',
            stroke: 'currentColor',
            'stroke-width': 1.5,
          });
        }
        const button = action(area, '', null, () => go(item.id));
        button.setAttribute('aria-label', item.label);
        button.title = title;
        Object.assign(button.style, {
          position: 'absolute',
          background: 'transparent',
          padding: '0',
          border: '0',
          borderRadius: '5px',
          cursor: 'pointer',
          outlineOffset: '-3px',
          left: r.x + 'px',
          top: r.y + 'px',
          width: r.width + 'px',
          height: r.height + 'px',
        });
      }
    }
    return [item.label, number(item.value), percent(item.share), percent(item.totalShare)];
  });
  if (!chart.root.value) node(area, 'p', null, opts.labels?.empty ?? 'Нет данных');
  return {
    head: ['Раздел', 'Значение', 'В группе', 'От общего'],
    rows,
    groups: chart.items,
    empty: false,
  };
}
