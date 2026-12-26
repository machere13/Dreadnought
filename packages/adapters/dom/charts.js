import { paginateTableRows } from '@dreadnought/core';
import { node, action } from './forms.js';
import { plot, number } from './chartPlot.js';
export function mountChart(root, kind, events) {
  const hidden = new Set();
  let range,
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
    for (const id of hidden) if (!items.some((s) => s.id === id)) hidden.delete(id);
    root.replaceChildren();
    const figure = node(root, 'figure', c.root);
    node(figure, 'figcaption', null, opts.label);
    if (items.length) {
      const legend = node(figure, 'div', c.legend);
      items.forEach(({ label, id, value }, i) => {
        const b = action(
          legend,
          kind === 'PieChart' ? label + ' ' + number(value) : label,
          [c.legendButton, c['series' + (i % 6)]].join(' '),
          () => {
            if (hidden.has(id)) hidden.delete(id);
            else hidden.add(id);
            b.setAttribute('aria-pressed', String(!hidden.has(id)));
            page = 1;
            draw();
            events.visibilityChange?.(items.filter((s) => !hidden.has(s.id)).map((s) => s.id));
          },
        );
        b.setAttribute('aria-pressed', String(!hidden.has(id)));
      });
    }
    if (opts.rangeControls) {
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
        for (const x of xs) node(select, 'option', null, number(x)).value = String(x);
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
    const details = node(figure, 'details', c.details);
    node(details, 'summary', null, 'Данные');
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
    let rows = [];
    function renderPage() {
      const size = Math.max(1, Math.trunc(opts.pageSize) || 5);
      const count = Math.ceil(rows.length / size);
      page = Math.max(1, Math.min(count, page));
      body.replaceChildren();
      for (const row of paginateTableRows(rows, page, size)) {
        const tr = node(body, 'tr');
        for (const value of row) node(tr, 'td', c.cell, value);
      }
      pages.hidden = count <= 1;
      prev.disabled = page <= 1;
      next.disabled = page >= count;
      status.textContent = page + ' из ' + count;
    }
    draw = () => {
      width = root.clientWidth;
      viewport.replaceChildren();
      const result = plot(
        viewport,
        kind,
        opts,
        hidden,
        range,
        viewport.clientWidth || width || 500,
      );
      if (result.empty) {
        viewport.replaceChildren();
        node(viewport, 'p', null, 'Нет данных');
      }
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
