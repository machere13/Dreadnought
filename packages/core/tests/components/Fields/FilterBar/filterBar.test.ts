import { expect, it } from 'vitest';
import { getFilterBarItems, getFilterBarValue } from '../../../../src/index.ts';

it('matches normalized text and every active key without mutating data', () => {
  const rows = Object.freeze([
    { name: 'Анна', city: 'Москва', role: 'owner' },
    { name: 'АННА', city: 'Москва', role: 'editor' },
    { name: 'Анна', city: 'Пермь', role: 'editor' },
    { name: 'Нина', city: 'Москва', role: 'editor' },
  ]);
  const state = { query: ' АнНа ', filters: { role: 'editor', city: 'Москва' } };
  const readers = {
    getSearchText: (row: (typeof rows)[number]) => row.name,
    filters: {
      city: (row: (typeof rows)[number]) => row.city,
      role: (row: (typeof rows)[number]) => row.role,
    },
  };
  expect(getFilterBarItems(rows, state, readers)).toEqual([rows[1]]);
  const next = getFilterBarValue(state, { type: 'filter', key: 'city', value: null });
  expect(getFilterBarItems(rows, next, readers)).toEqual([rows[1], rows[2]]);
  expect(state.filters.city).toBe('Москва');
  expect(getFilterBarItems(rows, getFilterBarValue(next, { type: 'reset' }), readers)).toEqual(
    rows,
  );
});
it('does not silently ignore unknown keys or treat inherited properties as filters', () => {
  const value = getFilterBarValue(
    { query: '', filters: {} },
    { type: 'filter', key: 'constructor', value: 'x' },
  );
  expect(() => getFilterBarItems(['x'], value, { getSearchText: String, filters: {} })).toThrow(
    'constructor',
  );
});
