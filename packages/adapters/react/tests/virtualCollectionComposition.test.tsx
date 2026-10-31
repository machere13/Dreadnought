import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { useSelect } from '../src/logic.ts';
import type { UseSelectOptions } from '../src/logic.ts';
import { SelectOptionsAdapter } from '../src/unstyled.ts';

afterEach(cleanup);

const options = Array.from({ length: 10000 }, (_, index) => ({
  value: String(index),
  label: `Entry ${index}`,
  disabled: index === 9999,
}));
const virtual = { itemHeight: 32, height: 128, overscan: 1 };
const budget = Math.ceil(virtual.height / virtual.itemHeight) + virtual.overscan * 2 + 1;

function Collection(props: UseSelectOptions) {
  const select = useSelect({ ...props, defaultOpen: true, virtual, name: 'entry' });
  return (
    <form>
      <section {...select.rootProps}>
        <input {...select.controlProps} />
        <select {...select.nativeProps}>
          <option value="" />
          {[...select.nativeOptions.selected, ...select.nativeOptions.additional].map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div {...select.popupProps}>
          <SelectOptionsAdapter
            select={select}
            optionRender={(option) => <strong data-entry={option.value}>{option.label}</strong>}
          />
        </div>
      </section>
    </form>
  );
}

function active() {
  const id = screen.getByRole('combobox').getAttribute('aria-activedescendant');
  return id ? document.getElementById(id) : null;
}

it('bounds custom markup and mounts the keyboard destination before selecting it', () => {
  const { container } = render(<Collection options={options} />);
  expect(container.querySelectorAll('[role="option"]').length).toBeLessThanOrEqual(budget);
  expect(container.querySelectorAll('select option')).toHaveLength(1);
  const control = screen.getByRole('combobox');
  const started = performance.now();
  fireEvent.keyDown(control, { key: 'End' });
  const elapsed = performance.now() - started;
  expect(active()?.textContent).toBe('Entry 9998');
  expect(active()?.querySelector('strong')?.getAttribute('data-entry')).toBe('9998');
  expect(active()?.getAttribute('aria-posinset')).toBe('9999');
  expect(active()?.getAttribute('aria-setsize')).toBe('10000');
  const viewport = container.querySelector<HTMLElement>('[data-slot="viewport"]')!;
  expect(viewport.scrollTop).toBe(319840);
  expect(container.querySelectorAll('[role="option"]').length).toBeLessThanOrEqual(budget);
  console.info(
    JSON.stringify({
      scenario: '10000 custom options / End',
      environment: 'jsdom',
      keyboardMs: elapsed,
      mountedOptions: container.querySelectorAll('[role="option"]').length,
      budget,
    }),
  );
  fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Enter' });
  expect(new FormData(container.querySelector('form')!).get('entry')).toBe('9998');
  expect(container.querySelectorAll('select option')).toHaveLength(2);
  fireEvent.click(screen.getByRole('combobox'));
  expect(screen.getByRole('option', { name: 'Entry 9998' }).getAttribute('aria-selected')).toBe(
    'true',
  );
});

it('keeps the active descendant mounted during manual scrolling without jumping back', () => {
  const { container } = render(<Collection options={options} />);
  const original = active();
  const viewport = container.querySelector<HTMLElement>('[data-slot="viewport"]')!;
  fireEvent.scroll(viewport, { target: { scrollTop: 160000 } });
  expect(viewport.scrollTop).toBe(160000);
  expect(active()).toBe(original);
  expect(container.querySelectorAll('[role="option"]').length).toBeLessThanOrEqual(budget);
  fireEvent.keyDown(screen.getByRole('combobox'), { key: 'End' });
  fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Home' });
  expect(active()?.textContent).toBe('Entry 0');
  expect(viewport.scrollTop).toBe(0);
});

it('recovers from filtering to one, disabled-only and empty results after scrolling', () => {
  const { container } = render(<Collection options={options} showSearch />);
  const control = screen.getByRole('combobox');
  const viewport = container.querySelector<HTMLElement>('[data-slot="viewport"]')!;
  fireEvent.scroll(viewport, { target: { scrollTop: 160000 } });
  fireEvent.change(control, { target: { value: 'Entry 9998' } });
  expect(active()?.textContent).toBe('Entry 9998');
  expect(viewport.scrollTop).toBe(0);
  fireEvent.change(control, { target: { value: 'Entry 9999' } });
  expect(active()).toBeNull();
  fireEvent.change(control, { target: { value: 'absent' } });
  expect(active()).toBeNull();
  expect(container.querySelectorAll('[role="option"]')).toHaveLength(0);
  fireEvent.change(control, { target: { value: '' } });
  expect(active()?.textContent).toBe('Entry 0');
  expect(container.querySelectorAll('[role="option"]').length).toBeLessThanOrEqual(budget);
});

it('recovers the window when the active record is deleted', () => {
  const { container, rerender } = render(<Collection options={options} />);
  fireEvent.keyDown(screen.getByRole('combobox'), { key: 'End' });
  rerender(<Collection options={options.slice(0, 30)} />);
  expect(active()?.textContent).toBe('Entry 0');
  expect(container.querySelector<HTMLElement>('[data-slot="viewport"]')!.scrollTop).toBe(0);
  expect(container.querySelectorAll('[role="option"]').length).toBeLessThanOrEqual(budget);
});
