import { afterEach, expect, it } from 'vitest';
import { cleanup, fireEvent, render, within } from '@testing-library/react';
import * as ui from '@dreadnought/ui/react';
import * as presentation from '@dreadnought/ui';
import { BarChartAdapter } from '@dreadnought/react/unstyled';

const screen = within(document.body);

afterEach(cleanup);
it('exports framework-neutral BarChart presentation without the React component', () => {
  expect(presentation).toHaveProperty('barChartPresentation');
  expect(presentation).toHaveProperty('getBarSeriesClass');
  expect(presentation).not.toHaveProperty('BarChart');
});
const props = {
  label: 'Столбцы',
  width: 500,
  height: 300,
  domain: [-10, 20] as const,
  categories: [{ id: 'one', label: 'One' }],
  series: [{ id: 'a', label: 'A', values: { one: 10 } }],
};
it('themes composed parts and exposes their shared context', () => {
  function Summary() {
    const { visible } = ui.useBarChart();
    return <p>Visible {visible.length}</p>;
  }
  const { container } = render(
    <ui.BarChart {...props}>
      <Summary />
      <ui.BarChart.Table />
      <ui.BarChart.Plot>
        {({ bar }) => (
          <path d={`M${bar.x} ${bar.y} h${bar.width} v${bar.height} h${-bar.width} Z`} />
        )}
      </ui.BarChart.Plot>
      <ui.BarChart.Legend />
      <ui.BarChart.Pagination />
      <ui.BarChart.Empty />
    </ui.BarChart>,
  );
  expect(screen.getByText('Visible 1')).toBeTruthy();
  expect(container.querySelector('[data-ui="bar-item"]')?.getAttribute('class')).toBeTruthy();
  expect(container.querySelector('table')?.className).toBeTruthy();
  expect(container.querySelector('[data-ui="bar-item"]')?.getAttribute('data-custom')).toBe('true');
  fireEvent.click(screen.getByRole('button', { name: 'A' }));
  expect(screen.getByText('Visible 0')).toBeTruthy();
  expect(container.querySelector('[data-ui="bar-item"]')).toBeNull();
});
it('styles bars, preserves consumer slots and leaves the adapter unstyled', () => {
  expect(ui).toHaveProperty('BarChart');
  const { container } = render(
    <>
      <ui.BarChart {...props} slotProps={{ bar: () => ({ className: 'custom-bar' }) }} />
      <BarChartAdapter {...props} label="Plain" />
    </>,
  );
  const figures = container.querySelectorAll('figure');
  expect(figures[0].querySelector('[data-ui="bar-item"]')?.getAttribute('class')).toContain(
    'custom-bar',
  );
  expect(figures[1].querySelector('[data-ui="bar-item"]')?.getAttribute('class')).toBeNull();
  fireEvent.focus(screen.getAllByRole('img', { name: 'A, One: 10' })[0]);
  expect(
    screen.getByRole('tooltip').querySelector('[data-ui="mark"]')?.getAttribute('class'),
  ).toBeTruthy();
});
