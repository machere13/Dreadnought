import assert from 'node:assert/strict';
export const windowSettings = {
  label: 'Отдел',
  options: Array.from({ length: 1000 }, (_, i) => ({
    label: 'Отдел ' + i,
    value: String(i),
    disabled: i === 999,
  })),
  virtual: { height: 128, itemHeight: 32, overscan: 1 },
  defaultValue: '15',
  defaultOpen: true,
  name: 'unit',
  allowClear: true,
  clearLabel: 'Снять выбор',
};
export async function verifyWindow(root, update, opens, values) {
  const doc = root.ownerDocument,
    win = doc.defaultView;
  const field = root.querySelector('[role=combobox]'),
    list = root.querySelector('[role=listbox]');
  const key = (key) =>
    field.dispatchEvent(new win.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
  const active = () => doc.getElementById(field.getAttribute('aria-activedescendant'));
  const visible = () => list.querySelectorAll('[role=option]');
  assert.equal(field.value, 'Отдел 15');
  assert.equal(active().dataset.value, '15');
  assert.ok(visible().length < 10);
  assert.deepEqual(opens, []);
  list.scrollTop = 16000;
  list.dispatchEvent(new win.Event('scroll'));
  assert.ok(list.querySelector('[data-value="500"]'));
  assert.equal(active().dataset.value, '15');
  assert.ok(visible().length < 10);
  key('End');
  assert.equal(active().dataset.value, '998');
  assert.equal(active().getAttribute('aria-posinset'), '999');
  assert.equal(active().getAttribute('aria-setsize'), '1000');
  key('Enter');
  assert.deepEqual(values, ['998']);
  assert.equal(field.value, 'Отдел 998');
  assert.equal(list.hidden, true);
  assert.deepEqual(opens, [false]);
  const form = doc.createElement('form');
  root.parentNode.insertBefore(form, root);
  form.append(root);
  try {
    await update({ open: false });
    form.reset();
    await Promise.resolve();
    assert.equal(field.value, 'Отдел 15');
    key('ArrowDown');
    assert.equal(list.hidden, true);
    assert.deepEqual(opens, [false, true]);
    await update({ open: true, showSearch: true });
    field.value = 'Отдел 100';
    field.dispatchEvent(new win.Event('input', { bubbles: true }));
    assert.equal(visible().length, 1);
    assert.equal(active().dataset.value, '100');
    key('Escape');
    assert.equal(list.hidden, false);
    assert.equal(opens.at(-1), false);
    await update({ open: false, multiple: true, defaultValue: ['4', '2', '8'], maxTagCount: 1 });
    assert.deepEqual(new win.FormData(form).getAll('unit'), ['4', '2', '8']);
    assert.equal(root.querySelectorAll('[data-slot=remove]').length, 1);
    assert.ok(root.textContent.includes('+2'));
    await update({ clearContent: 'Сброс', removeContent: 'Убрать', indicator: '↓' });
    for (const [slot, text] of [
      ['clear', 'Сброс'],
      ['remove', 'Убрать'],
      ['indicator', '↓'],
    ]) {
      assert.equal(root.querySelector('[data-slot=' + slot + ']').textContent, text);
    }
    assert.equal(
      root.querySelector('[data-slot=remove]').getAttribute('aria-label'),
      'Удалить Отдел 4',
    );
    root.querySelector('[aria-label="Снять выбор"]').click();
    assert.deepEqual(values.at(-1), []);
    assert.deepEqual(new win.FormData(form).getAll('unit'), []);
  } finally {
    form.replaceWith(root);
  }
}
