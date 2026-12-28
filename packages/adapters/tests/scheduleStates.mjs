import assert from 'node:assert/strict';
export function scheduleSettings(time) {
  return {
    label: 'Период',
    allowClear: false,
    required: true,
    open: false,
    invalid: true,
    ...(time
      ? {
          defaultValue: '12:15:30',
          showSeconds: true,
          secondStep: 15,
          disabledTime: {
            minutes: (h) => (h === 12 ? [30] : []),
            seconds: (h, m) => (m === 15 ? [45] : []),
          },
        }
      : {
          mode: 'range',
          locale: 'en-US',
          weekStartsOn: 0,
          defaultValue: '2028-02-20/2028-02-22',
          placeholder: ['От', 'До'],
        }),
  };
}
export async function verifySchedule(root, update, time, opens, values) {
  const win = root.ownerDocument.defaultView;
  const one = (s) => root.querySelector(s);
  const field = one('input'),
    panel = one('[role=dialog]'),
    toggle = one('[aria-haspopup]'),
    clear = one('[aria-label=Очистить]');
  assert.equal(field.required, true);
  assert.equal(field.getAttribute('aria-invalid'), 'true');
  assert.equal(clear.style.display, 'none');
  assert.equal(field.value, time ? '12:15:30' : '2028-02-20');
  toggle.click();
  assert.deepEqual(opens, [true]);
  assert.equal(panel.hidden, true);
  await update({ open: true, invalid: false });
  assert.equal(panel.hidden, false);
  assert.equal(field.getAttribute('aria-invalid'), 'false');
  assert.deepEqual(opens, [true]);
  if (time) {
    const seconds = one('[aria-label=Секунды]');
    assert.equal(seconds.children.length, 4);
    assert.ok(seconds.querySelector('[aria-label="45"]').disabled);
    assert.ok(one('[aria-label=Минуты] [aria-label="30"]').disabled);
    seconds.querySelector('[aria-label="15"]').click();
    assert.deepEqual(values, []);
    assert.equal(field.value, '12:15:15');
    one('[aria-label="Подтвердить время"]').click();
    assert.deepEqual(values, ['12:15:15']);
  } else {
    assert.equal(field.placeholder, 'От');
    assert.equal(root.querySelectorAll('input')[1].placeholder, 'До');
    assert.equal(one('[role=columnheader]').textContent, 'Sun');
    one('[aria-label="2028-02-21"]').click();
    one('[aria-label="2028-02-23"]').click();
    assert.deepEqual(values, ['2028-02-21/2028-02-23']);
  }
  assert.deepEqual(opens, [true, false]);
  assert.equal(panel.hidden, false);
  await update({ open: false, allowClear: true });
  assert.ok(panel.hidden);
  assert.deepEqual(opens, [true, false]);
  if (time) {
    for (const s of ['12:15:12', '12:15:45', '12:30:00']) {
      field.value = s;
      field.dispatchEvent(new win.Event('change', { bubbles: true }));
      assert.equal(field.getAttribute('aria-invalid'), 'true');
    }
    assert.equal(values.length, 1);
  }
  clear.click();
  assert.equal(values.at(-1), '');
  await update({ readOnly: true, open: true });
  assert.ok(field.readOnly);
  assert.equal(panel.hidden, false);
  assert.equal(toggle.disabled, false);
  const option = time
    ? one('[aria-label=Секунды] [aria-label="15"]')
    : one('[data-slot=day]');
  assert.ok(option.disabled);
  const previous = values.slice();
  option.click();
  assert.deepEqual(values, previous);
}
