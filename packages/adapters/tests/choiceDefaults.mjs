import assert from 'node:assert/strict';
export async function checkChoiceDefaults(root, tick, events) {
  const [box, first, second, other] = root.querySelectorAll('input');
  assert.equal(box.checked, true);
  box.click();
  await tick();
  assert.equal(box.checked, false);
  box.form.reset();
  assert.equal(box.checked, true);
  assert.ok(first.checked && other.checked);
  second.click();
  await tick();
  assert.deepEqual(events, [false, 'b']);
  assert.ok(first.checked && other.checked && !second.checked);
}
