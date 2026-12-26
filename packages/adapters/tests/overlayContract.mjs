import assert from 'node:assert/strict';
export const menuOptions = [
  { label: 'Edit', value: 'edit' },
  { label: 'Delete', value: 'delete', disabled: true },
  { label: 'Copy', value: 'copy' },
];
export async function verifyOverlays(root, flush) {
  const doc = root.ownerDocument;
  const trigger = root.querySelector('button');
  trigger.click();
  await flush();
  assert.equal(trigger.getAttribute('aria-expanded'), 'true');
  assert.equal(doc.activeElement.textContent.trim(), 'Edit');
  const press = (key) =>
    doc.activeElement.dispatchEvent(
      new doc.defaultView.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
    );
  press('ArrowDown');
  assert.equal(doc.activeElement.textContent.trim(), 'Copy');
  press('e');
  assert.equal(doc.activeElement.textContent.trim(), 'Edit');
  press('Escape');
  assert.equal(doc.activeElement, trigger);
  assert.equal(trigger.getAttribute('aria-expanded'), 'false');
  const panel = root.querySelector('[role=alert]').parentElement;
  const [cancel, confirm] = panel.querySelectorAll('button');
  panel.previousElementSibling.click();
  confirm.click();
  confirm.click();
  await Promise.resolve();
  await flush();
  assert.ok(!panel.hidden);
  assert.ok(panel.querySelector('[role=alert]').textContent.trim());
  assert.equal(cancel.disabled, false);
  confirm.click();
  await Promise.resolve();
  await flush();
  assert.ok(panel.hidden);
}
