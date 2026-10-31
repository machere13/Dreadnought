import { expect, it } from 'vitest';
import * as core from '../../src/index.ts';

const snapshot = Object.freeze([
  Object.freeze({ id: 'todo', items: Object.freeze(['a', 'b', 'c']) }),
  Object.freeze({ id: 'done', items: Object.freeze(['d']) }),
  Object.freeze({ id: 'empty', items: Object.freeze([] as string[]) }),
]);

it('reorders in final-index coordinates without mutating the snapshot', () => {
  const next = core.getCollectionMove(snapshot, { item: 'a', from: 'todo', to: 'todo', index: 2 });
  expect(next[0].items).toEqual(['b', 'c', 'a']);
  expect(next[1]).toBe(snapshot[1]);
  expect(snapshot[0].items).toEqual(['a', 'b', 'c']);
  expect(
    core.getCollectionMove(snapshot, { item: 'c', from: 'todo', to: 'todo', index: 0 })[0].items,
  ).toEqual(['c', 'a', 'b']);
});

it('moves between containers including empty targets and clamps append indices', () => {
  const next = core.getCollectionMove(snapshot, {
    item: 'b',
    from: 'todo',
    to: 'empty',
    index: 99,
  });
  expect(next.map((container) => container.items)).toEqual([['a', 'c'], ['d'], ['b']]);
  expect(next[1]).toBe(snapshot[1]);
  expect(next[0]).not.toBe(snapshot[0]);
  expect(next[2]).not.toBe(snapshot[2]);
});

it('preserves snapshot identity for no-ops and stale requests', () => {
  for (const move of [
    { item: 'a', from: 'todo', to: 'todo', index: 0 },
    { item: 'c', from: 'todo', to: 'todo', index: 99 },
    { item: 'missing', from: 'todo', to: 'done', index: 0 },
    { item: 'a', from: 'missing', to: 'done', index: 0 },
    { item: 'a', from: 'todo', to: 'missing', index: 0 },
    { item: 'd', from: 'todo', to: 'done', index: 0 },
  ])
    expect(core.getCollectionMove(snapshot, move)).toBe(snapshot);
});

it('blocks disabled items and source or destination containers', () => {
  const move = { item: 'a', from: 'todo', to: 'done', index: 0 };
  for (const options of [
    { disabled: true },
    { disabledItems: ['a'] },
    { disabledContainers: ['todo'] },
    { disabledContainers: ['done'] },
  ])
    expect(core.getCollectionMove(snapshot, move, options)).toBe(snapshot);
});

it('distinguishes numeric keys from string keys', () => {
  const items = [
    { id: 1, items: [1, '1'] },
    { id: '1', items: [] },
  ];
  expect(
    core
      .getCollectionMove(items, { item: '1', from: 1, to: '1', index: 0 })
      .map((container) => container.items),
  ).toEqual([[1], ['1']]);
});

it.each([-1, NaN, Infinity, 0.5, Number.MAX_SAFE_INTEGER + 1])(
  'rejects invalid position %s',
  (index) => {
    expect(() =>
      core.getCollectionMove(snapshot, { item: 'a', from: 'todo', to: 'done', index }),
    ).toThrow(RangeError);
  },
);

it('rejects duplicate container and global item keys', () => {
  const move = { item: 'a', from: 'x', to: 'x', index: 0 };
  for (const items of [
    [
      { id: 'x', items: ['a'] },
      { id: 'x', items: [] },
    ],
    [{ id: 'x', items: ['a', 'a'] }],
    [
      { id: 'x', items: ['a'] },
      { id: 'y', items: ['a'] },
    ],
  ])
    expect(() => core.getCollectionMove(items, move)).toThrow(/Duplicate collection/);
});

it('rejects non-finite keys', () => {
  expect(() =>
    core.getCollectionMove([{ id: NaN, items: [1] }], { item: 1, from: NaN, to: NaN, index: 0 }),
  ).toThrow(/finite numbers/);
  expect(() =>
    core.getCollectionMove([{ id: 1, items: [Infinity] }], {
      item: Infinity,
      from: 1,
      to: 1,
      index: 0,
    }),
  ).toThrow(/finite numbers/);
});

it('conserves item identity and the relative order of all other items', () => {
  for (const from of snapshot)
    for (const item of from.items)
      for (const to of snapshot) {
        for (let index = 0; index <= to.items.length + 1; index++) {
          const next = core.getCollectionMove(snapshot, { item, from: from.id, to: to.id, index });
          expect(next.flatMap((container) => container.items).sort()).toEqual(['a', 'b', 'c', 'd']);
          for (let row = 0; row < snapshot.length; row++) {
            expect(next[row].items.filter((key) => key !== item)).toEqual(
              snapshot[row].items.filter((key) => key !== item),
            );
          }
        }
      }
});
