import assert from 'node:assert/strict';
import { mockDialog } from './dialogInteractions.mjs';
const columns = [{ key: 'name', label: 'Name' }],
  dataSource = [
    { id: 1, name: 'Bravo' },
    { id: 2, name: 'Alpha' },
  ];
export function recordActions() {
  const log = [];
  return {
    log,
    props: {
      label: 'Names',
      columns,
      slotProps: { table: { className: 'test-table' }, body: { title: 'rows' } },
      dataSource,
      pagination: { pageSize: 1, current: 1, onChange: (p) => log.push(p) },
      sticky: { offsetHeader: 4 },
      scroll: { x: 800, y: 200 },
      rowProps: (r, i) => ({ 'data-id': r.id, onClick: () => log.push(r.name), tabIndex: i }),
      headerRowProps: (cols) => ({ title: cols[0].label }),
      tableChange: (p, f, s, e) =>
        log.push([e.action, p.current, s.order, e.currentDataSource.map((r) => r.id)]),
    },
  };
}
export async function checkRows(root, log, update) {
  assert.equal(root.querySelector('.test-table tbody').title, 'rows');
  const row = () => root.querySelector('tbody tr');
  assert.equal(root.querySelector('thead').style.top, '4px');
  assert.equal(root.querySelector('thead tr').title, 'Name');
  assert.equal(root.querySelector('table').parentElement.style.maxHeight, '200px');
  row().click();
  root.querySelector('[data-focus=sort-name]').click();
  assert.equal(row().dataset.id, '2');
  root.querySelector('[data-focus=next]').click();
  assert.equal(row().dataset.id, '2');
  assert.deepEqual(log, [
    'Bravo',
    ['sort', 1, 'ascend', [2, 1]],
    2,
    ['paginate', 2, 'ascend', [2, 1]],
  ]);
  await update({ pagination: { current: 2, pageSize: 1 } });
  assert.equal(row().dataset.id, '1');
  await update({ pagination: false, processing: 'manual' });
  assert.equal(root.querySelectorAll('tbody tr').length, 2);
  assert.equal(row().dataset.id, '1');
}
export const filtersCase = {
  renderAction: (b) => {
    const span = b.ownerDocument.createElement('span');
    span.append(b);
    return span;
  },
  searchLabel: 'Find',
  resetLabel: 'Clear',
  placeholder: 'Name',
  defaultValue: { query: 'alpha', filters: {} },
  disabled: true,
};
export async function checkFilter(root, log, update) {
  const input = () => root.querySelector('input');
  assert.equal(input().getAttribute('aria-label'), 'Find');
  assert.equal(input().type, 'search');
  assert.equal(input().placeholder, 'Name');
  assert.equal(input().value, 'alpha');
  assert.ok(input().disabled);
  const clear = () => root.querySelector('button');
  assert.equal(clear().textContent, 'Clear');
  assert.equal(clear().parentElement.localName, 'span');
  clear().click();
  assert.deepEqual(log, []);
  await update({ disabled: false });
  clear().click();
  assert.deepEqual(log, [{ query: '', filters: {} }]);
}
export const crudCase = {
  controls: { RowButton: (b) => (b.title = 'Edit') },
  renderDialog: (d) => (d.title = 'Editor'),
  renderGrid: (table) => {
    table.title = 'Grid';
    return table;
  },
  label: 'Names',
  columns,
  defaultRows: dataSource,
  getLabel: (r) => 'Remove ' + r.name,
};
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));
export async function checkCrud(root, log, update) {
  const restore = mockDialog(root.ownerDocument);
  try {
    const click = (id) => root.querySelector('[data-focus=' + id + ']').click();
    let aborted;
    await update({
      load: (signal) =>
        new Promise(() => {
          aborted = signal;
        }),
    });
    await flush();
    await update({
      title: 'Projects',
      grid: { filterBar: { placeholder: 'Search projects' } },
      headingLevel: 3,
      fields: [{ key: 'name', label: 'Edit title' }],
      load: async () => dataSource.slice(0, 1),
      saveRecord: async (draft, row, signal) => {
        assert.equal(row.id, 1);
        assert.equal(signal.aborted, false);
        return { ...row, ...draft };
      },
      deleteRecord: async (row) => {
        assert.equal(row.name, 'Saved');
      },
    });
    await flush();
    assert.ok(aborted.aborted);
    assert.equal(root.querySelectorAll('tbody tr').length, 1);
    assert.equal(root.querySelector('h3').textContent, 'Projects');
    assert.equal(root.querySelector('[name=query]').placeholder, 'Search projects');
    assert.equal(
      root.querySelector('[data-focus=edit-1]').getAttribute('aria-label'),
      'Изменить Remove ' + dataSource[0].name,
    );
    click('edit-1');
    assert.equal(root.querySelector('dialog').title, 'Editor');
    assert.equal(root.querySelector('table').title, 'Grid');
    assert.equal(root.querySelector('[data-focus=edit-1]').title, 'Edit');
    assert.match(root.querySelector('dialog').textContent, /Edit title/);
    const send = () => root.querySelector('dialog [type=submit]').click();
    root.querySelector('dialog input').value = 'Saved';
    send();
    await flush();
    assert.deepEqual(log, [[{ id: 1, name: 'Saved' }]]);
    click('remove-1');
    assert.equal(root.querySelector('dialog p').textContent, 'Remove Saved');
    send();
    await flush();
    assert.deepEqual(log.at(-1), []);
  } finally {
    restore();
  }
}

export async function checkRemote(root, update) {
  const requests = [],
    changes = [];
  const props = {
    columns,
    label: 'Remote',
    pagination: { current: 1, pageSize: 1 },
    load: async ({ page }) => {
      requests.push(page);
      return { total: 2, rows: [dataSource[page - 1]] };
    },
    tableChange: (p, _f, _s, extra) => changes.push([p.current, extra.action]),
  };
  await update(props);
  await flush();
  root.querySelector('[data-focus=next]').click();
  await flush();
  assert.deepEqual(requests, [1]);
  assert.deepEqual(changes, [[2, 'paginate']]);
  assert.match(root.querySelector('tbody').textContent, /Bravo/);
  await update({ pagination: { current: 2, pageSize: 1 } });
  await flush();
  assert.deepEqual(requests, [1, 2]);
  assert.match(root.querySelector('tbody').textContent, /Alpha/);
  await update({ pagination: undefined, load: undefined, rows: dataSource, searchBy: ['id'] });
  const input = root.querySelector('input');
  input.value = '2';
  input.dispatchEvent(new root.ownerDocument.defaultView.Event('input', { bubbles: true }));
  await flush();
  assert.match(root.querySelector('tbody').textContent, /Alpha/);
  assert.doesNotMatch(root.querySelector('tbody').textContent, /Bravo/);
  await update({ searchBy: (row) => (row.id === 1 ? '2' : '') });
  assert.match(root.querySelector('tbody').textContent, /Bravo/);
  assert.doesNotMatch(root.querySelector('tbody').textContent, /Alpha/);
}
