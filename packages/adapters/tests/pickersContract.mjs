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
  assert.equal(filter.type, 'search');
  await fill(filter, 'ada');
  await click(source.querySelector('button'));
  assert.deepEqual(changes, [['a']]);
  await fill(filter, '');
  assert.equal(source.querySelectorAll('li').length, 3);
  assert.equal(source.querySelectorAll('input[type=checkbox]')[1].checked, true);
}

export async function verifyPickerOpen(root, tree, update, events) {
  const hidden = () => [...root.querySelectorAll('input[type=hidden][name=department]')];
  const button = root.querySelector('[data-slot=trigger]'),
    panel = root.querySelector('[role=dialog]'),
    win = root.ownerDocument.defaultView;
  assert.equal(panel.hidden, false);
  assert.equal(button.getAttribute('aria-invalid'), 'true');
  assert.equal(button.id, 'department-field');
  assert.equal(button.getAttribute('aria-controls'), panel.id);
  assert.ok(panel.classList.contains('options'));
  assert.deepEqual(
    hidden().map((input) => input.value),
    tree ? ['a'] : ['a', 'b'],
  );
  assert.ok(hidden().every((input) => input.getAttribute('form') === 'team'));
  assert.equal(panel.dataset.placement, 'bottom');
  await update({ placement: 'top' });
  assert.equal(panel.dataset.placement, 'top');
  assert.equal(panel.hidden, false);

  assert.equal(root.querySelector('[data-slot=clear]'), null);
  if (tree) {
    assert.equal(panel.querySelector('input'), null);
    assert.equal(panel.querySelectorAll('[role=treeitem]').length, 4);
    const first = panel.querySelector('[role=treeitem]');
    first.dispatchEvent(
      new win.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }),
    );
    await update({});
    assert.deepEqual(events.splice(0), [[]]);
    assert.equal(panel.querySelectorAll('[role=treeitem]').length, 4);
    await update({ expandedKeys: [] });
    assert.equal(panel.querySelectorAll('[role=treeitem]').length, 2);
  }
  button.click();
  await update({});
  assert.equal(panel.hidden, false);
  assert.deepEqual(events.splice(0), [false]);
  await update({ open: false, allowClear: true, clearLabel: 'Reset' });
  assert.equal(panel.hidden, true);
  assert.equal(root.querySelector('[data-slot=clear]').getAttribute('aria-label'), 'Reset');
  assert.equal(root.querySelector('[data-slot=clear]').textContent.trim(), 'Reset value');
  button.click();
  await update({});
  assert.equal(panel.hidden, true);
  assert.deepEqual(events.splice(0), [true]);
  await update({ open: true, disabled: true });
  assert.ok(hidden().every((input) => input.disabled));
  assert.equal(panel.hidden, true);
  await update({ disabled: false });
  assert.equal(panel.hidden, false);
  assert.deepEqual(events, []);
  if (tree) {
    await update({ multiple: true, checkStrictly: true, expandedKeys: ['a'] });
    const rows = () =>
      Array.from(panel.querySelectorAll('[role=treeitem]'), (e) => e.getAttribute('aria-checked'));
    assert.deepEqual(rows().slice(0, 3), ['true', 'false', 'false']);
    await update({ checkStrictly: false });
    assert.deepEqual(rows().slice(0, 3), ['true', 'true', 'true']);
    await update({
      items: undefined,
      records: [
        {
          id: 'a',
          name: 'Group',
          nodes: [
            { id: 'b', name: 'Read only' },
            { id: 'c', name: 'Other' },
          ],
        },
      ],
      getKey: (r) => r.id,
      getLabel: (r) => r.name,
      getChildren: (r) => r.nodes,
      getCheckDisabled: (r) => r.id === 'b',
    });
    assert.match(button.textContent, /Group/);
    assert.deepEqual(rows(), ['true', 'false', 'true']);
    assert.equal(panel.querySelectorAll('input[type=checkbox]')[1].disabled, true);
    await update({
      renderLabel: (item) => 'Node ' + item.label,
      tagRender: (item) => 'Tag ' + item.label,
    });
    assert.match(button.textContent, /Tag Group/);
    assert.match(panel.textContent, /Node Read only/);
    assert.deepEqual(rows(), ['true', 'false', 'true']);
  } else {
    await update({
      displayRender: (path) => path.map((item) => item.label).join(' → '),
      optionRender: (item, level) => level + '-' + item.label,
      renderSelectionMark: () => '*',
      labelledBy: 'external-label',
      indicator: 'Expand',
    });
    assert.match(button.textContent, /Team → Ada/);
    assert.equal(button.getAttribute('aria-labelledby'), 'external-label');
    assert.match(button.textContent, /Expand/);
    assert.match(panel.textContent, /1-Ada/);
    assert.equal(panel.querySelectorAll('[data-slot=mark]').length, 2);
    assert.deepEqual(
      hidden().map((input) => input.value),
      ['a', 'b'],
    );
    await update({ options: [], emptyContent: 'Nothing here' });
    assert.equal(panel.querySelector('[role=status]').textContent.trim(), 'Nothing here');
  }
}
export function popupOptions(tree) {
  return {
    name: 'department',
    form: 'team',
    triggerId: 'department-field',
    placement: 'bottom',
    autoAdjustOverflow: false,
    popupClassName: 'options',
    clearContent: 'Reset value',
    label: 'Pick',
    open: true,
    invalid: true,
    allowClear: false,
    ...(tree
      ? { items: choices, showSearch: false, expandedKeys: ['a'], defaultValue: ['a'] }
      : { options: choices, defaultValue: ['a', 'b'] }),
  };
}
