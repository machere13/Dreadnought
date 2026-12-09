import { expect, it } from 'vitest';
import { getTransferState } from '../../../../src/index.ts';

const items = [
  { id: 'm', label: 'Марк Соколов', description: 'Разработка' },
  { id: 'n', label: 'Нина Лебедева', description: 'Аналитика' },
  { id: 'a', label: 'Анна Волкова', disabled: true },
];

it('partitions by membership and moves only selected, visible, enabled items', () => {
  const state = getTransferState({
    items,
    value: ['a', 'external'],
    query: { source: '  РАЗРАБОТКА  ' },
    selected: { source: ['m', 'n'], target: ['a'] },
  });
  expect(state.source.items.map(({ id }) => id)).toEqual(['m']);
  expect(state.source.total).toBe(2);
  expect(state.target.items.map(({ id }) => id)).toEqual(['a']);
  expect(state.getChange('add')).toEqual({
    value: ['a', 'external', 'm'],
    keys: ['m'],
    direction: 'add',
  });
  expect(state.getChange('remove')).toBeUndefined();
});

it('removes selected ids in source data order without mutating arguments', () => {
  const value = Object.freeze(['n', 'm', 'a', 'external']);
  const state = getTransferState({ items, value, selected: { target: ['n', 'm', 'a'] } });
  expect(state.getChange('remove')).toEqual({
    value: ['a', 'external'],
    keys: ['m', 'n'],
    direction: 'remove',
  });
  expect(value).toEqual(['n', 'm', 'a', 'external']);
  expect(() => getTransferState({ items: [items[0], items[0]], value: [] })).toThrow(/unique/);
});
