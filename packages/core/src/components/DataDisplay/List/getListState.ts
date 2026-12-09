export interface ListStateOptions<Item> {
  items: readonly Item[];
  getKey: (item: Item, index: number) => string | number;
  getGroup?: (item: Item, index: number) => string | undefined;
  loading?: boolean;
}

export interface ListRow<Item> {
  item: Item;
  key: string;
  index: number;
}

export function getListState<Item>({
  items,
  getKey,
  getGroup,
  loading = false,
}: ListStateOptions<Item>) {
  const keys = new Set<string>();
  const groups = new Map<string | undefined, ListRow<Item>[]>();
  items.forEach((item, index) => {
    const key = String(getKey(item, index));
    if (keys.has(key)) throw new TypeError('List item keys must be unique: ' + key);
    keys.add(key);

    const label = getGroup?.(item, index) || undefined;
    const row = { item, key, index };
    const group = groups.get(label);
    if (group) group.push(row);
    else groups.set(label, [row]);
  });

  return { groups, loading, empty: !loading && groups.size === 0 };
}
