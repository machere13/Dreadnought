import assert from 'node:assert/strict';
export const datasets = [
  {
    label: 'Радар',
    metrics: ['A', 'B', 'C'].map((id) => ({ id, label: id, domain: [0, 100] })),
    series: [
      { id: 'one', label: 'One', values: { A: 25, B: 50, C: 75 } },
      { id: 'two', label: 'Two', values: { A: 25, B: 40, C: 80 } },
    ],
  },
  {
    label: 'Ошибки',
    colorScale: 'diverging',
    columns: ['A', 'B', 'C'].map((id) => ({ id, label: id })),
    rows: [{ id: 'x', label: 'X' }],
    data: [
      { column: 'A', row: 'x', value: 0 },
      { column: 'B', row: 'x', value: 10 },
    ],
  },
  {
    label: 'Время',
    valueLabel: 'Секунды',
    data: [
      { id: 'a', label: 'A', values: [1, 2, 3, 4, 5, 6, 7, 100, 100] },
      { id: 'b', label: 'B', values: [] },
    ],
  },
  {
    label: 'Цена',
    data: [
      { id: 'z', label: 'Z', open: 8, close: 8, high: 10, low: 3 },
      { id: 'a', label: 'A', open: 9, close: 6, high: 11, low: 4 },
    ],
  },
  {
    label: 'Сумма',
    data: [
      { id: 'a', label: 'A', kind: 'start', value: 10 },
      { id: 'b', label: 'B', kind: 'change', value: 5 },
      { id: 'c', label: 'C', kind: 'total' },
      { id: 'd', label: 'D', kind: 'change', value: -7 },
      { id: 'e', label: 'E', kind: 'total' },
    ],
  },
];
export function verifyAnalysis(root, changes) {
  const [radar, heat, box, candles, water] = root.querySelectorAll('figure');
  const [cold, hot] = heat.querySelectorAll('g rect');
  assert.notEqual(cold.getAttribute('fill'), hot.getAttribute('fill'));
  assert.equal(cold.getAttribute('fill-opacity'), hot.getAttribute('fill-opacity'));
  assert.match(box.textContent, /Секунды/);
  const column = (fig, index) =>
    Array.from(fig.querySelectorAll('tbody tr'), (tr) => tr.cells[index].textContent);
  assert.equal(root.querySelectorAll('svg').length, 5);
  assert.doesNotMatch(root.innerHTML, /NaN|undefined|Infinity/);
  assert.match(radar.querySelector('circle title').textContent, /One, Two/);
  radar.querySelector('button').click();
  assert.deepEqual(changes, [['two']]);
  assert.deepEqual(column(radar, 1), ['25', '40', '80']);
  radar.querySelectorAll('button')[1].click();
  assert.equal(radar.querySelector('svg'), null);
  assert.deepEqual(column(heat, 2), ['0', '10', '—']);
  assert.deepEqual(column(box, 4), ['3', '—']);
  assert.deepEqual(column(box, 5), ['5', '—']);
  assert.deepEqual(column(box, 6), ['7', '—']);
  assert.deepEqual(column(box, 9), ['100 × 2', '—']);
  assert.equal(box.querySelectorAll('circle').length, 1);
  assert.deepEqual(column(candles, 0), ['Z', 'A']);
  assert.equal(candles.querySelectorAll('g > g:first-of-type line').length, 2);
  assert.deepEqual(column(water, 3), ['10', '15', '15', '8', '8']);
  assert.equal(water.querySelectorAll('rect').length, 5);
}
