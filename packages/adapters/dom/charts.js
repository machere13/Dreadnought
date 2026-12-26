import { getSelectionValue, paginateTableRows } from '@dreadnought/core';
import { node, action } from './forms.js';
import { formatter, enableChartKeys } from './chartSvg.js';
import { plot, number } from './chartPlot.js';
import { gauge, funnel, sankey, treemap } from './chartFlow.js';
export function mountChart(root, kind, events) {
  let internal;
  let selectedRoot,
    range,
    page = 1,
    width,
    draw,
    expanded = false;
  const observer =
    typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(() => {
          if (root.clientWidth !== width) draw?.();
        });
  observer?.observe(root);
  function update(opts) {
    const c = opts.classes;
    const items = opts.series ?? (kind === 'PieChart' ? opts.data : []);
    const ids = items.map((s) => s.id);
    const controlled = opts.visibleSeries ?? opts.visibleItems;
    internal ??= [...(opts.defaultVisibleSeries ?? opts.defaultVisibleItems ?? ids)];
    const visible = () => (controlled ?? internal).filter((id) => ids.includes(id));
    const hidden = new Set(ids.filter((id) => !visible().includes(id)));
    const labels = opts.labels ?? {};
    root.replaceChildren();
    const figure = node(root, 'figure', c.root);
    node(figure, 'figcaption', null, opts.label);
    if (kind === 'BoxPlot' && opts.valueLabel) node(figure, 'span', null, opts.valueLabel);
    if (opts.description) node(figure, 'p', null, opts.description);
    if (items.length) {
      const legend = node(figure, 'div', c.legend);
      legend.setAttribute('role', 'group');
      legend.setAttribute('aria-label', labels.legend ?? 'Легенда');
      items.forEach(({ label, id, value }, i) => {
        const b = action(
          legend,
          kind === 'PieChart' ? label + ' ' + number(value) : label,
          [c.legendButton, c['series' + (i % 6)]].join(' '),
          () => {
            const next = [...getSelectionValue(visible(), { type: 'toggle', value: id })];
            if (controlled === undefined) {
              internal = next;
              if (next.includes(id)) hidden.delete(id);
              else hidden.add(id);
              b.setAttribute('aria-pressed', String(!hidden.has(id)));
              page = 1;
              draw();
            }
            events.visibilityChange?.([...next]);
          },
        );
        b.setAttribute('aria-pressed', String(!hidden.has(id)));
      });
    }
    if (kind === 'LineChart' && (opts.zoom ?? opts.rangeControls)) {
      const [min, max] = opts.xDomain;
      const xs = Array.from(
        new Set([
          min,
          max,
          ...items.flatMap((s) => s.data.map((p) => p.x).filter((x) => x >= min && x <= max)),
        ]),
      ).sort((a, b) => a - b);
      if (range && !range.every((x) => xs.includes(x))) range = undefined;
      const controls = node(figure, 'div', c.legend);
      const selects = ['От', 'До'].map((name, i) => {
        const select = node(node(controls, 'label', null, name + ' '), 'select', c.select);
        for (const x of xs)
          node(select, 'option', null, formatter(opts.formatX)(x)).value = String(x);
        select.onchange = () => {
          range = selects.map((s) => Number(s.value));
          sync();
          page = 1;
          draw();
          events.rangeChange?.([...range]);
        };
        return select;
      });
      function sync() {
        const bounds = range ?? opts.xDomain;
        selects.forEach((s, i) => {
          s.value = String(bounds[i]);
          Array.from(s.options).forEach(
            (option, j) => (option.disabled = i === 0 ? xs[j] >= bounds[1] : xs[j] <= bounds[0]),
          );
        });
      }
      sync();
    } else range = undefined;
    const viewport = node(figure, 'div', c.scroll);
    const focusedIndex = () =>
      viewport.contains(root.ownerDocument.activeElement)
        ? Number(root.ownerDocument.activeElement.dataset.chartIndex ?? -1)
        : -1;
    const available = () => opts.width ?? (viewport.clientWidth || root.clientWidth || 500);
    if (kind === 'Gauge') {
      draw = () => {
        width = root.clientWidth;
        viewport.replaceChildren();
        gauge(viewport, opts, available());
      };
      draw();
      return;
    }
    if (kind === 'Treemap') {
      if (opts.rootId !== undefined) selectedRoot = undefined;
      if (selectedRoot !== undefined) {
        const groups = [opts.data];
        while (groups.length && groups.at(-1).id !== selectedRoot) {
          const group = groups.pop();
          for (const child of group.children) if (child.children) groups.push(child);
        }
        if (!groups.length) selectedRoot = undefined;
      }
      page = 1;
    }
    function navigate(id) {
      if (opts.rootId === undefined) {
        selectedRoot = id;
        page = 1;
        draw();
        viewport.querySelector('[aria-current="location"]')?.focus({ preventScroll: true });
      }
      events.rootChange?.(id);
    }
    const details = node(figure, 'details', c.details);
    node(details, 'summary', null, labels.dataTable ?? 'Данные');
    details.open = expanded;
    details.ontoggle = () => {
      if (root.contains(details)) expanded = details.open;
    };
    const table = node(node(details, 'div', c.scroll), 'table', c.table);
    table.setAttribute('aria-label', opts.label);
    const head = node(node(table, 'thead'), 'tr');
    const body = node(table, 'tbody');
    const pages = node(details, 'div', c.pages);
    const prev = action(pages, 'Назад', c.button, () => {
      page--;
      renderPage();
    });
    const status = node(pages, 'span');
    status.setAttribute('aria-live', 'polite');
    const next = action(pages, 'Далее', c.button, () => {
      page++;
      renderPage();
    });
    let rows = [],
      groups;
    function renderPage() {
      const size = Math.max(1, Math.trunc(opts.pageSize) || 5);
      const count = Math.ceil(rows.length / size);
      page = Math.max(1, Math.min(count, page));
      body.replaceChildren();
      for (const [i, row] of paginateTableRows(rows, page, size).entries()) {
        const tr = node(body, 'tr');
        const item = groups?.[(page - 1) * size + i];
        row.forEach((value, j) => {
          const cell = node(tr, 'td', c.cell);
          if (j === 0 && item?.group) action(cell, value, c.button, () => navigate(item.id));
          else cell.textContent = value;
        });
      }
      pages.hidden = count <= 1;
      prev.disabled = page <= 1;
      next.disabled = page >= count;
      status.textContent = page + ' из ' + count;
    }
    draw = () => {
      width = root.clientWidth;
      const restoreIndex = focusedIndex();
      viewport.replaceChildren();
      let result;
      if (kind === 'Treemap')
        result = treemap(viewport, opts, available(), opts.rootId ?? selectedRoot, navigate);
      else if (kind === 'Sankey') result = sankey(viewport, opts, available());
      else if (kind === 'FunnelChart') result = funnel(viewport, opts, available());
      else result = plot(viewport, kind, opts, hidden, range, available());
      groups = result.groups;
      if (result.empty) {
        viewport.replaceChildren();
        node(viewport, 'p', null, labels.empty ?? 'Нет данных');
      }
      enableChartKeys(viewport, restoreIndex);
      details.hidden = !result.rows.length;
      head.replaceChildren();
      for (const name of result.head) node(head, 'th', c.headerCell, name).scope = 'col';
      rows = result.rows;
      renderPage();
    };
    draw();
  }
  return {
    update,
    destroy() {
      observer?.disconnect();
      draw = null;
      root.replaceChildren();
    },
  };
}
