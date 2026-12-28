import assert from 'node:assert/strict';
export function externalModels(doc) {
  const calls = [];
  const form = {
    values: { name: 'Alice' },
    errors: { name: 'Invalid' },
    setValue(key, value) {
      calls.push([key, value]);
    },
    reset() {
      calls.push('reset');
    },
  };
  const upload = {
    items: [{ file: new doc.defaultView.File(['text'], 'note.txt'), id: '1', status: 'error' }],
    retry: (id) => calls.push(['retry', id]),
    remove: (id) => calls.push(['remove', id]),
    start() {},
    cancel() {},
    add() {},
  };
  return {
    form,
    upload,
    check(root) {
      const field = root.querySelector('input[name=name]');
      assert.equal(field.value, 'Alice');
      assert.equal(field.getAttribute('aria-invalid'), 'true');
      field.value = 'Bob';
      field.dispatchEvent(new doc.defaultView.Event('input', { bubbles: true }));
      assert.equal(field.value, 'Alice');
      field.form.reset();
      assert.equal(field.value, 'Alice');
      assert.equal(root.querySelector('[data-slot=file] [data-slot=name]').textContent, 'note.txt');
      assert.equal(
        root.querySelector('[data-slot=file] [data-slot=status]').textContent,
        'Не удалось загрузить',
      );
      for (const b of root.querySelectorAll('li button')) b.click();
      assert.deepEqual(calls, [['name', 'Bob'], 'reset', ['retry', '1'], ['remove', '1']]);
    },
  };
}
