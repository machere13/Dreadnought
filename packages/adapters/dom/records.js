import { mountSelect } from './select.js';
import { svg } from './chartSvg.js';
import { applySlot } from './slots.js';
function present(element, render, ...args) {
  if (!render) return;
  const marker = element.ownerDocument.createComment('');
  element.before(marker);
  const result = render(element, ...args);
  if (!result.contains(element)) element.remove();
  marker.replaceWith(result);
}
import {
  getFilterBarItems,
  getFilterBarValue,
  paginateTableRows,
  sortTableRows,
} from '@dreadnought/core';
import { node, action, control, mountFormView } from './forms.js';
import { enterDialog } from './index.js';

const empty = () => ({ query: '', filters: {} });
export function mountFilterBar(root, emit) {
  let opts = {},
    value = empty(),
    reset,
    search,
    fields;
  const bar = node(root, 'div'),
    chips = node(root, 'div');
  let prefix, clear;
  const selects = new Map();
  function cleanup() {
    for (const select of selects.values()) select.destroy();
    selects.clear();
    prefix = clear = undefined;
  }
  function icon(parent, d) {
    const wrapper = node(parent, 'span', opts.classes.icon);
    wrapper.dataset.ui = 'icon';
    wrapper.setAttribute('aria-hidden', 'true');
    svg(svg(wrapper, 'svg', { viewBox: opts.classes.checkBox, fill: 'currentColor' }), 'path', {
      d,
    });
  }
  function sync() {
    search.value = value.query;
    search.disabled = !!opts.disabled;
    search.placeholder = opts.placeholder ?? 'Поиск';
    search.setAttribute('aria-label', opts.searchLabel ?? 'Поиск');
    if (prefix) {
      search.parentElement.toggleAttribute('data-disabled', search.disabled);
      prefix.replaceChildren();
      if (search.value) node(prefix, 'span', opts.classes.queryLabel, search.placeholder);
      else icon(prefix, opts.classes.searchPath);
      clear.remove();
      if (search.value && !search.disabled) search.after(clear);
    }
    reset.textContent = opts.resetLabel ?? 'Сбросить';
    chips.replaceChildren();
    for (const [key, field] of fields) {
      const selected = value.filters[key] ?? '';
      const f = opts.filters.find((item) => item.key === key);
      const disabled = !!opts.disabled || !!f.disabled;
      if (selects.has(key)) {
        selects.get(key).update({
          classes: opts.classes.selectClasses,
          label: f.label,
          placeholder: f.label,
          options: f.options.map((value) => ({ value, label: value })),
          value: selected || null,
          disabled,
          allowClear: true,
          clearLabel: 'Снять фильтр: ' + f.label,
        });
      } else {
        field.value = selected;
        field.disabled = disabled;
      }
      if (!selected) continue;
      const caption = f.label + ': ' + selected;
      const styled = opts.classes.filterBar;
      const chip = action(
        styled ? node(chips, 'div') : chips,
        styled ? caption : caption + ' ×',
        opts.classes.chip ?? opts.classes.button,
        () => {
          change({ type: 'filter', key, value: null });
          (field.querySelector('[role=combobox]') ?? field).focus();
        },
      );
      chip.setAttribute('aria-label', 'Снять: ' + caption);
      chip.disabled = disabled;
      if (styled) {
        chip.replaceChildren();
        const text = node(chip, 'span', null, caption);
        text.dataset.slot = 'label';
        icon(text, opts.classes.closePath);
      }
    }
    chips.hidden = !chips.childElementCount;
    if (opts.classes.filterBar) {
      if (chips.hidden) chips.remove();
      else bar.after(chips);
    }

    reset.disabled = !!opts.disabled || (!value.query && chips.hidden);
  }
  function change(event) {
    if (opts.disabled) return sync();
    const next = getFilterBarValue(value, event);
    value = opts.value ?? next;
    sync();
    emit(next);
  }
  return {
    update(options) {
      const old = opts;
      opts = options;
      if (!search && opts.defaultValue) value = opts.defaultValue;
      if (opts.value) value = opts.value;
      else if (old.filters !== opts.filters)
        value = {
          ...value,
          filters: Object.fromEntries(
            Object.entries(value.filters).filter(([key]) =>
              opts.filters?.some((f) => f.key === key),
            ),
          ),
        };
      const c = opts.classes;
      if (
        !search ||
        old.classes !== c ||
        old.renderSearch !== opts.renderSearch ||
        old.renderFilter !== opts.renderFilter ||
        old.renderAction !== opts.renderAction ||
        JSON.stringify(old.filters) !== JSON.stringify(opts.filters)
      ) {
        cleanup();
        const slot = (parent, name) => {
          const box = node(parent, 'div');
          box.dataset.slot = name;
          return box;
        };
        if (c.filterBar) {
          root.dataset.ui = 'filter-bar';
          root.classList.add(c.filterBar);
          bar.dataset.slot = 'controls';
          chips.dataset.slot = 'active';
        }
        bar.className = c.filterBar ? '' : (c.filters ?? '');
        chips.className = c.filterBar ? '' : (c.chips ?? '');
        bar.replaceChildren();
        search = control(
          c.filterBar ? slot(bar, 'search') : bar,
          { key: 'query', label: 'Поиск' },
          c,
        );
        search.type = 'search';
        search.placeholder = 'Поиск';
        search.oninput = () => change({ type: 'search', query: search.value });
        if (c.filterBar && !opts.renderSearch) {
          prefix = node(search.parentElement, 'span');
          prefix.dataset.slot = 'prefix';
          search.before(prefix);
          clear = action(search.parentElement, '', null, () => {
            change({ type: 'search', query: '' });
            search.focus();
          });
          delete clear.dataset.ui;
          clear.dataset.slot = 'clear';
          clear.setAttribute('aria-label', 'Очистить поиск');
          icon(clear, c.closePath);
        }
        present(search, opts.renderSearch);
        fields = new Map();
        for (const f of opts.filters ?? []) {
          const holder = c.filterBar ? slot(bar, 'filter') : bar;
          if (c.selectClasses && f.options && !opts.renderFilter) {
            fields.set(f.key, holder);
            selects.set(
              f.key,
              mountSelect(holder, {
                change: (value) => change({ type: 'filter', key: f.key, value }),
                open() {},
                search() {},
              }),
            );
            continue;
          }
          const field = control(holder, f, c);
          fields.set(f.key, field);
          present(field, opts.renderFilter, f);
          field.onchange = () => change({ type: 'filter', key: f.key, value: field.value || null });
        }
        reset = action(bar, 'Сбросить', c.outlined ?? c.button, () => {
          change({ type: 'reset' });
          search.focus();
        });
        present(reset, opts.renderAction);
      }
      sync();
    },
    destroy() {
      cleanup();
      bar.remove();
      chips.remove();
    },
  };
}

