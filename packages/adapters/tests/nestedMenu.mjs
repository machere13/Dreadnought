import assert from 'node:assert/strict';
export const nested = {
  label: 'Sections',
  items: [
    {
      value: 'files',
      label: 'Files',
      children: [
        { value: 'hidden', label: 'Disabled', disabled: true },
        { value: 'new', label: 'New', href: '#new' },
      ],
    },
    { value: 'other', label: 'Other' },
  ],
  value: 'new',
};
export async function checkNested(root, events, update, controlled) {
  const get = (k) => root.querySelector('[data-menu-key="' + k + '"]');
  function key(k, name) {
    get(k).dispatchEvent(
      new root.ownerDocument.defaultView.KeyboardEvent('keydown', {
        key: name,
        bubbles: true,
        cancelable: true,
      }),
    );
  }
  assert.equal(get('new'), null);
  key('files', 'ArrowRight');
  await update({});
  assert.deepEqual(events, [['files']]);
  if (controlled) {
    assert.equal(get('new'), null);
    await update({ openKeys: ['files'] });
  }
  assert.equal(get('files').getAttribute('aria-expanded'), 'true');
  assert.equal(get('new').getAttribute('href'), '#new');
  get('hidden').click();
  key('files', 'ArrowRight');
  assert.equal(root.ownerDocument.activeElement, get('new'));
  key('new', 'ArrowLeft');
  assert.equal(root.ownerDocument.activeElement, get('files'));
  get('new').addEventListener('click', (e) => e.preventDefault());
  get('new').click();
  await update({ mode: 'actions' });
  assert.equal(get('new').getAttribute('aria-checked'), 'true');
  await update({ mode: 'navigation' });
  assert.ok(root.querySelector('[role=navigation]'));
  assert.equal(get('new').getAttribute('aria-current'), 'page');
  key('files', 'ArrowLeft');
  await update({});
  assert.deepEqual(events, [['files'], 'new', []]);
  assert.equal(!!get('new'), controlled);
}
