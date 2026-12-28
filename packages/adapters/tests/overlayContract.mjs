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
  assert.equal(trigger.textContent.trim(), 'Open actions');
  assert.equal(trigger.getAttribute('aria-label'), 'Open actions');
  assert.equal(root.querySelector('[role=menu]').getAttribute('aria-label'), 'Choices');
  assert.ok(root.querySelector('[data-ui=popover-arrow]'));
  assert.equal(trigger.nextElementSibling.style.overflow, 'visible');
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
  const panel = root.querySelector('[data-ui=popconfirm]').closest('[role=dialog]');
  assert.equal(panel.querySelector('[role=alert]'), null);
  assert.equal(
    doc.getElementById(panel.getAttribute('aria-labelledby')).textContent.trim(),
    'Remove?',
  );
  const [cancel, confirm] = panel.querySelectorAll('button');
  panel.previousElementSibling.click();
  confirm.click();
  confirm.click();
  await Promise.resolve();
  await flush();
  assert.ok(!panel.hidden);
  assert.equal(
    doc.getElementById(panel.getAttribute('aria-describedby')).textContent.trim(),
    'Check selection',
  );
  assert.equal(panel.querySelector('[role=alert]').textContent.trim(), 'Retry now');
  assert.equal(cancel.disabled, false);
  confirm.click();
  await Promise.resolve();
  await flush();
  assert.ok(panel.hidden);
}

export async function verifyMenuAction(root, dropdown, flush, events) {
  const trigger = dropdown ? root.querySelector('button') : null;
  if (trigger) {
    trigger.click();
    await flush();
  }
  const menu = root.querySelector('[role=menu]');
  const [first, blocked, selected] = menu.querySelectorAll('[role=menuitem]');
  assert.equal(selected.getAttribute('aria-current'), 'page');
  assert.equal(selected.tabIndex, 0);
  assert.equal(first.tabIndex, -1);
  blocked.click();
  await flush();
  assert.deepEqual(events, []);
  first.click();
  await flush();
  assert.deepEqual(events, ['edit']);
  assert.equal(selected.getAttribute('aria-current'), 'page');
  if (trigger) assert.equal(trigger.getAttribute('aria-expanded'), 'false');
}

export async function verifyControlledPopup(root, update, events) {
  const button = root.querySelector('button'),
    panel = button.nextElementSibling;
  assert.equal(panel.hidden, false);
  button.click();
  await update({});
  assert.equal(panel.hidden, false);
  assert.deepEqual(events.splice(0), [false]);
  await update({ open: false });
  assert.equal(panel.hidden, true);
  button.click();
  await update({});
  assert.equal(panel.hidden, true);
  assert.deepEqual(events.splice(0), [true]);
  await update({ open: true, disabled: true });
  assert.equal(panel.hidden, true);
  await update({ disabled: false });
  assert.equal(panel.hidden, false);
  assert.deepEqual(events, []);
}
export async function verifyTooltip(root, update, events) {
  const button = root.querySelector('button'),
    panel = button.nextElementSibling;
  assert.equal(panel.hidden, false);
  assert.equal(button.getAttribute('aria-describedby'), panel.id);
  await update({ describedBy: 'hint' });
  assert.equal(button.getAttribute('aria-describedby'), 'hint ' + panel.id);
  await update({ open: false });
  assert.equal(button.getAttribute('aria-describedby'), 'hint');
  await update({ describedBy: undefined });
  await update({ open: false });
  assert.equal(button.hasAttribute('aria-describedby'), false);
  button.focus();
  await update({});
  assert.deepEqual(events, [true]);
  assert.equal(panel.hidden, true);
  button.blur();
  await update({ open: undefined, delay: 60000, openDelay: 0, closeDelay: 0 });
  const win = root.ownerDocument.defaultView;
  button.dispatchEvent(new win.Event('pointerenter'));
  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(panel.hidden, false);
  button.dispatchEvent(new win.Event('pointerleave'));
  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(panel.hidden, true);
  assert.deepEqual(events, [true, true, false]);
}

export async function verifyPending(mount) {
  let release,
    calls = 0;
  const props = {
    label: 'Remove',
    title: 'Remove?',
    pendingLabel: 'Saving',
    confirmAction: () => {
      calls++;
      return new Promise((r) => {
        release = r;
      });
    },
  };
  const [root, flush] = await mount(props);
  const button = root.querySelector('button'),
    panel = button.nextElementSibling;
  const [cancel, confirm] = panel.querySelectorAll('button');
  button.click();
  await flush();
  confirm.click();
  await flush();
  confirm.click();
  assert.equal(confirm.textContent.trim(), 'Saving');
  assert.equal(cancel.disabled, true);
  assert.equal(confirm.disabled, true);
  assert.equal(calls, 1);
  release();
  await Promise.resolve();
  await flush();
  assert.equal(panel.hidden, true);
  assert.equal(root.ownerDocument.activeElement, button);
}

export const nestedActions = [
  ...menuOptions,
  { value: 'more', label: 'More', children: [{ value: 'export', label: 'Export' }] },
];
export async function verifyNestedActions(root, flush, events) {
  const doc = root.ownerDocument,
    trigger = root.querySelector('button');
  const press = async (key) => {
    doc.activeElement.dispatchEvent(
      new doc.defaultView.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
    );
    await flush();
  };
  assert.equal(trigger.getAttribute('aria-haspopup'), 'menu');
  trigger.focus();
  await press('ArrowUp');
  assert.equal(doc.activeElement.dataset.menuKey, 'more');
  await press('ArrowRight');
  assert.equal(doc.activeElement.getAttribute('aria-expanded'), 'true');
  await press('ArrowRight');
  assert.equal(doc.activeElement.dataset.menuKey, 'export');
  doc.activeElement.click();
  await flush();
  assert.deepEqual(events, ['export']);
  assert.equal(doc.activeElement, trigger);
  assert.equal(trigger.getAttribute('aria-expanded'), 'false');
  await press('ArrowDown');
  assert.equal(doc.activeElement.dataset.menuKey, 'edit');
  assert.equal(root.querySelector('[data-menu-key="export"]'), null);
  await press('Escape');
  assert.equal(doc.activeElement, trigger);
}
