import {
  buildFunnelLayout,
  buildGaugeLayout,
  buildSankeyLayout,
  buildTreemapLayout,
} from '@dreadnought/core';
import { node, action } from './forms.js';
import { formatter, number, svg, hint, paint, canvas, caption } from './chartSvg.js';

function defaultPercent(value) {
  return value === null ? '—' : number(100 * value) + '%';
}

export function funnel(parent, opts, page) {
  const number = formatter(opts.formatValue ?? String);
  const percent = (ratio) =>
    ratio == null ? '—' : (opts.formatPercent?.(ratio) ?? Number((ratio * 100).toFixed(1)) + '%');
  const { stages } = buildFunnelLayout(opts);
  const size = Math.max(1, Math.trunc(opts.pageSize) || 20);
  const start = (Math.min(Math.max(1, Math.ceil(stages.length / size)), page) - 1) * size;
  const head = ['Этап', 'Количество', 'От первого', 'От предыдущего', 'Потеря'];
  parent.dataset.ui = 'funnel-plot';
  for (const s of stages.slice(start, start + size)) {
    const row = node(parent, 'div');
    const label = node(row, 'div');
    label.dataset.ui = 'funnel-stage-label';
    node(label, 'span', null, s.label);
    const description = node(label, 'span');
    description.append(number(s.value), ' — ', head[2], ':', ' ', percent(s.fromFirst));
    if (s.drop != null) node(description, 'span').append(' / ', head[4], ': ', number(s.drop));
    const mark = node(row, 'span', opts.classes.funnelStage);
    mark.dataset.ui = 'funnel-stage';
    mark.setAttribute('aria-label', s.label + ': ' + number(s.value));
    mark.dataset.tooltip = [
      s.label,
      number(s.value),
      percent(s.fromFirst),
      percent(s.fromPrevious),
      number(s.drop),
    ]
      .map((v, i) => head[i] + ': ' + v)
      .join('\n');
    const drawing = svg(mark, 'svg', {
      width: '100%',
      height: opts.height ?? 56,
      viewBox: '0 0 100 100',
      preserveAspectRatio: 'none',
      'aria-hidden': 'true',
    });
    const a = 50 - s.width * 48,
      b = 50 - s.nextWidth * 48;
    if (s.width > 0)
      svg(drawing, 'polygon', {
        points: [
          [a, 0],
          [100 - a, 0],
          [100 - b, 100],
          [b, 100],
        ].join(' '),
        fill: 'currentColor',
      });
  }
  const rows = stages.map((s) => {
    return [
      s.label,
      number(s.value),
      percent(s.fromFirst),
      percent(s.fromPrevious),
      number(s.drop),
    ];
  });
  return {
    head,
    rows,
    empty: !rows.length,
  };
}

