import assert from 'node:assert/strict';
export const rows = [
  { id: 'a', label: 'Alpha' },
  { id: 'b', label: 'Beta' },
];
export const keyFor = (item) => item.label;
export const groupFor = () => 'Team';
export async function verifyList(root, render) {
  const list = () => root.querySelector('[data-ui=list]');
  const labels = () =>
    Array.from(list().querySelectorAll('[data-slot=label]'), (n) => n.textContent.trim());
  const status = () => list().querySelector('[role=status]')?.textContent.trim();
  await render(rows, false);
  assert.equal(list().querySelector('[data-slot=group-label]').textContent.trim(), 'Team');
  assert.deepEqual(labels(), ['Alpha', 'Beta']);
  const first = list().querySelector('li');
  assert.equal(first.querySelector('[data-slot=description]').textContent.trim(), '0');
  await render(
    [
      { id: 'c', label: 'Beta' },
      { id: 'd', label: 'Alpha' },
    ],
    true,
  );
  assert.equal(status(), 'Busy');
  assert.deepEqual(labels(), ['Beta', 'Alpha']);
  assert.equal(list().querySelector('li:last-child') === first, true);
  await render([], true);
  assert.equal(status(), 'Busy');
  assert.deepEqual(labels(), []);
  await render([], false);
  assert.equal(status(), 'Empty');
  await render(rows, false);
  assert.equal(status(), undefined);
  assert.deepEqual(labels(), ['Alpha', 'Beta']);
}
