import assert from 'node:assert/strict';
export const choices = [
  {
    value: 'a',
    label: 'Team',
    children: [
      { value: 'b', label: 'Ada' },
      { value: 'c', label: 'Ben' },
    ],
  },
  { value: 'x', label: 'Locked', disabled: true },
];
export const people = [
  { id: 'a', label: 'Ada' },
  { id: 'b', label: 'Ben' },
  { id: 'c', label: 'Cal', disabled: true },
];
export async function verifyPickers(root, flush, changes) {
  const win = root.ownerDocument.defaultView;
  const click = async (node) => {
    node.click();
    await flush();
  };
  const fill = async (node, text) => {
    node.value = text;
    node.dispatchEvent(new win.Event('input', { bubbles: true }));
    await flush();
  };
  const tree = root.querySelector('[data-ui=tree-select] button');
  await click(tree);
  const search = root.querySelector('[role=dialog] input');
  await fill(search, 'ben');
  assert.equal(root.querySelectorAll('[role=treeitem]').length, 1);
  await click(root.querySelector('[role=treeitem] [data-slot=content]'));
  assert.deepEqual(changes.pop(), ['c']);
  assert.ok(!tree.textContent.includes('Ben'));
  await click(tree);
  const trigger = root.querySelector('[data-ui=cascader] button');
  await click(trigger);
  await click(root.querySelector('[role=option]'));
  assert.equal(changes.length, 0);
  assert.equal(root.querySelectorAll('[role=listbox]').length, 2);
  await click(root.querySelectorAll('[role=listbox]')[1].querySelector('button'));
  assert.deepEqual(changes.pop(), ['a', 'b']);
  assert.ok(!trigger.textContent.includes('Ada'));
  const source = root.querySelector('[data-slot=panel]');
  const boxes = source.querySelectorAll('input[type=checkbox]');
  assert.ok(boxes[2].disabled);
  await click(boxes[0]);
  await click(boxes[1]);
  const filter = source.querySelector('input');
  await fill(filter, 'ada');
  await click(source.querySelector('button'));
  assert.deepEqual(changes, [['a']]);
  await fill(filter, '');
  assert.equal(source.querySelectorAll('li').length, 3);
  assert.equal(source.querySelectorAll('input[type=checkbox]')[1].checked, true);
}
