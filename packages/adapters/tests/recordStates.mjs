import assert from 'node:assert/strict';

export const gridSettings = {
  label: 'Команда',
  columns: [{ key: 'title', label: 'Имя' }],
  rows: [
    { code: 10, title: 'Ира' },
    { code: 20, title: 'Кирилл' },
    { code: 30, title: 'Марк' },
  ],
  rowKey: (r) => r.code,
  pageSize: 2,
  bordered: true,
  rowHoverable: false,
  size: 'small',
  summary: (rows) => 'Всего ' + rows.length,
};
export async function verifyRecordOptions(root, update, events, remote) {
  const one = (s) => root.querySelector(s),
    many = (s) => [...root.querySelectorAll(s)];
  const keys = [],
    expanded = [];
  const choice = {
    selectedRowKeys: [30],
    getCheckboxProps: (r) => ({ disabled: r.code === 20 }),
    onChange: (ids, rows) => keys.push([ids, rows.map((r) => r.code)]),
  };
  const details = {
    expandedRowKeys: [],
    rowExpandable: (r) => r.code !== 20,
    expandedRowRender: (r, i) => r.title + ' ' + i,
    onExpand: (open, r) => expanded.push([open, r.code]),
    onExpandedRowsChange: (ids) => expanded.push(ids),
  };
  await update({ rowSelection: choice, expandable: details });
  const table = one('table');
  assert.equal(table.dataset.bordered, 'true');
  assert.equal(table.dataset.size, 'small');
  assert.equal(table.dataset.rowHoverable, 'false');
  assert.equal(one('tfoot td').textContent, 'Всего 2');
  assert.equal(one('tfoot td').colSpan, 3);
  assert.equal(one('[data-focus=row-20]').disabled, true);
  const all = () => one('[data-focus=all]');
  all().click();
  assert.deepEqual(events.at(-1), [30, 10]);
  assert.deepEqual(keys.at(-1), [
    [30, 10],
    [10, 30],
  ]);
  assert.equal(all().checked, false);
  await update({ rowSelection: { ...choice, selectedRowKeys: [10, 30] } });
  assert.equal(all().checked, true);
  all().click();
  assert.deepEqual(events.at(-1), [30]);
  assert.equal(many('tbody button').length, 1);
  one('[data-focus=expand-10]').click();
  assert.deepEqual(expanded, [[true, 10], [10]]);
  assert.equal(one('[data-slot=expanded-row]'), null);
  await update({ expandable: { ...details, expandedRowKeys: [10] } });
  assert.equal(one('[data-slot=expanded-row] td').textContent, 'Ира 0');
  assert.equal(one('[data-slot=expanded-row] td').colSpan, 3);
  one('[data-focus=expand-10]').click();
  assert.deepEqual(expanded.slice(-2), [[false, 10], []]);
  await update({
    rowSelection: { type: 'radio' },
    expandable: { expandedRowRender: details.expandedRowRender },
  });
  assert.equal(all(), null);
  one('[data-focus=row-10]').click();
  one('[data-focus=row-10]').focus();
  one('[data-focus=row-10]').dispatchEvent(
    new root.ownerDocument.defaultView.KeyboardEvent('keydown', {
      key: 'ArrowDown',
      bubbles: true,
      cancelable: true,
    }),
  );
  assert.equal(root.ownerDocument.activeElement, one('[data-focus=row-20]'));
  assert.deepEqual(events.at(-1), [20]);
  assert.equal(many('input[type=radio]:checked').length, 1);
  one('[data-focus=expand-10]').click();
  assert.equal(one('[data-focus=expand-10]').getAttribute('aria-expanded'), 'true');
  one('[data-focus=next]').click();
  assert.equal(one('tfoot td').textContent, 'Всего 1');
  one('[data-focus=prev]').click();
  assert.equal(one('[data-slot=expanded-row] td').textContent, 'Ира 0');
  await update({ rows: [], loading: true, locale: { emptyText: 'Пусто' } });
  assert.ok(one('[aria-busy=true]'));
  assert.equal(one('tbody td'), null);
  await update({ loading: false });
  assert.equal(one('tbody td').textContent, 'Пусто');
  if (remote) {
    let count = 0;
    await update({
      load: async () => {
        count++;
        return { rows: gridSettings.rows, total: 3 };
      },
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    await update({ rowSelection: { selectedRowKeys: [10] } });
    assert.equal(one('[data-focus=row-10]').checked, true);
    assert.equal(count, 1);
  }
}
