import { expect, it } from 'vitest';
import { getDescriptionsLayout } from '../../../../src/index.ts';

it('bounds each span to the grid and preserves full rows', () => {
  const items = [{}, { span: 2 }, { span: 'full' }, { span: 8 }, { span: 0 }] as const;
  expect(getDescriptionsLayout({ columns: 3, items })).toEqual({
    columns: 3,
    spans: [1, 2, 'full', 3, 1],
  });
});

it('defaults to two columns and keeps empty layouts valid', () => {
  expect(getDescriptionsLayout({ columns: NaN, items: [] })).toEqual({ columns: 2, spans: [] });
  expect(getDescriptionsLayout({ columns: 12, items: [{}] }).columns).toBe(4);
});
