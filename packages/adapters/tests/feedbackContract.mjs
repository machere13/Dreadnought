import assert from 'node:assert/strict';
export async function verifyFeedback(root, flush, setProgress) {
  const get = (selector) => root.querySelector(selector);
  const fieldset = get('[data-ui=checkbox-group]');
  const [first, blocked] = fieldset.querySelectorAll('input');
  assert.equal(fieldset.querySelector('legend').textContent.trim(), 'Channels');
  assert.ok(blocked.disabled);
  blocked.click();
  first.click();
  await flush();
  assert.equal(first.checked, true);
  const radio = get('[data-ui=radio-group]');
  const choices = radio.querySelectorAll('input');
  choices[1].click();
  await flush();
  assert.ok(!choices[0].checked && choices[1].checked);
  assert.equal(get('[data-ui=empty] [role=status]').textContent.trim(), 'Ничего не найдено');
  assert.equal(root.querySelectorAll('[data-ui=skeleton] [aria-hidden=true]').length, 3);
  const progress = get('[role=progressbar]');
  assert.equal(progress.getAttribute('aria-valuenow'), '999');
  assert.equal(progress.textContent.trim(), '>99%');
  for (const [value, expected, label] of [
    [1, '1', '<1%'],
    [-1, '0', '0%'],
    [500, '500', '50%'],
    [1001, '1000', '100%'],
  ]) {
    await setProgress(value);
    assert.equal(get('[role=progressbar]'), progress);
    assert.equal(progress.getAttribute('aria-valuenow'), expected);
    assert.equal(progress.textContent.trim(), label);
  }
  const alert = get('[data-ui=alert]');
  assert.equal(alert.getAttribute('role'), 'alert');
  alert.querySelector('button').click();
  await flush();
  assert.ok(!get('[data-ui=alert]'));
  const toast = get('[data-ui=toast-viewport] [data-ui=toast]');
  assert.equal(toast.getAttribute('role'), 'status');
  const event = new root.ownerDocument.defaultView.KeyboardEvent('keydown', {
    key: 'Escape',
    bubbles: true,
    cancelable: true,
  });
  toast.querySelector('button').dispatchEvent(event);
  await flush();
  assert.ok(event.defaultPrevented);
  assert.ok(!get('[data-ui=toast]'));
}

export function verifyQueue(create, read) {
  for (const maxCount of [0, -1, 1.1, Infinity])
    assert.throws(() => create({ maxCount }), RangeError);
  const queue = create({ maxCount: 2 });
  const a = queue.add({ title: 'One' });
  const b = queue.add({ title: 'Two' });
  const c = queue.add({ title: 'Three' });
  assert.deepEqual(
    read(queue).map((item) => item.id),
    [b, c],
  );
  queue.update(a, { title: 'Discarded' });
  queue.update(b, { description: 'Updated' });
  assert.deepEqual(read(queue)[0].props, { title: 'Two', description: 'Updated', open: true });
  read(queue)[0].openChange(false);
  assert.deepEqual(
    read(queue).map((item) => item.id),
    [c],
  );
  queue.remove(c);
  assert.equal(read(queue).length, 0);
  assert.notEqual(queue.add({ title: 'Four' }), a);
  queue.clear();
  assert.equal(read(queue).length, 0);
}
