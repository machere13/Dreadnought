import assert from 'node:assert/strict';
export async function verifySelect(root, flush, actions) {
  const win = root.ownerDocument.defaultView;
  const field = root.querySelector('[role=combobox]');
  const key = async (key) => {
    field.dispatchEvent(new win.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    await flush();
  };
  field.focus();
  await key('ArrowDown');
  assert.equal(field.getAttribute('aria-expanded'), 'true');
  assert.equal(root.querySelectorAll('[role=option]').length, 3);
  field.value = 'bet';
  field.dispatchEvent(new win.Event('input', { bubbles: true }));
  await flush();
  assert.equal(root.querySelectorAll('[role=option]').length, 1);
  await key('Enter');
  assert.deepEqual(actions, [['b']]);
  assert.equal(root.querySelector('[data-slot=tag-label]').textContent, 'tagRender Beta');
  assert.equal(
    root.querySelector('[data-value=b] [data-slot=option-label]').textContent,
    'optionRender Beta',
  );
  assert.equal(field.value, '');
  assert.equal(root.querySelector('[role=option][aria-selected=true]').dataset.value, 'b');
  assert.equal(root.querySelector('[data-value=a]').getAttribute('aria-disabled'), 'true');
  assert.equal(root.querySelector('input[type=hidden]').value, 'b');
  await key('Escape');
  assert.equal(field.getAttribute('aria-expanded'), 'false');
  assert.equal(field.ownerDocument.activeElement, field);
  await key('Backspace');
  assert.deepEqual(actions, [['b'], []]);
  assert.equal(root.querySelector('input[type=hidden]'), null);
  await key('ArrowDown');
  await key('Enter');
  assert.deepEqual(actions.at(-1), ['a']);
  root.querySelector('[data-slot=clear]').click();
  await flush();
  assert.deepEqual(actions.at(-1), []);
}
