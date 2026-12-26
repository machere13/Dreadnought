import assert from 'node:assert/strict';
export const sections = [
  { value: 'a', label: 'Overview', description: 'Status' },
  { value: 'b', label: 'Archive', disabled: true },
  { value: 'c', label: 'Notes', description: 'Meeting' },
];
export const branches = [{ value: 'docs', label: 'Documents', children: sections }];
export async function verifyNavigation(root, flush, remove) {
  const doc = root.ownerDocument;
  const find = (s) => root.querySelector(s);
  const key = async (k) => {
    doc.activeElement.dispatchEvent(
      new doc.defaultView.KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }),
    );
    await flush();
  };
  const tab = find('[role=tab]');
  tab.focus();
  await key('ArrowRight');
  assert.equal(doc.activeElement.textContent.trim(), 'Notes');
  assert.equal(find('[role=tabpanel]').textContent.trim(), 'Meeting');
  remove();
  await flush();
  await Promise.resolve();
  assert.equal(doc.activeElement, tab);
  assert.equal(tab.getAttribute('aria-selected'), 'true');
  const triggers = [...root.querySelectorAll('h3 button')];
  assert.equal(new Set(triggers.map((t) => t.id)).size, 6);
  triggers[0].click();
  await flush();
  assert.equal(doc.getElementById(triggers[0].getAttribute('aria-controls')).hidden, false);
  assert.equal(triggers[3].getAttribute('aria-expanded'), 'false');
  const tree = find('[role=tree]');
  tree.focus();
  await key('ArrowRight');
  await key('ArrowDown');
  await key(' ');
  assert.equal(find('[role=treeitem]').getAttribute('aria-checked'), 'mixed');
  await key('Home');
  await key(' ');
  assert.equal(root.querySelectorAll('[aria-checked=true]').length, 3);
  await key('End');
  await key('Enter');
  assert.equal(find('[role=treeitem][aria-selected=true]').textContent.trim(), 'Notes');
}

export async function verifySplit(root, flush) {
  const separator = root.querySelector('[role=separator]');
  const container = separator.parentElement;
  const win = root.ownerDocument.defaultView;
  let width = 510;
  Object.defineProperty(container, 'clientWidth', { get: () => width });
  async function resize(next) {
    width = next;
    win.dispatchEvent(new win.Event('resize'));
    await flush();
  }
  await resize(510);
  assert.equal(separator.previousElementSibling.textContent.trim(), 'Files');
  assert.equal(separator.nextElementSibling.textContent.trim(), 'Preview');
  assert.equal(separator.getAttribute('aria-valuenow'), '240');
  separator.dispatchEvent(new win.KeyboardEvent('keydown', { key: 'End', bubbles: true }));
  await flush();
  assert.equal(separator.getAttribute('aria-valuenow'), '420');
  await resize(169);
  assert.equal(separator.hidden, true);
  await resize(510);
  assert.equal(separator.hidden, false);
  assert.equal(separator.getAttribute('aria-valuenow'), '420');
}
