import { getCollectionMove } from '@dreadnought/core';
import type { CollectionContainer, CollectionMove, CollectionMoveOptions } from '@dreadnought/core';

const containers: readonly CollectionContainer<string, number>[] = [
  { id: 'todo', items: [1, 2] },
  { id: 'done', items: [] },
];
const move: CollectionMove<string, number> = { item: 1, from: 'todo', to: 'done', index: 0 };
const options: CollectionMoveOptions<string, number> = { disabledItems: [2] };
const result = getCollectionMove(containers, move, options);
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const exact: [
  Equal<(typeof result)[number]['id'], string>,
  Equal<(typeof result)[number]['items'][number], number>,
] = [true, true];
void exact;
