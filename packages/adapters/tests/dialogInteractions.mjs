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
  assert.equal(root.querySelector('[role=group]').getAttribute('aria-label'), 'Результаты');
  input.value = 'second';
  input.dispatchEvent(new win.Event('input', { bubbles: true }));
  assert.equal(input.value, '');
  assert.deepEqual(events, ['second']);
  await update({ query: 'absent' });
  assert.equal(root.querySelector('[role=status]').textContent.trim(), 'Пусто');
  await update({ query: 'second' });
  assert.equal(root.querySelectorAll('[role=group] button').length, 1);
  enter();
  assert.deepEqual(events, ['second', false, 'b', paletteSettings.items[1]]);
}