function bindRow(row, attrs) {
  if (!attrs) return;
  for (const [name, value] of Object.entries(attrs)) {
    if (value == null) continue;
    if (['title', 'tabIndex', 'className'].includes(name)) row[name] = value;
    else if (name === 'style') Object.assign(row.style, value);
    else if (/^(data|aria)-[\w-]+$/.test(name)) row.setAttribute(name, String(value));
    else if (/^on[A-Z]/.test(name) && typeof value === 'function')
      row.addEventListener(
        name === 'onDoubleClick' ? 'dblclick' : name.slice(2).toLowerCase(),
        value,
      );
  }
}
const cssSize = (value) => (typeof value === 'number' ? value + 'px' : (value ?? ''));
export function mountRecords(root, events, mode) {
  const grid = mode !== 'Table',
    crud = mode === 'CrudView';
  let heading, gridRoot, gridBody, container, closeMenu;
  function styleRecords() {
    if (!grid || !c.grid) return;
    if (!gridRoot) {
      if (crud) {
        root.dataset.size = 'compact';
        const content = node(root, 'section');
        content.dataset.ui = 'crud-view';
        gridRoot = node(content, 'div');
        add.dataset.variant = 'primary';
      } else gridRoot = root;
      gridBody = node(gridRoot, 'div');
      gridBody.dataset.ui = 'data-grid';
      toolbar.dataset.slot = 'toolbar';
      gridBody.append(toolbar, status);
      container = node(gridBody, 'div');
      container.dataset.slot = 'table-container';
      container.append(scroll, pages);
    }
    if (crud) {
      root.className = c.card + ' ' + c.crud;
      gridRoot.parentElement.setAttribute('aria-label', opts.title ?? opts.label);
    }
    gridRoot.className = c.grid;
    toolbar.className = '';
  }
  const toolbar = node(root, 'div'),
    panel = grid ? node(toolbar, 'div') : null,
    filters = grid
      ? mountFilterBar(panel, (value) => {
          filter = value;
          page = 1;
          refresh('filter');
        })
      : null;
  const add = crud ? action(toolbar, 'Добавить', null, () => edit()) : null;
  let extra;
  const status = node(root, 'div');
  status.setAttribute('role', 'status');
  const scroll = node(root, 'div'),
    pages = node(root, 'nav');
  let selected = new Set(),
    expanded = new Set(),
    loaded;
  const selection = () => opts.rowSelection?.selectedRowKeys ?? selected;
  const expansion = () => opts.expandable?.expandedRowKeys ?? expanded;
  function changeSelection(keys, source) {
    if (opts.rowSelection?.selectedRowKeys === undefined) selected = keys;
    opts.rowSelection?.onChange?.(
      [...keys],
      source.filter((r) => keys.has(id(r))),
    );
    events.selectionChange?.([...keys]);
  }
  let opts = {},
    rows = [],
    c = {},
    page = 1,
    filter = empty(),
    sortKey = '',
    order = null,
    request,
    close;
  const id = (row) =>
    typeof opts.rowKey === 'function'
      ? opts.rowKey(row)
      : opts.rowKey
        ? row[opts.rowKey]
        : (row.id ?? row.key);
  let initialRequest;
  function loadRecords() {
    initialRequest?.abort();
    const load = opts.load;
    const { signal } = (initialRequest = new AbortController());
    status.hidden = false;
    status.textContent = 'Загрузка…';
    scroll.setAttribute('aria-busy', 'true');
    resetTable();
    add.disabled = true;
    Promise.resolve()
      .then(() => load(signal))
      .then((result) => {
        if (signal.aborted) return;
        rows = result;
        add.disabled = false;
        initialRequest = undefined;
        refresh();
      })
      .catch((error) => {
        if (signal.aborted) return;
        scroll.removeAttribute('aria-busy');
        status.textContent = error?.message || 'Ошибка загрузки';
        action(status, 'Повторить', c.button, loadRecords);
      });
  }
  function notifyChange(reason, sourceRows) {
    const sorter = sortKey ? { columnKey: sortKey, order } : { order: null };
    opts.tableChange?.(
      { current: page, pageSize: opts.pageSize },
      Object.fromEntries(Object.entries(filter.filters).map(([k, v]) => [k, [v]])),
      sorter,
      { action: reason, currentDataSource: sourceRows, sorters: sortKey ? [sorter] : [] },
    );
  }
  function refresh(reason) {
    if (initialRequest) return;
    request?.abort();
    const state = { ...filter, page, pageSize: opts.pageSize, sortKey, order };
    events.queryChange?.(state);
    if (!opts.load || crud) return render(undefined, undefined, reason);
    if (
      reason === 'paginate' &&
      opts.pagination?.current != null &&
      page !== opts.pagination.current
    ) {
      notifyChange(reason, loaded?.rows ?? []);
      page = opts.pagination.current;
      return;
    }
    loaded = undefined;
    const load = opts.load;
    const { signal } = (request = new AbortController());
    status.hidden = false;
    status.textContent = 'Загрузка…';
    scroll.setAttribute('aria-busy', 'true');
    resetTable();
    Promise.resolve()
      .then(() => load(state, signal))
      .then((result) => {
        if (signal.aborted) return;
        const last = Math.max(1, Math.ceil(result.total / opts.pageSize));
        if (page > last) {
          page = last;
          refresh();
          return;
        }
        loaded = result;
        render(result.rows, result.total, reason);
      })
      .catch((error) => {
        if (signal.aborted) return;
        scroll.removeAttribute('aria-busy');
        status.textContent = error?.message || 'Ошибка загрузки';
        action(status, 'Повторить', c.button, () => refresh(reason));
      });
  }
  function resetTable() {
    closeMenu?.();
    scroll.replaceChildren();
    pages.replaceChildren();
    pages.style.display = 'none';
  }
  function render(remote, total, reason) {
    const focus = scroll.ownerDocument.activeElement;
    const restore = root.contains(focus) ? focus.dataset.focus : null;
    status.hidden = !opts.loading;
    status.textContent = opts.loading ? 'Загрузка…' : '';
    scroll.setAttribute('aria-busy', String(!!opts.loading));
    resetTable();
    const columns = opts.columns;
    let items = remote;
    let sourceRows = remote ?? rows;
    if (!remote && opts.processing === 'manual') {
      items = rows;
      total = opts.pagination?.total ?? rows.length;
    }
    if (!items) {
      const filtered = getFilterBarItems(rows, filter, {
        getSearchText:
          typeof opts.searchBy === 'function'
            ? opts.searchBy
            : (r) =>
                opts.searchBy
                  ? opts.searchBy.map((key) => r[key]).join(' ')
                  : columns.map((f) => r[f.key]).join(' '),
        filters: Object.fromEntries(
          (opts.filters ?? []).map((f) => [f.key, (r) => String(r[f.key])]),
        ),
      });
      total = filtered.length;
      page = Math.min(page, Math.max(1, Math.ceil(total / opts.pageSize)));
      const sorted = sortTableRows(
        filtered,
        (a, b) =>
          String(a[sortKey] ?? '').localeCompare(String(b[sortKey] ?? ''), 'ru', { numeric: true }),
        order,
      );
      sourceRows = sorted;
      items = opts.pagination === false ? sorted : paginateTableRows(sorted, page, opts.pageSize);
    }
    if (typeof reason === 'string') {
      notifyChange(reason, sourceRows);
      if (opts.pagination?.current != null && page !== opts.pagination.current) {
        page = opts.pagination.current;
        return render(remote, total);
      }
    }
    const table = node(scroll, 'table', c.table);
    table.setAttribute('aria-label', opts.label);
    table.dataset.ui = 'table';
    scroll.dataset.slot = 'scroll-container';
    table.dataset.rowHoverable = String(opts.rowHoverable !== false);
    table.dataset.sticky = String(!!opts.sticky);
    table.dataset.bordered = String(!!opts.bordered);
    table.dataset.size = opts.size ?? 'default';
    const choice = opts.rowSelection;
    const selectable = !!choice || opts.selectable;
    const radio = choice?.type === 'radio';
    const details = opts.expandable;
    const source = remote ?? rows;
    if (choice || details) {
      const keys = source.map(id);
      if (
        keys.some((key) => typeof key !== 'number' && typeof key !== 'string') ||
        new Set(keys).size !== keys.length
      )
        throw new Error('Table selection and expansion require unique row keys');
    }
    const checkedKeys = new Set(selection());
    const expandedKeys = new Set(expansion());
    const disabled = new Set(
      selectable ? items.filter((r) => choice?.getCheckboxProps?.(r)?.disabled).map(id) : [],
    );
    if (!c.table) table.style.tableLayout = 'fixed';
    table.style.width = '100%';
    const widths = [
      ...(selectable ? [48] : []),
      ...(details ? [48] : []),
      ...columns.map((f) => Math.max(80, f.width ?? 168)),
      ...(crud ? [212] : []),
    ];
    if (!c.table) {
      table.style.minWidth = widths.reduce((a, b) => a + b, 0) + 'px';
      const group = node(table, 'colgroup');
      for (const w of widths) node(group, 'col').style.width = w + 'px';
    } else if (opts.scroll?.x != null) {
      table.style.minWidth = cssSize(opts.scroll.x);
    }
    function sizeColumn(cell, column) {
      if (c.table && column.width) {
        cell.style.width = cell.style.minWidth = cssSize(column.width);
      }
    }
    const head = node(node(table, 'thead'), 'tr');
    bindRow(head, opts.headerRowProps?.(columns, 0));
    if (opts.sticky) {
      head.parentNode.style.position = 'sticky';
      head.parentNode.style.top = cssSize(opts.sticky.offsetHeader ?? 0);
      head.parentNode.style.zIndex = '1';
    }
    if (!c.table && opts.scroll?.x != null) table.style.width = cssSize(opts.scroll.x);
    function th(text) {
      const cell = node(head, 'th', c.headerCell, text);
      cell.scope = 'col';
      return cell;
    }
    function toggle(parent, label, checked, fn) {
      parent.dataset.slot = 'selection-cell';
      const type = radio ? 'radio' : 'checkbox';
      parent.className = '';
      parent.dataset.fixed = 'left';
      Object.assign(parent.style, {
        position: 'sticky',
        left: 0,
        zIndex: parent.tagName === 'TH' ? 3 : 1,
      });
      const wrap = c[type] ? node(parent, 'label', c[type]) : parent;
      const input = node(wrap, 'input');
      if (wrap !== parent) {
        wrap.dataset.ui = type;
        input.dataset.slot = 'control';
        const indicator = node(wrap, 'span');
        indicator.dataset.slot = 'indicator';
        indicator.setAttribute('aria-hidden', 'true');
        if (radio) node(indicator, 'span', c.dot);
        else {
          const icon = node(indicator, 'span', c.icon);
          icon.dataset.ui = 'icon';
          svg(
            svg(icon, 'svg', {
              viewBox: c.checkBox,
              fill: 'currentColor',
              focusable: false,
              'aria-hidden': true,
            }),
            'path',
            { d: c.checkPath },
          );
        }
      }
      input.type = radio ? 'radio' : 'checkbox';
      input.checked = checked;
      input.style.accentColor = 'currentColor';
      if (radio) {
        input.onkeydown = (e) => {
          if (
            !['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'].includes(e.key) ||
            e.altKey ||
            e.ctrlKey ||
            e.metaKey ||
            e.defaultPrevented
          )
            return;
          e.preventDefault();
          const group = Array.from(table.querySelectorAll('input[type=radio]:enabled'));
          const delta = e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 1;
          const target = group[(group.indexOf(input) + delta + group.length) % group.length];
          target?.focus({ preventScroll: true });
          target?.click();
        };
      }
      input.setAttribute('aria-label', label);
      input.onchange = () => {
        fn(input.checked);
        changeSelection(checkedKeys, source);
        render(remote, total);
      };
      return input;
    }
    const set = (r, on) => {
      if (radio) checkedKeys.clear();
      if (on) checkedKeys.add(id(r));
      else checkedKeys.delete(id(r));
    };
    if (selectable) {
      const cell = th();
      cell.className = '';
      cell.dataset.slot = 'selection-cell';
      cell.setAttribute('aria-label', 'Выбор строк');
      if (radio) {
        cell.dataset.fixed = 'left';
        Object.assign(cell.style, { position: 'sticky', left: 0, zIndex: 3 });
      } else {
        const eligible = items.filter((r) => !disabled.has(id(r)));
        const count = eligible.filter((r) => checkedKeys.has(id(r))).length;
        const all = toggle(cell, 'Выбрать страницу', count > 0 && count === eligible.length, (on) =>
          eligible.forEach((r) => set(r, on)),
        );
        all.indeterminate = count > 0 && count < eligible.length;
        if (all.indeterminate) {
          all.setAttribute('aria-checked', 'mixed');
          const indicator = all.nextElementSibling;
          if (indicator) {
            indicator.replaceChildren();
            node(indicator, 'span').dataset.slot = 'mixed-mark';
          }
        }
        all.disabled = !eligible.length;
        if (all.disabled && c.checkbox) all.parentElement.dataset.disabled = '';

        all.dataset.focus = 'all';
      }
    }
    if (details) th(details.columnTitle).dataset.slot = 'expansion-cell';
    for (const col of columns) {
      const cell = th();
      sizeColumn(cell, col);
      if (col.sortable === false) {
        cell.textContent = col.label;
        continue;
      }
      const current = sortKey === col.key ? order : null;
      cell.setAttribute(
        'aria-sort',
        current === 'ascend' ? 'ascending' : current ? 'descending' : 'none',
      );
      const b = action(cell, col.label, null, () => {
        order = current === 'ascend' ? 'descend' : current ? null : 'ascend';
        sortKey = order ? col.key : '';
        page = 1;
        refresh('sort');
      });
      b.dataset.slot = 'sort-trigger';
      b.dataset.focus = 'sort-' + col.key;
      b.setAttribute('aria-label', 'Сортировать ' + col.label);
      const indicator = node(b, 'span');
      const arrows = svg(indicator, 'svg', {
        width: '.8em',
        height: '1em',
        viewBox: '0 0 12 16',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 1.4,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        style: 'display:block',
      });
      svg(arrows, 'path', { d: 'M6 2v12' });
      if (current !== 'descend') svg(arrows, 'path', { d: 'm3 5 3-3 3 3' });
      if (current !== 'ascend') svg(arrows, 'path', { d: 'm3 11 3 3 3-3' });

      indicator.dataset.slot = 'sort-indicator';
      indicator.setAttribute('aria-hidden', 'true');
    }
    if (crud) th('Действия');
    const body = node(table, 'tbody');
    for (const [index, row] of items.entries()) {
      const tr = node(body, 'tr');
      bindRow(tr, opts.rowProps?.(row, index));
      const key = selectable || details ? id(row) : undefined;
      const title = row[columns[0]?.key] ?? key;
      if (selectable) {
        tr.dataset.selected = String(checkedKeys.has(key));
        const input = toggle(
          node(tr, 'td', c.cell),
          'Выбрать ' + title,
          checkedKeys.has(key),
          (on) => set(row, on),
        );
        input.disabled = disabled.has(key);
        if (input.disabled && c[input.type]) input.parentElement.dataset.disabled = '';
        input.dataset.focus = 'row-' + key;
      }
      if (details) {
        const cell = node(tr, 'td', c.cell);
        cell.dataset.slot = 'expansion-cell';
        if (details.rowExpandable?.(row) !== false) {
          const open = expandedKeys.has(key);
          const btn = action(cell, open ? '−' : '+', null, () => {
            if (open) expandedKeys.delete(key);
            else expandedKeys.add(key);
            if (details.expandedRowKeys === undefined) expanded = expandedKeys;
            details.onExpand?.(!open, row);
            details.onExpandedRowsChange?.([...expandedKeys]);
            render(remote, total);
          });
          btn.dataset.slot = 'expand-trigger';
          btn.dataset.focus = 'expand-' + key;
          btn.setAttribute('aria-expanded', String(open));
          btn.setAttribute('aria-label', (open ? 'Свернуть ' : 'Развернуть ') + title);
          if (open) {
            const detail = node(body, 'tr');
            detail.dataset.slot = 'expanded-row';
            const detailCell = node(detail, 'td', c.cell, details.expandedRowRender(row, index));
            detailCell.dataset.slot = 'detail-cell';
            detailCell.colSpan = widths.length;
          }
        }
      }
      for (const col of columns) sizeColumn(node(tr, 'td', c.cell, row[col.key] ?? '—'), col);
      if (crud) {
        const actions = node(node(tr, 'td', c.cell), 'div', c.actions);
        action(actions, 'Изменить', c.button, () => edit(row)).dataset.focus = 'edit-' + id(row);
        action(actions, 'Удалить', c.danger, () => edit(row, true)).dataset.focus =
          'remove-' + id(row);
        const label = opts.getLabel?.(row) ?? row[opts.fields?.[0]?.key] ?? title;
        actions.firstElementChild.setAttribute('aria-label', 'Изменить ' + label);
        actions.lastElementChild.setAttribute('aria-label', 'Удалить ' + label);
        if (c.crud) {
          actions.dataset.slot = 'commands';
          if (!opts.controls?.DeleteAction && !opts.controls?.RowButton && !opts.controls?.Button)
            deleteMenu(actions.lastElementChild, row, label);
        }
        opts.controls?.RowButton?.(actions.firstElementChild);
        opts.controls?.DeleteAction?.(actions.lastElementChild);
      }
    }
    if (!items.length && !opts.loading) {
      const emptyCell = node(node(body, 'tr'), 'td');
      emptyCell.colSpan = widths.length;
      emptyCell.dataset.slot = 'empty';
      node(
        emptyCell,
        'div',
        null,
        opts.locale?.emptyText ??
          (crud
            ? 'Нет записей'
            : grid && rows.length
              ? 'По этим фильтрам ничего не найдено'
              : 'Нет данных'),
      ).dataset.slot = 'empty-content';
    }
    if (opts.summary)
      node(node(node(table, 'tfoot'), 'tr'), 'td', c.cell, opts.summary([...items])).colSpan =
        widths.length;
    const last = Math.max(1, Math.ceil(total / opts.pageSize));
    if (last > 1 && opts.pagination !== false) {
      pages.style.display = '';
      const go = (delta) => {
        page += delta;
        opts.pagination?.onChange?.(page, opts.pageSize);
        refresh('paginate');
      };
      if (c.pageRoot) {
        const nav = pages;
        nav.className = c.pageRoot;
        nav.dataset.slot = 'pagination';
        nav.setAttribute('aria-label', 'Страницы таблицы');
        const step = (delta, label, symbol) => {
          const b = action(nav, symbol, c.pageButton, () => go(delta));
          delete b.dataset.ui;
          b.setAttribute('aria-label', label);
          b.disabled = delta < 0 ? page === 1 : page === last;
          b.dataset.focus = delta < 0 ? 'prev' : 'next';
        };
        step(-1, 'Предыдущая страница', '‹');
        node(nav, 'span', c.pageSummary, page + ' / ' + last);
        step(1, 'Следующая страница', '›');
      } else {
        const prev = action(pages, 'Назад', c.button, () => go(-1));
        prev.disabled = page === 1;
        prev.dataset.focus = 'prev';
        node(pages, 'span', null, page + ' из ' + last);
        const next = action(pages, 'Далее', c.button, () => go(1));
        next.disabled = page === last;
        next.dataset.focus = 'next';
      }
    }
    applySlot(table, opts.slotProps?.table);
    applySlot(head.parentElement, opts.slotProps?.header);
    applySlot(body, opts.slotProps?.body);
    present(table, crud ? opts.renderGrid : opts.renderTable);
    extra?.remove();
    extra = opts.actions?.({
      refresh: () => refresh(),
      selectedKeys: [...selection()],
      ...(crud ? { create: () => edit() } : {}),
    });
    if (extra) toolbar.append(extra);
    if (restore) {
      const target = Array.from(root.querySelectorAll('[data-focus]')).find(
        (el) => el.dataset.focus === restore && !el.disabled,
      );
      const fallback =
        restore === 'next' || restore === 'prev' ? pages.querySelector('button:enabled') : add;
      (target ?? fallback)?.focus({ preventScroll: true });
    }
  }
  function deleteMenu(trigger, row, label) {
    trigger.className = c.button;
    trigger.replaceChildren();
    trigger.setAttribute('aria-label', 'Действия: ' + label);
    trigger.setAttribute('aria-haspopup', 'menu');
    trigger.setAttribute('aria-expanded', 'false');
    const caption = node(trigger, 'span');
    caption.dataset.slot = 'label';
    const icon = node(caption, 'span', c.icon);
    icon.dataset.ui = 'icon';

    icon.setAttribute('aria-hidden', 'true');
    svg(svg(icon, 'svg', { viewBox: c.checkBox, fill: 'currentColor' }), 'path', {
      d: c.ellipsisPath,
    });
    trigger.onclick = () => {
      if (trigger.getAttribute('aria-expanded') === 'true') {
        closeMenu?.();
        return;
      }
      closeMenu?.();
      const doc = root.ownerDocument;
      const menu = node(doc.body, 'div', c.card);
      menu.setAttribute('role', 'menu');
      menu.setAttribute('aria-label', label);
      menu.dataset.size = 'compact';
      Object.assign(menu.style, { position: 'fixed', zIndex: '999' });
      const item = action(menu, 'Удалить', c.danger, () => {
        closeMenu();
        trigger.focus();
        edit(row, true);
      });
      item.setAttribute('role', 'menuitem');
      const rect = trigger.getBoundingClientRect();
      menu.style.left = Math.max(0, rect.right - menu.offsetWidth) + 'px';
      menu.style.top =
        (rect.bottom + menu.offsetHeight > doc.documentElement.clientHeight
          ? rect.top - menu.offsetHeight
          : rect.bottom) + 'px';
      trigger.setAttribute('aria-expanded', 'true');
      function outside(e) {
        if (!menu.contains(e.target) && !trigger.contains(e.target)) closeMenu?.();
      }
      function dismiss() {
        closeMenu?.();
      }
      closeMenu = () => {
        doc.removeEventListener('pointerdown', outside, true);
        doc.removeEventListener('focusin', outside, true);
        doc.removeEventListener('scroll', dismiss, true);
        doc.defaultView.removeEventListener('resize', dismiss);
        trigger.setAttribute('aria-expanded', 'false');
        menu.remove();
        closeMenu = null;
      };
      menu.onkeydown = (e) => {
        if (e.key === 'Escape' || e.key === 'Tab') {
          closeMenu();
          trigger.focus();
        }
      };
      doc.addEventListener('pointerdown', outside, true);
      doc.addEventListener('focusin', outside, true);
      doc.addEventListener('scroll', dismiss, true);
      doc.defaultView.addEventListener('resize', dismiss);
      item.focus({ preventScroll: true });
    };
    trigger.onkeydown = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        trigger.click();
      }
    };
  }
  function edit(row, remove = false) {
    const dialog = node(root, 'dialog', c.dialog);
    const title = remove ? 'Удалить запись?' : row ? 'Изменить запись' : 'Новая запись';
    dialog.setAttribute('aria-label', title);
    node(dialog, 'h2', null, title);
    if (remove) node(dialog, 'p', null, opts.getLabel?.(row) ?? String(row[opts.columns[0].key]));
    const form = node(dialog, 'div');
    const editor = mountFormView(form, (record) => {
      const next = remove
        ? rows.filter((r) => id(r) !== id(row))
        : row
          ? rows.map((r) => (id(r) === id(row) ? record : r))
          : [...rows, record];
      if (remove) {
        const keys = new Set(selection());
        if (keys.delete(id(row))) changeSelection(keys, next);
        expanded.delete(id(row));
      }

      close();
      rows = next;
      refresh();
      events.rowsChange(next);
    });
    const key = opts.rowKey ?? 'id';
    editor.update({
      embedded: true,
      classes: c,
      fields: remove
        ? []
        : (opts.fields ?? opts.columns)
            .filter((f) => f.key !== key)
            .map((f) => ({ ...f, initial: String(row?.[f.key] ?? f.initial ?? '') })),
      submitLabel: remove ? 'Удалить' : 'Сохранить',
      save: async (values, signal) => {
        if (remove && opts.deleteRecord) {
          await opts.deleteRecord(row, signal);
          return;
        }
        if (!remove && opts.saveRecord) {
          const result = await opts.saveRecord({ ...values }, row, signal);
          if (
            !result ||
            !['string', 'number'].includes(typeof id(result)) ||
            rows.some((other) => other !== row && id(other) === id(result))
          )
            throw new Error('Для каждой записи нужен уникальный ключ');
          for (const field of Object.keys(values)) delete values[field];
          Object.assign(values, result);
          return;
        }
        const record = { ...row, ...values, [key]: row ? id(row) : crypto.randomUUID() };
        const saved = await opts.save?.(
          remove ? 'delete' : row ? 'update' : 'create',
          record,
          signal,
        );
        Object.assign(values, saved ?? record);
      },
    });
    const reset = dialog.querySelector('[type=reset]');
    reset.type = 'button';
    reset.textContent = 'Отмена';
    reset.onclick = () => close();
    if (remove) reset.autofocus = true;
    opts.controls?.CancelButton?.(reset);
    if (!remove) present(form, opts.renderFields);
    const leave = enterDialog(dialog, () => close());
    close = () => {
      editor.destroy();
      leave();
      dialog.remove();
      close = null;
    };
    opts.renderDialog?.(dialog, close);
  }
  return {
    update(options) {
      const old = opts;
      options = {
        ...options,
        filterBar: options.grid?.filterBar ?? options.filterBar,
        filters: options.grid?.filters ?? options.filters ?? options.filterBar?.filters,
        scroll: options.grid?.scroll ?? options.scroll,
        searchBy: options.grid?.searchBy ?? options.searchBy,
        pagination: options.grid?.pagination ?? options.pagination,
      };
      options = {
        ...options,
        rows: options.rows ?? options.dataSource,
        pageSize:
          options.pagination?.pageSize ?? options.pagination?.defaultPageSize ?? options.pageSize,
      };
      const start = options.pagination?.current ?? options.pagination?.defaultCurrent ?? 1;
      if (!Number.isSafeInteger(start) || start < 1)
        throw new RangeError('current must be a positive integer');
      if (!Number.isSafeInteger(options.pageSize) || options.pageSize < 1)
        throw new RangeError('pageSize must be a positive integer');
      opts = options;
      c = opts.classes;
      if (!opts.columns) {
        initialRequest?.abort();
        initialRequest = undefined;
        request?.abort();
        loaded = undefined;
        root.hidden = true;
        return;
      }
      root.hidden = false;
      root.className = c.records ?? '';
      scroll.className = c.scroll ?? '';
      scroll.style.maxHeight = cssSize(opts.scroll?.y);
      scroll.style.overflow = opts.scroll ? 'auto' : '';
      pages.className = c.pages ?? '';
      toolbar.className = c.toolbar ?? '';
      styleRecords();
      if (crud) {
        const tag = opts.headingLevel === 3 ? 'h3' : 'h2';
        if (!opts.title || heading?.localName !== tag) {
          heading?.remove();
          heading = undefined;
        }
        if (opts.title) {
          if (!heading) {
            heading = root.ownerDocument.createElement(tag);
            (gridRoot?.parentElement ?? root).prepend(heading);
          }
          heading.textContent = opts.title;
        }
      }
      if (add) {
        add.className = c.primary ?? '';
        if (!opts.load) {
          initialRequest?.abort();
          initialRequest = undefined;
          add.disabled = false;
        }
      }
      filters?.update({ ...opts.filterBar, filters: opts.filters, classes: c });
      if (panel && old.renderFilters !== opts.renderFilters) {
        while (toolbar.firstChild && toolbar.firstChild !== add && toolbar.firstChild !== extra)
          toolbar.firstChild.remove();
        toolbar.prepend(panel);
        present(panel, opts.renderFilters);
      }
      if (add && old.controls !== opts.controls) opts.controls?.Button?.(add);
      for (const [key, element] of Object.entries({ root, scroll, toolbar, pages, status }))
        applySlot(element, opts.slotProps?.[key]);
      if (!old.columns) {
        selected = new Set(opts.rowSelection?.defaultSelectedRowKeys);
        expanded = new Set(opts.expandable?.defaultExpandedRowKeys);
      }
      if (!old.columns || old.rows !== opts.rows) {
        rows = opts.rows ?? opts.defaultRows ?? [];
        if (!opts.rowSelection && !opts.load) {
          const ids = new Set(rows.map(id));
          for (const key of selected) if (!ids.has(key)) selected.delete(key);
        }
      }
      if (
        !old.columns ||
        old.load !== opts.load ||
        old.pagination?.current !== opts.pagination?.current ||
        old.pageSize !== opts.pageSize ||
        JSON.stringify(old.filters) !== JSON.stringify(opts.filters)
      ) {
        page = start;
        filter = {
          ...filter,
          filters: Object.fromEntries(
            Object.entries(filter.filters).filter(([k]) => opts.filters?.some((f) => f.key === k)),
          ),
        };
        if (crud && opts.load && (!old.columns || opts.load !== old.load)) loadRecords();
        else refresh();
      } else if ((!opts.load || crud) && !initialRequest) render();
      else if (loaded) render(loaded.rows, loaded.total);
    },
    destroy() {
      request?.abort();
      initialRequest?.abort();
      close?.();
      closeMenu?.();
      filters?.destroy();
      root.replaceChildren();
    },
  };
}
