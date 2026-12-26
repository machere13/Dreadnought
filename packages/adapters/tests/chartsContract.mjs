import assert from 'node:assert/strict';
export const fixtures = [
  {
    label: 'Баланс',
    categories: [
      { id: 'a', label: 'Май' },
      { id: 'b', label: 'Июнь' },
    ],
    series: [{ id: 'net', label: 'Итого', values: { a: 20, b: -10 } }],
    domain: [-20, 40],
    pageSize: 1,
  },
  { label: 'Время', data: [5, 5, 5], bins: 1 },
  {
    label: 'Линия',
    series: [
      {
        id: 'l',
        label: 'L',
        data: [
          { x: 0, y: 1 },
          { x: 1, y: null },
          { x: 2, y: 2 },
        ],
      },
    ],
    xDomain: [0, 2],
    yDomain: [0, 3],
    rangeControls: true,
  },
  {
    label: 'Точки',
    series: [
      {
        id: 's',
        label: 'S',
        data: [
          { id: 'a', label: 'Alpha', x: 1, y: 2 },
          { id: 'b', label: 'Beta', x: 1, y: 2 },
        ],
      },
    ],
    xDomain: [0, 2],
    yDomain: [0, 3],
  },
  {
    label: 'Доли',
    data: [
      { id: 'x', label: 'X', value: 0 },
      { id: 'y', label: 'Y', value: 1 },
    ],
    innerRadius: 0.6,
  },
];
export function checkCharts(root, changes) {
  const [bar, hist, line, scatter, pie] = root.querySelectorAll('figure');
  assert.equal(root.querySelectorAll('svg').length, 5);
  assert.doesNotMatch(root.innerHTML, /NaN|Infinity|undefined/);
  const [positive, negative] = bar.querySelectorAll('rect');
  assert.ok(+positive.getAttribute('y') < +negative.getAttribute('y'));
  bar.querySelector('summary').click();
  bar.querySelector('details button:last-child').click();
  assert.match(bar.querySelector('tbody').textContent, /Июнь-10/);
  bar.querySelector('button').click();
  assert.equal(bar.querySelector('svg'), null);
  bar.querySelector('button').click();
  assert.deepEqual(changes, [[], ['net']]);
  assert.match(hist.querySelector('tbody').textContent, /3$/);
  for (const tick of hist.querySelectorAll('svg text[text-anchor="end"]')) {
    assert.match(tick.textContent, /^\d+$/);
  }
  assert.equal(line.querySelectorAll('polyline').length, 2);
  const select = line.querySelector('select');
  select.value = '1';
  select.dispatchEvent(new select.ownerDocument.defaultView.Event('change'));
  assert.equal(line.querySelectorAll('circle').length, 1);
  assert.equal(line.querySelectorAll('tbody tr').length, 2);
  assert.deepEqual(changes.at(-1), [1, 2]);
  assert.match(scatter.querySelector('title').textContent, /Alpha.*\n.*Beta/);
  assert.equal(scatter.querySelectorAll('tbody tr').length, 2);
  pie.querySelectorAll('button')[1].click();
  assert.match(pie.textContent, /Нет данных/);
  assert.equal(pie.querySelector('svg'), null);
}
