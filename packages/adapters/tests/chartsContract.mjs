import assert from 'node:assert/strict';
export const fixtures = [
  {
    label: 'Баланс',
    parts: ['table', 'plot', 'legend'],
    renderParts: ({ table, plot, legend }) => {
      const group = plot.ownerDocument.createElement('section');
      group.append(table, plot, legend);
      return [group];
    },
    slotProps: {
      legendButton: { className: 'custom', title: 'Toggle' },
      plot: { 'data-test': 'plot' },
    },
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
    sizeLabel: 'Вес',
    formatSize: (n) => n + ' кг',
    series: [
      {
        id: 's',
        label: 'S',
        data: [
          { id: 'a', label: 'Alpha', size: 3, x: 1, y: 2 },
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
  assert.equal(bar.querySelector('details').nextElementSibling.dataset.test, 'plot');
  assert.equal(bar.querySelector('details').parentElement.localName, 'section');
  assert.equal(bar.querySelector('[role=group] button.custom').title, 'Toggle');
  assert.equal(root.querySelectorAll('svg').length, 5);
  assert.doesNotMatch(root.innerHTML, /NaN|Infinity|undefined/);
  const [positive, negative] = bar.querySelectorAll('rect');
  assert.ok(+positive.getAttribute('y') < +negative.getAttribute('y'));
  assert.equal(positive.getAttribute('tabindex'), '0');
  positive.focus();
  const keyboard = (mark, key) =>
    mark.dispatchEvent(
      new root.ownerDocument.defaultView.KeyboardEvent('keydown', {
        key,
        bubbles: true,
        cancelable: true,
      }),
    );
  keyboard(positive, 'End');
  assert.equal(root.ownerDocument.activeElement, negative);
  assert.equal(negative.getAttribute('tabindex'), '0');
  keyboard(negative, 'Home');
  assert.equal(root.ownerDocument.activeElement, positive);
  keyboard(positive, 'Escape');
  assert.ok(bar.querySelector('details').open);
  assert.equal(bar.querySelector('summary').textContent, 'Баланс: Данные');
  assert.equal(bar.querySelector('th:last-child').textContent, 'Итого (Значение)');
  assert.equal(bar.querySelector('[data-chart-axis-title]').textContent, 'Категория');
  bar.querySelector('summary').click();
  assert.equal(bar.querySelector('details').open, false);
  bar.querySelector('summary').click();
  bar.querySelector('details button:last-child').click();
  assert.match(bar.querySelector('tbody').textContent, /Июнь-10/);
  bar.querySelector('[aria-pressed]').click();
  assert.equal(bar.querySelector('svg'), null);
  bar.querySelector('[aria-pressed]').click();
  assert.deepEqual(changes, [[], ['net']]);
  assert.match(hist.querySelector('tbody').textContent, /3 \(100%\)$/);
  const counts = hist.querySelectorAll('svg text[text-anchor="end"][x="-8"]');
  assert.ok(counts.length > 0);
  assert.ok(
    [...hist.querySelectorAll('svg text')].some((tick) => tick.textContent === '[4.5; 5.5]'),
  );
  for (const tick of counts) {
    assert.match(tick.textContent, /^\d+$/);
  }
  assert.equal(line.querySelectorAll('polyline').length, 2);
  assert.equal(
    line.querySelector('figcaption').nextElementSibling.querySelector('svg')?.localName,
    'svg',
  );
  assert.equal(hist.querySelector('[data-chart-axis-title]').textContent, 'Интервал');
  const select = line.querySelector('input[type=range]');
  select.value = '1';
  select.dispatchEvent(new select.ownerDocument.defaultView.Event('input'));
  assert.equal(line.querySelectorAll('circle').length, 1);
  assert.deepEqual(
    [...line.querySelectorAll('tbody tr')].map((tr) =>
      Array.from(tr.cells, (cell) => cell.textContent),
    ),
    [
      ['0', '1'],
      ['1', '—'],
      ['2', '2'],
    ],
  );
  assert.deepEqual(changes.at(-1), [1, 2]);
  assert.match(scatter.querySelector('title').textContent, /Alpha.*\n.*Beta/);
  assert.equal(scatter.querySelectorAll('tbody tr').length, 2);
  assert.match(scatter.querySelector('title').textContent, /Вес 3 кг/);
  assert.match(scatter.querySelector('table').textContent, /Вес.*3 кг/);
  pie.querySelectorAll('button')[1].click();
  assert.match(pie.textContent, /Нет данных/);
  assert.equal(pie.querySelector('svg'), null);
}

export const controlledBar = {
  ...fixtures[0],
  orientation: 'horizontal',
  description: 'Оборот',
  labels: { legend: 'Ряды', empty: 'Скрыто', dataTable: 'Значения' },
  defaultVisibleSeries: [],
  visibleSeries: ['net'],
  formatValue: (value) => value + ' ₽',
  formatTick: (value) => value + 'р',
};
export async function checkControlledChart(root, changes, setVisible) {
  const button = () => root.querySelector('[aria-label="Ряды"] button');
  assert.match(root.textContent, /Оборот/);
  assert.match(root.querySelector('tbody').textContent, /20 ₽/);
  assert.match(root.querySelector('svg').textContent, /р/);
  const [plus, minus] = root.querySelectorAll('svg rect');
  assert.ok(Number(plus.getAttribute('x')) > Number(minus.getAttribute('x')));
  assert.ok(Number(plus.getAttribute('width')) > Number(minus.getAttribute('width')));
  assert.equal(root.querySelector('summary').textContent, 'Значения');
  button().click();
  assert.deepEqual(changes, [[]]);
  assert.equal(button().getAttribute('aria-pressed'), 'true');
  await setVisible([]);
  assert.equal(button().getAttribute('aria-pressed'), 'false');
  assert.match(root.textContent, /Скрыто/);
  button().click();
  assert.deepEqual(changes, [[], ['net']]);
  await setVisible(['net']);
  assert.ok(root.querySelector('svg'));
}
