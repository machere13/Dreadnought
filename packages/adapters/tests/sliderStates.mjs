import assert from 'node:assert/strict';
export const settings = {
  label: 'Цена',
  tooltip: { formatter: (v) => v + ' ₽' },
  renderThumb: (_, index) => (index ? 'B' : 'A'),
  name: 'cost',
  range: true,
  orientation: 'vertical',
  values: [20, 80],
  min: 0,
  max: 100,
  step: 10,
};
export async function verifySlider(root, update, events) {
  const win = root.ownerDocument.defaultView;
  const [lo, hi] = root.querySelectorAll('[role=slider]');
  const key = (el, key) =>
    el.dispatchEvent(new win.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
  const values = () => [...root.querySelectorAll('input[name=cost]')].map((e) => Number(e.value));
  assert.equal(lo.getAttribute('aria-orientation'), 'vertical');
  assert.equal(hi.title, '80 ₽');
  assert.equal(lo.getAttribute('aria-valuetext'), '20 ₽');
  assert.equal(hi.textContent, 'B');
  await update({ tooltip: false });
  assert.equal(hi.hasAttribute('title'), false);
  assert.equal(lo.hasAttribute('aria-valuetext'), false);
  assert.deepEqual(values(), [20, 80]);
  key(lo, 'ArrowUp');
  assert.deepEqual(events, [[30, 80]]);
  assert.deepEqual(values(), [20, 80]);
  key(lo, 'End');
  assert.deepEqual(events.at(-1), [80, 80]);
  key(hi, 'Home');
  assert.deepEqual(events.at(-1), [20, 20]);
  await update({
    values: [30, 80],
    marks: { 0: 'Нет', 30: 'Мало', 80: 'Много', 100: 'Все' },
    step: null,
  });
  key(hi, 'ArrowUp');
  assert.deepEqual(events.at(-1), [30, 100]);
  root.querySelector('[data-slot=mark]').click();
  assert.deepEqual(events.at(-1), [0, 80]);
  const count = events.length;
  await update({ disabled: true });
  key(lo, 'Home');
  assert.equal(events.length, count);
  assert.equal(lo.tabIndex, -1);
  await update({ disabled: false, range: false, step: 5, marks: {}, value: 35 });
  assert.deepEqual(values(), [35]);
  assert.equal(root.querySelectorAll('[role=slider]').length, 1);
  key(lo, 'ArrowDown');
  assert.equal(events.at(-1), 30);
  const form = root.ownerDocument.createElement('form');
  form.id = 'slider-form';
  root.ownerDocument.body.append(form);
  try {
    await update({ form: form.id, range: true, values: undefined, defaultValues: [25, 75] });
    const data = () => new win.FormData(form).getAll('cost');
    assert.deepEqual(data(), ['25', '75']);
    key(lo, 'ArrowUp');
    assert.deepEqual(data(), ['30', '75']);
    const emitted = events.length;
    form.addEventListener('reset', (e) => e.preventDefault(), { once: true });
    form.reset();
    await Promise.resolve();
    assert.deepEqual(data(), ['30', '75']);
    form.reset();
    await Promise.resolve();
    assert.deepEqual(data(), ['25', '75']);
    assert.equal(lo.getAttribute('aria-valuenow'), '25');
    assert.equal(events.length, emitted);
    await update({ disabled: true });
    assert.deepEqual(data(), []);
  } finally {
    form.remove();
  }
}
