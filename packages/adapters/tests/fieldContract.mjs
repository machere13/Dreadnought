import assert from 'node:assert/strict';

export async function verifyFieldActions(root, flush) {
  const number = root.querySelector('input[type="number"]');
  const increase = root.querySelector('[data-slot=step-increase]');
  const decrease = root.querySelector('[data-slot=step-decrease]');
  assert.equal(number.value, '2');
  increase.click();
  await flush();
  assert.equal(number.value, '4');
  increase.click();
  await flush();
  assert.equal(number.value, '4');
  decrease.click();
  await flush();
  assert.equal(number.value, '2');
  assert.equal(number.ownerDocument.activeElement, number);
  const password = root.querySelector('input[type="password"]');
  const toggle = root.querySelector('[data-slot=visibility-toggle]');
  toggle.click();
  await flush();
  assert.equal(password.type, 'text');
  assert.equal(password.value, 'example');
  assert.equal(password.ownerDocument.activeElement, password);
  toggle.click();
  await flush();
  assert.equal(password.type, 'password');
}
