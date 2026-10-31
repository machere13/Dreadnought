import type { SelectionKey } from './getSelectionValue.ts';

export interface CollectionContainer<
  C extends SelectionKey = SelectionKey,
  I extends SelectionKey = SelectionKey,
> {
  readonly id: C;
  readonly items: readonly I[];
}

export interface CollectionMove<
  C extends SelectionKey = SelectionKey,
  I extends SelectionKey = SelectionKey,
> {
  item: I;
  from: C;
  to: C;
  index: number;
}

export interface CollectionMoveOptions<
  C extends SelectionKey = SelectionKey,
  I extends SelectionKey = SelectionKey,
> {
  disabled?: boolean;
  disabledItems?: readonly I[];
  disabledContainers?: readonly C[];
}

function validateKey(key: SelectionKey) {
  if (typeof key !== 'string' && !(typeof key === 'number' && Number.isFinite(key))) {
    throw new TypeError('Collection keys must be strings or finite numbers.');
  }
}

export function getCollectionMove<C extends SelectionKey, I extends SelectionKey>(
  collections: readonly CollectionContainer<C, I>[],
  move: CollectionMove<C, I>,
  options: CollectionMoveOptions<C, I> = {},
): readonly CollectionContainer<C, I>[] {
  if (!Number.isSafeInteger(move.index) || move.index < 0) {
    throw new RangeError('Collection position must be a nonnegative safe integer.');
  }
  [move.from, move.to, move.item].forEach(validateKey);
  const containers = new Set<C>();
  const items = new Set<I>();
  for (const container of collections) {
    validateKey(container.id);
    if (containers.has(container.id)) throw new TypeError('Duplicate collection container key.');
    containers.add(container.id);
    if (!Array.isArray(container.items)) throw new TypeError('Collection items must be an array.');
    for (const item of container.items) {
      validateKey(item);
      if (items.has(item)) throw new TypeError('Duplicate collection item key.');
      items.add(item);
    }
  }
  const source = collections.find((container) => container.id === move.from);
  const target = collections.find((container) => container.id === move.to);
  if (
    !source ||
    !target ||
    options.disabled ||
    options.disabledItems?.includes(move.item) ||
    options.disabledContainers?.includes(move.from) ||
    options.disabledContainers?.includes(move.to)
  ) {
    return collections;
  }
  const sourceIndex = source.items.indexOf(move.item);
  if (sourceIndex < 0) return collections;
  const remaining = source.items.filter((item) => item !== move.item);
  const destination = source === target ? remaining : target.items;
  const index = Math.min(move.index, destination.length);
  if (source === target && sourceIndex === index) return collections;
  const inserted = [...destination];
  inserted.splice(index, 0, move.item);
  return collections.map((container) => {
    if (container === target) return { ...container, items: inserted };
    if (container === source) return { ...container, items: remaining };
    return container;
  });
}
