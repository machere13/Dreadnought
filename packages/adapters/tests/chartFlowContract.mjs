import assert from 'node:assert/strict';
const thresholds = [
  { id: 'a', label: 'Норма', to: 50 },
  { id: 'b', label: 'Пик', to: 100 },
];
export const flows = [
  {
    label: 'Этапы',
    data: [
      { id: 'a', label: 'A', value: 8 },
      { id: 'b', label: 'B', value: 0 },
      { id: 'c', label: 'C', value: 0 },
    ],
  },
  { label: 'Шкала', value: 50, thresholds },
  {
    label: 'Связи',
    nodes: ['A', 'B', 'C'].map((id) => ({ id, label: id })),
    links: [
      { id: 'ab', source: 'A', target: 'B', value: 6 },
      { id: 'ac', source: 'A', target: 'C', value: 3 },
    ],
  },
  {
    label: 'Дерево',
    pageSize: 1,
    data: {
      id: 'root',
      label: 'Все',
      children: [
        { id: 'leaf', label: 'Файл', value: 5 },
        { id: 'folder', label: 'Папка', children: [{ id: 'video', label: 'Видео', value: 15 }] },
      ],
    },
  },
  { label: 'Минимум', value: 0, thresholds },
  { label: 'Максимум', value: 100, thresholds, variant: 'circle' },
  { label: 'Пусто', value: null },
];
export function verifyFlows(root, changes) {
  const [funnel, gauge, sankey, tree, min, max, empty] = root.querySelectorAll('figure');
  assert.doesNotMatch(root.innerHTML, /NaN|undefined|Infinity/);
  const rows = (fig) =>
    Array.from(fig.querySelectorAll('tbody tr'), (tr) =>
      Array.from(tr.cells, (c) => c.textContent),
    );
  assert.deepEqual(
    rows(funnel).map((r) => r[1]),
    ['8', '0', '0'],
  );
  assert.equal(rows(funnel)[2][3], '—');
  assert.match(gauge.querySelector('[aria-current=true]').textContent, /Пик/);
  assert.equal(gauge.querySelector('table'), null);
  assert.match(min.querySelector('[aria-current=true]').textContent, /Норма/);
  assert.ok(+min.querySelector('line').getAttribute('x2') < 0);
  assert.ok(+max.querySelector('line').getAttribute('x2') > 0);
  assert.match(max.querySelector('[aria-current=true]').textContent, /Пик/);
  assert.equal(empty.querySelector('line'), null);
  assert.match(empty.textContent, /Нет данных/);
  assert.deepEqual(rows(sankey), [
    ['A', 'B', '6'],
    ['A', 'C', '3'],
  ]);
  const paths = sankey.querySelectorAll('path');
  assert.equal(+paths[0].getAttribute('stroke-width'), 2 * paths[1].getAttribute('stroke-width'));
  assert.ok(tree.querySelector('details').open);
  tree.querySelector('details button:last-child').click();
  tree.querySelector('tbody button').click();
  assert.equal(tree.querySelector('[aria-current="location"]').textContent, 'Папка');
  assert.deepEqual(rows(tree), [['Видео', '15', '100%', '75%']]);
  tree.querySelector('nav button').click();
  assert.equal(rows(tree)[0][0], 'Файл');
  assert.deepEqual(changes, ['folder', 'root']);
}
