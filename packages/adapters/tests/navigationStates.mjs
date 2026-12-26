import assert from 'node:assert/strict';
const items = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta', disabled: true },
  { value: 'c', label: 'Charlie' },
];
export const scenarios = {
  Tabs: { label: 'Tabs', items, orientation: 'vertical', defaultValue: 'c' },
  Accordion: { items, defaultExpanded: ['c'] },
  Toolbar: { label: 'Toolbar', items, orientation: 'vertical', loop: false },
  Tree: {
    label: 'Tree',
    items: [{ value: 'root', label: 'Root', children: items }],
    checkable: true,
    multiple: true,
    checkStrictly: true,
    defaultExpandedKeys: ['root'],
    defaultSelectedKeys: ['a'],
    defaultCheckedKeys: ['root'],
  },
};
export async function verifyNavigationStates(name, root, update, events) {
  const all = (q) => [...root.querySelectorAll(q)];
  const key = (el, key) =>
    el.dispatchEvent(
      new root.ownerDocument.defaultView.KeyboardEvent('keydown', {
        key,
        bubbles: true,
        cancelable: true,
      }),
    );
  const buttons = all('button');
  switch (name) {
    case 'Accordion':
      assert.equal(buttons[2].getAttribute('aria-expanded'), 'true');
      buttons[0].click();
      await update({});
      assert.equal(buttons[2].getAttribute('aria-expanded'), 'false');
      break;
    case 'Tabs':
      assert.equal(
        root.querySelector('[role=tablist]').getAttribute('aria-orientation'),
        'vertical',
      );
      assert.equal(buttons[2].tabIndex, 0);
      key(buttons[2], 'ArrowLeft');
      await update({});
      assert.equal(buttons[2].tabIndex, 0);
      key(buttons[2], 'ArrowUp');
      await update({});
      assert.equal(buttons[0].tabIndex, 0);
      break;
    case 'Toolbar':
      buttons[0].focus();
      key(buttons[0], 'ArrowUp');
      assert.equal(root.ownerDocument.activeElement, buttons[0]);
      key(buttons[0], 'ArrowDown');
      await update({});
      assert.equal(root.ownerDocument.activeElement, buttons[2]);
      await update({ navigation: 'native' });
      assert.ok(root.querySelector('[role=group]'));
      assert.equal(buttons[0].tabIndex, 0);
      assert.equal(buttons[2].tabIndex, 0);
      break;

    case 'Tree': {
      const rows = all('[role=treeitem]');
      assert.equal(rows.length, 4);
      assert.equal(rows[0].getAttribute('aria-checked'), 'true');
      assert.equal(rows[1].getAttribute('aria-checked'), 'false');
      assert.equal(rows[1].getAttribute('aria-selected'), 'true');
      const click = () => rows[3].querySelector('[data-slot=content]').click();
      click();
      await update({});
      assert.deepEqual(events, [['a', 'c']]);
      assert.equal(rows[3].getAttribute('aria-selected'), 'true');
      await update({ selectedKeys: ['a'] });
      click();
      await update({});
      assert.equal(rows[3].getAttribute('aria-selected'), 'false');
      await update({ disabled: true });
      click();
      assert.equal(events.length, 2);
      assert.equal(root.querySelector('[role=tree]').tabIndex, -1);
      break;
    }
  }
}
