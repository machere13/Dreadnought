import { radarGrid, boxGroups, heatmapGrid, stepPlot } from './chartAnalysis.js';
import { scatterColors, scatter } from './chartScatter.js';
import { getSelectionValue, paginateTableRows } from '@dreadnought/core';
import { node, action } from './forms.js';
import { formatter, enableChartKeys, getChartSeriesIndex } from './chartSvg.js';
import { plot } from './chartPlot.js';
import { gauge, funnel, sankeyItems, sankey, treemapTiles, treemap } from './chartFlow.js';
export function mountChart(root, kind, events) {
  let internal;
  let selectedRoot,
    range,
    page = 1,
    width,
    draw,
    expanded = true;
  const observer =
    typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(() => {
          if (root.clientWidth !== width) draw?.();
        });
  observer?.observe(root);
  function update(opts) {
    const line = kind === 'LineChart';
    const circular = kind === 'PieChart';
    const dots = kind === 'ScatterChart';
    const stages = kind === 'FunnelChart';
    const meter = kind === 'Gauge';
    const c = opts.classes;
    const steps =
      kind === 'Treemap' && c.treemapRoot
        ? 'treemap'
        : kind === 'Sankey' && c.sankeyRoot
          ? 'sankey'
          : kind === 'BoxPlot' && c.boxRoot
            ? 'box'
            : kind === 'WaterfallChart' && c.waterfallRoot
              ? 'waterfall'
              : kind === 'CandlestickChart' && c.candleRoot
                ? 'candle'
                : null;
    const polar = kind === 'RadarChart' && c.radarRoot;
    const thermal = kind === 'Heatmap' && opts.cellStyle;
    const sections = new Map();
    function slot(name, element) {
      const props = opts.slotProps?.[name];
      if (props) {
        for (const [key, value] of Object.entries(props)) {
          if (value == null) continue;
          if (key === 'className')
            element.className = [element.className, value].filter(Boolean).join(' ');
          else if (key === 'title' || key === 'aria-label' || /^data-[a-z][a-z0-9_-]*$/.test(key))
            element.setAttribute(key, String(value));
        }
      }
      return element;
    }
    function section(name, element) {
      sections.set(name, slot(name, element));
      if (opts.parts && !opts.parts.includes(name)) element.remove();
      return element;
    }
    function arrange() {
      if (opts.renderParts) {
        const available = Object.fromEntries(
          [...sections].filter(([key]) => !opts.parts || opts.parts.includes(key)),
        );
        for (const part of Object.values(available)) part.remove();
        figure.append(...opts.renderParts(available));
        return;
      }
      for (const key of new Set(opts.parts ?? ['plot', 'controls', 'legend', 'table'])) {
        const part = sections.get(key);
        if (part) figure.append(part);
      }
    }
    const items = opts.series ?? (kind === 'PieChart' ? opts.data : []);
    const colors = dots || circular ? scatterColors(items, c, circular ? 'pie' : 'scatter') : null;
    const ids = items.map((s) => s.id);
    const controlled = opts.visibleSeries ?? opts.visibleItems;
    internal ??= [...(opts.defaultVisibleSeries ?? opts.defaultVisibleItems ?? ids)];
    const visible = () => (controlled ?? internal).filter((id) => ids.includes(id));
    const hidden = new Set(ids.filter((id) => !visible().includes(id)));
    const labels = opts.labels ?? {};
    root.replaceChildren();
    const figure = slot(
      'root',
      node(
        root,
        'figure',
        polar
          ? c.radarRoot
          : steps
            ? c[steps + 'Root']
            : thermal
              ? c.heatRoot
              : circular
                ? c.pieRoot
                : stages
                  ? c.funnelRoot
                  : meter
                    ? c.gaugeRoot
                    : kind === 'Histogram'
                      ? c.histogramRoot
                      : dots
                        ? c.scatterRoot
                        : line
                          ? c.lineRoot
                          : c.root,
      ),
    );
    slot('caption', node(figure, 'figcaption', null, opts.label));
    if (!steps && kind === 'BoxPlot' && opts.valueLabel)
      node(figure, 'span', null, opts.valueLabel);
    if (opts.description) slot('description', node(figure, 'p', null, opts.description));
    if (steps)
      figure.dataset.ui =
        steps === 'treemap'
          ? 'treemap'
          : steps === 'sankey'
            ? 'sankey'
            : steps === 'box'
              ? 'box-plot'
              : steps === 'candle'
                ? 'candlestick-chart'
                : 'waterfall-chart';
    if (thermal) {
      figure.dataset.ui = 'heatmap';
      figure.dataset.colorScale = opts.colorScale ?? 'sequential';
    }
    if (polar) figure.dataset.ui = 'radar-chart';
    if (items.length) {
      const legend = section(
        'legend',
        node(
          figure,
          'div',
          polar
            ? c.radarLegend
            : circular
              ? c.pieLegend
              : dots
                ? c.scatterLegend
                : line
                  ? c.lineLegend
                  : c.legend,
        ),
      );
      if (polar) legend.dataset.ui = 'radar-legend';
      legend.setAttribute('role', 'group');
      legend.setAttribute('aria-label', labels.legend ?? (circular ? 'Категории' : 'Серии'));
      items.forEach(({ label, id }) => {
        const b = action(
          legend,
          label || id,
          [
            polar
              ? c.radarButton
              : circular
                ? c.pieButton
                : dots
                  ? c.scatterButton
                  : line
                    ? c.lineButton
                    : c.legendButton,
            colors
              ? colors.get(id)
              : c[(polar ? 'radar' : line ? 'line' : 'series') + getChartSeriesIndex(id, 6)],
          ].join(' '),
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
        if (polar) {
          b.dataset.ui = 'radar-legend-button';
          b.dataset.seriesId = id;
        }
        slot('legendButton', b);
      });
    }
    const xs = line
      ? [...new Set(items.flatMap((s) => s.data.map((p) => p.x)))].sort((a, b) => a - b)
      : [];
    if (line && xs.length > 1 && (opts.zoom ?? opts.rangeControls)) {
      const extent = [xs[0], xs.at(-1)];
      if (range && !range.every((x) => xs.includes(x))) range = undefined;
      const controls = section('controls', node(figure, 'div', c.lineRange));
      controls.dataset.ui = 'line-range-controls';
      const format = opts.formatX ?? String;
      const inputs = ['Начало', 'Конец'].map((name, i) => {
        const label = node(controls, 'label');
        const text = label.appendChild(label.ownerDocument.createTextNode(''));
        const input = node(label, 'input', c.lineInput);
        input.type = 'range';
        input.min = String(i);
        input.max = String(xs.length - 2 + i);
        input.setAttribute('aria-label', name + ' диапазона');
        input.oninput = () => {
          const bounds = range ?? extent;
          const index = Number(input.value);
          const next = i
            ? [bounds[0], xs[Math.max(index, xs.indexOf(bounds[0]) + 1)]]
            : [xs[Math.min(index, xs.indexOf(bounds[1]) - 1)], bounds[1]];
          sync(next);
          if (next.every((x, j) => x === bounds[j])) return;
          range = next.every((x, j) => x === extent[j]) ? undefined : next;
          page = 1;
          draw();
          events.rangeChange?.([...next]);
        };
        return { input, text, name };
      });
      function sync(bounds) {
        inputs.forEach(({ input, text, name }, i) => {
          input.value = String(xs.indexOf(bounds[i]));
          text.data = name + ': ' + format(bounds[i]);
        });
      }
      sync(range ?? extent);
    } else range = undefined;
    const bars = kind === 'BarChart' || kind === 'Histogram';
    const viewport = section(
      'plot',
      node(
        figure,
        'div',
        polar
          ? c.radarContainer
          : steps
            ? steps === 'treemap' || steps === 'box'
              ? null
              : c[steps + 'Plot']
            : thermal
              ? c.heatViewport
              : circular
                ? c.pieContainer
                : stages
                  ? c.funnelPlot
                  : bars
                    ? c.plotContainer
                    : dots
                      ? c.scatterContainer
                      : line
                        ? c.lineContainer
                        : c.scroll,
      ),
    );
    const focusedIndex = () =>
      viewport.contains(root.ownerDocument.activeElement)
        ? Number(root.ownerDocument.activeElement.dataset.chartIndex ?? -1)
        : -1;
    const available = () => opts.width ?? (viewport.clientWidth || root.clientWidth || 500);
    if (kind === 'Gauge') {
      arrange();
      draw = () => {
        width = root.clientWidth;
        viewport.replaceChildren();
        viewport.style.display = 'contents';
        gauge(viewport, opts);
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
    function navigate(id, preferred) {
      if (opts.rootId === undefined) {
        selectedRoot = id;
        page = 1;
        draw();
        if (steps === 'treemap') {
          const tiles = Array.from(viewport.querySelectorAll('[data-ui=treemap-tile]'));
          const target = preferred ? tiles.find((t) => t.dataset.itemId === preferred) : tiles[0];
          (target ?? viewport.querySelector('[data-ui=treemap-location]'))?.focus();
        } else viewport.querySelector('[aria-current="location"]')?.focus({ preventScroll: true });
      }
      events.rootChange?.(id);
    }
    const heatLegend = thermal ? section('legend', node(figure, 'div', c.heatLegend)) : null;
    const inline =
      (polar || steps || thermal || bars || line || dots || stages || circular) &&
      !opts.parts &&
      !opts.renderParts;
    const details = section('table', node(figure, inline ? 'div' : 'details', c.details));
    arrange();
    if (circular && inline) {
      figure.dataset.ui = 'pie-chart';
      const breakdown = node(figure, 'div');
      breakdown.dataset.ui = 'pie-breakdown';
      details.before(breakdown);
      breakdown.append(viewport);
      if (sections.has('legend')) breakdown.append(sections.get('legend'));
    }
    const title = dots
      ? opts.label + ': ' + (labels.dataTable ?? 'Все исходные данные')
      : (labels.dataTable ?? opts.label + ': Данные');
    if (!inline) {
      node(details, 'summary', null, title);
      details.open = expanded;
      details.ontoggle = () => {
        if (root.contains(details)) expanded = details.open;
      };
    }
    const table = inline
      ? node(
          details,
          'table',
          polar
            ? c.radarTable
            : steps
              ? c[steps + 'Table']
              : thermal
                ? c.heatTable
                : circular
                  ? c.pieTable
                  : stages
                    ? c.funnelTable
                    : kind === 'Histogram'
                      ? c.histogramTable
                      : dots
                        ? c.scatterTable
                        : line
                          ? c.lineTable
                          : c.barTable,
        )
      : node(node(details, 'div', c.scroll), 'table', c.table);
    if (inline) {
      table.dataset.ui = 'table';
      if (steps) details.className = c[steps + 'Container'];
      else if (thermal) details.className = c.heatTableContainer;
      else if (stages) details.className = c.funnelContainer ?? '';
      else details.style.display = 'contents';
      if (thermal) {
        table.dataset.ui = 'heatmap-table';
        node(table, 'caption', null, opts.label + ': ' + (labels.dataTable ?? 'Все данные'));
      } else if (circular) {
        table.dataset.ui = 'pie-table';
        node(table, 'caption').append(opts.label, ' — ', labels.dataTable ?? 'Все исходные данные');
      } else if (steps === 'box')
        node(table, 'caption', null, opts.label + ': ' + (labels.dataTable ?? 'Статистика'));
      else if (polar || dots || line || stages || steps)
        node(table, 'caption').append(
          opts.label,
          ': ',
          labels.dataTable ?? (dots ? 'Все исходные данные' : 'Данные'),
        );
      else node(table, 'caption', null, title);
    } else table.setAttribute('aria-label', opts.label);
    const head = node(node(table, 'thead'), 'tr');
    const body = node(table, 'tbody');
    const pages = slot(
      'pagination',
      node(
        steps && inline ? figure : details,
        'nav',
        steps ? c[steps + 'Pagination'] : stages ? c.funnelPagination : c.pagination,
      ),
    );
    pages.setAttribute('aria-label', 'Страницы данных');
    pages.dataset.ui = 'chart-pagination';
    const changePage = (value) => {
      if (!Number.isInteger(value) || value < 1 || value > Number(input.max)) {
        input.value = String(page);
        return;
      }
      page = value;
      if (steps || stages) draw();
      else renderPage();
    };
    const prev = action(pages, 'Назад', c.paginationButton, () => changePage(page - 1));
    prev.setAttribute('aria-label', 'Предыдущая страница данных');
    const input = node(
      pages,
      'input',
      steps ? c[steps + 'PageInput'] : stages ? c.funnelPageInput : c.pageInput,
    );
    input.type = 'number';
    input.min = '1';
    input.setAttribute('aria-label', 'Страница данных');
    input.oninput = () => changePage(input.valueAsNumber);
    const status = node(pages, 'span');
    status.setAttribute('aria-live', 'polite');
    const next = action(pages, 'Далее', c.paginationButton, () => changePage(page + 1));
    next.setAttribute('aria-label', 'Следующая страница данных');
    let rows = [],
      groups;
    function renderPage() {
      const size = Math.max(
        1,
        polar ? rows.length : Math.trunc(opts.pageSize) || (circular ? rows.length : bars ? 50 : 5),
      );
      const count = Math.ceil(rows.length / size);
      page = Math.max(1, Math.min(count, page));
      body.replaceChildren();
      for (const [i, row] of paginateTableRows(rows, page, size).entries()) {
        const tr = node(body, 'tr');
        const item = groups?.[(page - 1) * size + i];
        row.forEach((value, j) => {
          const cell = node(
            tr,
            inline && j === (dots ? 1 : 0) ? 'th' : 'td',
            inline ? null : c.cell,
          );
          if (polar && j > 0) cell.dataset.label = head.cells[j].textContent;
          if (inline && j === (dots ? 1 : 0)) cell.scope = 'row';
          if (steps === 'box' && j === 1 && row.length === 2) cell.colSpan = 9;
          if (j === 0 && item?.group)
            action(cell, value, steps === 'treemap' ? c.treemapButton : c.button, () =>
              navigate(item.id),
            );
          else cell.textContent = value;
        });
      }
      pages.hidden = count <= 1;
      pages.style.display = count <= 1 ? 'none' : '';
      prev.disabled = page <= 1;
      next.disabled = page >= count;
      input.value = String(page);
      input.max = String(Math.max(1, count));
      status.textContent = '/ ' + count;
    }
    let emptyNotice;
    draw = () => {
      emptyNotice?.remove();
      width = root.clientWidth;
      const restoreIndex = focusedIndex();
      viewport.replaceChildren();
      let result;
      if (steps === 'treemap') {
        result = treemapTiles(viewport, opts, opts.rootId ?? selectedRoot, navigate);
        if (inline) {
          table.dataset.ui = 'treemap-table';
          table.caption.textContent = result.caption;
        }
      } else if (kind === 'Treemap')
        result = treemap(viewport, opts, available(), opts.rootId ?? selectedRoot, navigate);
      else if (steps === 'sankey') {
        result = sankeyItems(viewport, opts);
        viewport.style.display = result.empty ? 'none' : '';
      } else if (kind === 'Sankey') result = sankey(viewport, opts, available());
      else if (polar) result = radarGrid(viewport, opts, hidden, available());
      else if (steps) {
        result =
          steps === 'box' ? boxGroups(viewport, opts, page) : stepPlot(viewport, kind, opts, page);
        viewport.style.display = steps === 'box' ? 'contents' : result.empty ? 'none' : '';
      } else if (thermal) result = heatmapGrid(viewport, heatLegend, opts);
      else if (stages) result = funnel(viewport, opts, page);
      else if (dots) result = scatter(viewport, opts, hidden, available());
      else result = plot(viewport, kind, opts, hidden, range, available(), colors);
      groups = result.groups;
      if (circular) {
        sections
          .get('legend')
          ?.querySelectorAll('button')
          .forEach((button, index) => {
            button.querySelector('[data-slot=share]')?.remove();
            const share = result.shares.get(items[index].id);
            if (share !== undefined) {
              const text = node(button, 'span', null, Number((share * 100).toFixed(2)) + '%');
              text.dataset.slot = 'share';
              text.setAttribute('aria-hidden', 'true');
            }
          });
      }
      if (result.empty) {
        if (!thermal && steps !== 'box') viewport.replaceChildren();
        const empty = slot(
          'empty',
          node(
            viewport,
            'p',
            null,
            labels.empty ??
              (thermal
                ? 'Нет значений для отображения'
                : circular && c.pieRoot
                  ? 'Нет положительных значений для отображения'
                  : 'Нет данных'),
          ),
        );
        empty.setAttribute('role', 'status');
        if (steps || thermal || (circular && inline)) {
          if (steps === 'box') viewport.before(empty);
          else viewport.after(empty);
          emptyNotice = empty;
        }
      }
      enableChartKeys(viewport, restoreIndex, result.activate);
      details.hidden = !steps && !thermal && !result.rows.length;
      head.replaceChildren();
      for (const [index, name] of result.head.entries()) {
        const th = node(head, 'th', inline ? null : c.headerCell);
        th.scope = 'col';
        if (line && index > 0) {
          const series = items[index - 1];
          th.append(series.label || series.id, ' (', opts.yLabel ?? 'Y', ')');
        } else th.textContent = name;
      }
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
