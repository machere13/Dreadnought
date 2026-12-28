import assert from 'node:assert/strict';
export function mockDialog(doc) {
  const proto = doc.defaultView.HTMLDialogElement.prototype;
  const { showModal, close } = proto;
  proto.showModal = function () {
    this.open = true;
    this.focus();
  };
  proto.close = function () {
    this.open = false;
  };
  return () => Object.assign(proto, { showModal, close });
}
export async function verifyDialog(root, events, update) {
  const doc = root.ownerDocument,
    win = doc.defaultView;
  const node = root.querySelector('dialog');
  assert.ok(node.open);
  assert.equal(node.querySelector('button'), null);
  const esc = () =>
    doc.dispatchEvent(new win.KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
  const pointer = (target, type, x) =>
    target.dispatchEvent(
      Object.assign(new win.MouseEvent(type, { bubbles: true, clientX: x, clientY: 20 }), {
        pointerId: 1,
      }),
    );
  node.getBoundingClientRect = () => ({ top: 10, left: 10, right: 100, bottom: 100 });
  const gesture = (from, to) => {
    pointer(node, 'pointerdown', from);
    pointer(node, 'pointerup', to);
  };
  esc();
  node.dispatchEvent(new win.Event('cancel', { cancelable: true }));
  gesture(2, 2);
  assert.deepEqual(events, []);
  await update({
    closable: true,
    closeLabel: 'Скрыть',
    closeOnEscape: true,
    closeOnBackdrop: true,
  });
  assert.equal(root.querySelector('dialog'), node);
  const targets = doc.createElement('div');
  targets.innerHTML =
    '<button tabindex="1">Start</button><button disabled>Disabled</button><input type="radio" name="choice" checked/><input type="radio" name="choice"/><span hidden><button>Hidden</button></span>';
  node.append(targets);
  const first = targets.querySelector('button'),
    last = targets.querySelector(':checked');
  const tab = (props) =>
    doc.activeElement.dispatchEvent(
      new win.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true, ...props }),
    );
  last.focus();
  assert.equal(tab({ ctrlKey: true }), true);
  assert.equal(tab({ isComposing: true }), true);
  assert.equal(tab({}), false);
  assert.equal(doc.activeElement, first);
  assert.equal(tab({ shiftKey: true }), false);
  assert.equal(doc.activeElement, last);
  targets.remove();
  gesture(20, 2);
  gesture(2, 20);
  assert.deepEqual(events, []);
  gesture(2, 2);
  esc();
  assert.equal(node.querySelector('button').getAttribute('aria-label'), 'Скрыть');
  node.querySelector('button').click();
  assert.deepEqual(events, [false, false, false]);
  await update({ disabled: true });
  assert.equal(root.querySelector('dialog'), null);
  esc();
  assert.equal(events.length, 3);
  assert.notEqual(doc.documentElement.style.overflow, 'hidden');
}

export const paletteSettings = {
  title: 'Поиск',
  open: true,
  loading: true,
  loadingContent: 'Подождите',
  emptyContent: 'Пусто',
  query: '',
  inputLabel: 'Введите запрос',
  resultsLabel: 'Результаты',
  items: [
    { value: 'a', label: 'Alpha', disabled: true },
    { value: 'b', label: 'Beta', keywords: ['second'] },
  ],
};
export async function verifyPalette(root, events, update) {
  const win = root.ownerDocument.defaultView;
  const input = root.querySelector('input');
  const enter = () =>
    input.dispatchEvent(new win.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  assert.equal(input.getAttribute('aria-label'), 'Введите запрос');
  assert.equal(root.querySelector('[role=status]').textContent.trim(), 'Подождите');
  enter();
  assert.deepEqual(events, []);
  await update({ loading: false });
  assert.equal(root.querySelector('[role=listbox]').getAttribute('aria-label'), 'Результаты');
  assert.equal(input.getAttribute('role'), 'combobox');
  assert.equal(input.getAttribute('aria-controls'), root.querySelector('[role=listbox]').id);
  assert.equal(
    input.getAttribute('aria-activedescendant'),
    root.querySelector('[aria-selected=true]').id,
  );
  assert.equal(root.querySelector('[role=option]').getAttribute('aria-disabled'), 'true');
  input.value = 'second';
  input.dispatchEvent(new win.Event('input', { bubbles: true }));
  assert.equal(input.value, '');
  assert.deepEqual(events, ['second']);
  await update({ query: 'absent' });
  assert.equal(root.querySelector('[role=status]').textContent.trim(), 'Пусто');
  await update({ query: 'second' });
  assert.equal(root.querySelectorAll('[role=listbox] [role=option]').length, 1);
  enter();
  assert.deepEqual(events, ['second', false, 'b', paletteSettings.items[1]]);
}

export async function verifyWindowState(root, events, update, palette) {
  const doc = root.ownerDocument;
  const panel = () => root.querySelector('dialog');
  const press = (options) =>
    doc.dispatchEvent(
      new doc.defaultView.KeyboardEvent('keydown', {
        key: 'k',
        ctrlKey: true,
        cancelable: true,
        ...options,
      }),
    );
  const initial = panel();
  assert.ok(initial.open);
  await update({ closeIcon: 'Close' });
  assert.equal(initial.querySelector('button').textContent.trim(), 'Close');
  initial.querySelector('button').click();
  await update({});
  assert.deepEqual(events, [false]);
  if (palette) {
    assert.equal(panel(), null);
    for (const options of [
      { repeat: true },
      { isComposing: true },
      { shiftKey: true },
      { altKey: true },
    ])
      assert.equal(press(options), true);
    assert.equal(press({ ctrlKey: false, metaKey: true }), false);
    await update({});
    assert.ok(panel().open);
    assert.deepEqual(events, [false, true]);
    await update({ open: false });
    assert.equal(press({}), false);
    await update({});
    assert.equal(panel(), null);
    assert.deepEqual(events, [false, true, true]);
    await update({ disabled: true });
    assert.equal(press({}), true);
  } else {
    assert.equal(panel(), initial);
    assert.equal(initial.open, false);
    assert.notEqual(doc.documentElement.style.overflow, 'hidden');
    await update({ open: true });
    assert.equal(panel(), initial);
    assert.ok(initial.open);
    await update({ open: false, mountPolicy: 'unmount' });
    assert.equal(panel(), null);
    await update({ mountPolicy: 'eager' });
    assert.equal(panel().open, false);
  }
}