export function gauge(parent, opts) {
  const { classes: c, formatValue: format = String, labels = {} } = opts;
  const {
    min,
    max,
    needle,
    segments,
    startAngle,
    endAngle,
    value,
    variant,
    ratio,
    activeSegmentId,
  } = buildGaugeLayout(opts);
  const active = segments.find((s) => s.id === activeSegmentId);
  const reading = value == null ? (labels.empty ?? 'Нет данных') : format(value);
  const plot = node(parent, 'div', c.gaugePlot);
  plot.dataset.ui = 'gauge-plot';
  plot.tabIndex = value == null ? -1 : 0;
  plot.setAttribute('role', 'img');
  plot.setAttribute(
    'aria-label',
    opts.label +
      ': ' +
      reading +
      '; ' +
      format(min) +
      ' — ' +
      format(max) +
      (active ? '; ' + active.label : ''),
  );
  if (active) plot.dataset.color = String(active.index % 6);
  const height = variant === 'circle' ? 205 : 116;
  const root = svg(plot, 'svg', {
    width: 200,
    height,
    viewBox: '0 0 200 ' + height,
    'aria-hidden': true,
  });
  const group = svg(root, 'g', { transform: 'translate(100 100)' });
  const coordinate = (n) => Number(n.toFixed(6));
  const point = (t) => [coordinate(80 * Math.cos(t)), coordinate(80 * Math.sin(t))].join(',');
  function arc(a, b, slot, segment) {
    const d = 'M' + point(a) + ' A80,80 0 ' + Number(b - a > Math.PI) + ' 1 ' + point(b);
    svg(group, 'path', {
      d,
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': 14,
      'data-ui': 'gauge-' + slot,
      class: segment ? c.gaugeSegment : undefined,
      'data-color': segment ? segment.index % 6 : undefined,
    });
  }
  arc(startAngle, endAngle, 'track');
  for (const s of segments) arc(s.startAngle, s.endAngle, 'segment', s);
  if (!segments.length && ratio > 0)
    arc(startAngle, startAngle + (endAngle - startAngle) * ratio, 'fill');
  if (needle) {
    const pointer = svg(group, 'g', { 'data-ui': 'gauge-needle' });
    svg(pointer, 'line', {
      x1: 0,
      y1: 0,
      x2: coordinate(needle.x * 58),
      y2: coordinate(needle.y * 58),
      stroke: 'currentColor',
      'stroke-width': 3,
    });
    svg(pointer, 'circle', { r: 5, fill: 'currentColor' });
  }
  function field(name, text) {
    const el = node(plot, name === 'value' ? 'strong' : 'span', null, text);
    el.dataset.ui = 'gauge-' + name;
    el.setAttribute('aria-hidden', 'true');
    return el;
  }
  const limits = field('limits');
  node(limits, 'span', null, format(min));
  node(limits, 'span', null, format(max));
  field('value', reading);
  if (active) field('status', active.label);
  if (!segments.length) return;
  const legend = node(parent, 'ul', c.gaugeLegend);
  legend.setAttribute('aria-label', labels.thresholds ?? labels.legend ?? 'Диапазоны');
  for (const s of segments) {
    const item = node(legend, 'li', c.gaugeBand);
    item.dataset.color = String(s.index % 6);
    if (s === active) item.setAttribute('aria-current', 'true');
    const mark = node(item, 'span', c.gaugeMark);
    mark.dataset.shape = 'circle';
    mark.setAttribute('aria-hidden', 'true');
    node(item, 'span', null, s.label);
    node(item, 'span', null, format(s.from) + ' — ' + format(s.to));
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

const sankeyLabels = {
  source: 'Откуда',
  target: 'Куда',
  value: 'Значение',
  incoming: 'Входящие',
  outgoing: 'Исходящие',
  empty: 'Нет данных',
  dataTable: 'Данные',
};
function connectedPath(layout, key) {
  const path = new Set();
  if (!key) return path;
  const link = layout.links.find((edge) => 'link:' + edge.id === key);
  const node = layout.nodes.find((entry) => 'node:' + entry.id === key);
  if (!link && !node) return path;
  path.add(key);
  for (const forward of [true, false]) {
    const start = node ? node.id : forward ? link.target : link.source;
    const adjacent = new Map();
    for (const edge of layout.links) {
      const id = forward ? edge.source : edge.target;
      const edges = adjacent.get(id) ?? [];
      edges.push(edge);
      adjacent.set(id, edges);
    }
    const queue = new Set([start]);
    for (const id of queue) {
      path.add('node:' + id);
      for (const edge of adjacent.get(id) ?? []) {
        path.add('link:' + edge.id);
        queue.add(forward ? edge.target : edge.source);
      }
    }
  }
  return path;
}

export function sankeyItems(parent, opts) {
  const { nodes, links, nodeGap, classes: c, formatValue: format = String } = opts;
  const layout = buildSankeyLayout({ nodes, links, nodeGap });
  const labels = { ...sankeyLabels, ...opts.labels };
  parent.dataset.ui = 'sankey-scroll';
  const scene = node(parent, 'div');
  Object.assign(scene.style, {
    position: 'relative',
    width: layout.width + 'px',
    height: layout.height + 'px',
    margin: '8px auto',
  });
  const marks = new Map();
  for (const item of [...layout.nodes, ...layout.links]) {
    const isNode = item.kind === 'node';
    const left = isNode ? item.x : item.sourceX;
    const top = isNode ? item.y : Math.min(item.sourceY, item.targetY) - item.width / 2;
    const w = isNode ? item.width : item.targetX - item.sourceX;
    const h = isNode
      ? Math.max(2, item.height)
      : Math.abs(item.targetY - item.sourceY) + item.width;
    const mark = node(scene, 'span', c.sankeyMark);
    marks.set(mark, item.kind + ':' + item.id);
    Object.assign(mark.dataset, {
      ui: 'sankey-item',
      kind: item.kind,
      color: (isNode ? item.index : item.sourceIndex) % 6,
    });
    mark.setAttribute(
      'aria-label',
      (isNode ? item.label : item.sourceLabel + ' → ' + item.targetLabel) +
        ': ' +
        format(item.value),
    );
    Object.assign(mark.style, {
      position: 'absolute',
      left: left + 'px',
      top: top + 'px',
      width: w + 'px',
      height: h + 'px',
      zIndex: isNode ? 1 : 0,
      pointerEvents: 'none',
    });
    const root = svg(mark, 'svg', {
      width: '100%',
      height: '100%',
      'aria-hidden': true,
      style: 'display:block;overflow:visible',
    });
    if (isNode) {
      svg(root, 'rect', { width: w, height: h, fill: 'currentColor', style: 'pointer-events:all' });
      const label = node(mark, 'span');
      label.dataset.ui = 'sankey-node-label';
      label.dataset.side = item.x > layout.width - 200 ? 'left' : 'right';
      Object.assign(label.style, {
        position: 'absolute',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '124px',
        pointerEvents: 'auto',
        [label.dataset.side === 'left' ? 'right' : 'left']: 'calc(100% + 8px)',
      });
      node(label, 'span', null, item.label);
      label.append(' ');
      node(label, 'strong', null, format(item.value));
    } else {
      const a = item.sourceY - top,
        b = item.targetY - top;
      svg(root, 'path', {
        d: 'M0,' + a + ' C' + w / 2 + ',' + a + ' ' + w / 2 + ',' + b + ' ' + w + ',' + b,
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': item.width,
        style: 'pointer-events:stroke',
      });
    }
  }
  const activate = (active) => {
    const path = connectedPath(layout, marks.get(active));
    for (const [mark, key] of marks) {
      if (path.has(key)) mark.dataset.connected = 'true';
      else delete mark.dataset.connected;
    }
  };
  return {
    head: [labels.source, labels.target, labels.value],
    rows: layout.links.map((l) => [l.sourceLabel, l.targetLabel, format(l.value)]),
    empty: !layout.nodes.length,
    activate,
  };
}

const treemapLabels = {
  breadcrumb: 'Путь в Treemap',
  value: 'Значение',
  share: 'Доля в группе',
  totalShare: 'Доля от всего',
  name: 'Название',
  empty: 'Нет положительных значений',
};
function positionTile(el, rect, width, height) {
  Object.assign(el.style, {
    position: 'absolute',
    left: (rect.x / width) * 100 + '%',
    top: (rect.y / height) * 100 + '%',
    width: (rect.width / width) * 100 + '%',
    height: (rect.height / height) * 100 + '%',
  });
}
export function treemapTiles(parent, opts, rootId, go) {
  const {
    classes: c,
    formatValue: format = String,
    formatPercent: percent = (r) => Number((r * 100).toFixed(1)) + '%',
  } = opts;
  const labels = { ...treemapLabels, ...opts.labels };
  const { path, root, items, width, height } = buildTreemapLayout({ data: opts.data, rootId });
  parent.style.display = 'contents';
  const nav = node(parent, 'nav', c.crumbRoot);
  nav.dataset.ui = 'breadcrumb';
  nav.setAttribute('aria-label', labels.breadcrumb);
  const list = node(nav, 'ol', c.crumbList);
  path.forEach((part, i) => {
    const current = i === path.length - 1;
    const label = node(node(list, 'li', c.crumbItem), 'span', current ? c.crumbCurrent : null);
    if (current) {
      label.setAttribute('aria-current', 'page');
      label.textContent = part.label;
    } else action(label, part.label, c.treemapButton, () => go(part.id, path[i + 1].id));
  });
  const location = node(parent, 'p', null, root.label + ': ' + format(root.value));
  location.tabIndex = -1;
  location.dataset.ui = 'treemap-location';
  location.style.margin = '0';
  location.style.color = 'var(--dreadnought-treemap-muted)';
  location.style.overflowWrap = 'anywhere';
  location.setAttribute('aria-live', 'polite');
  if (!root.value)
    Object.assign(node(parent, 'p', null, labels.empty).style, {
      margin: 0,
      color: 'var(--dreadnought-treemap-muted)',
      overflowWrap: 'anywhere',
    });
  else {
    const plot = node(parent, 'div', c.treemapPlot);
    plot.dataset.ui = 'treemap-plot';
    Object.assign(plot.style, {
      position: 'relative',
      width: '100%',
      aspectRatio: width + ' / ' + height,
    });
    for (const item of items) {
      const rect = item.rect;
      if (!rect || rect.width <= 0 || rect.height <= 0) continue;
      const tile = node(plot, item.group ? 'button' : 'span', c.treemapTile);
      tile.dataset.ui = 'treemap-tile';
      tile.style.setProperty(
        '--dreadnought-treemap-active',
        'var(--dreadnought-treemap-color-' + ((item.categoryIndex % 6) + 1) + ')',
      );
      tile.dataset.itemId = item.id;
      tile.setAttribute('aria-label', item.label + ': ' + format(item.value));
      if (item.group) {
        tile.dataset.group = 'true';
        tile.type = 'button';
        tile.onclick = () => go(item.id);
      }
      positionTile(tile, rect, width, height);
      const title = node(tile, 'span', null, item.label);
      title.dataset.ui = 'treemap-tile-label';
      node(title, 'span', null, format(item.value));
      if (item.group) {
        const preview = node(tile, 'span');
        preview.setAttribute('aria-hidden', 'true');
        preview.dataset.ui = 'treemap-preview';
        for (const child of item.children) {
          if (!child.rect) continue;
          const block = node(preview, 'span');
          positionTile(block, child.rect, rect.width, rect.height);
          node(block, 'span', null, child.label);
        }
      }
    }
  }
  const keys = ['value', 'share', 'totalShare'];
  return {
    caption: opts.label + ': ' + root.label,
    head: [labels.name, ...keys.map((k) => labels[k])],
    groups: items,
    rows: items.map((item) => [
      item.label,
      ...keys.map((k) =>
        item[k] === null ? '—' : k === 'value' ? format(item[k]) : percent(item[k]),
      ),
    ]),
  };
}
