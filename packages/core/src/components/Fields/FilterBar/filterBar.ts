export interface FilterBarValue {
  query: string;
  filters: Readonly<Record<string, string>>;
}

export type FilterBarAction =
  | { type: 'search'; query: string }
  | { type: 'filter'; key: string; value: string | null }
  | { type: 'reset' };

export function getFilterBarValue(state: FilterBarValue, action: FilterBarAction): FilterBarValue {
  switch (action.type) {
    case 'reset':
      return { query: '', filters: {} };
    case 'search':
      return { ...state, query: action.query };
    case 'filter': {
      if (action.value !== null)
        return { ...state, filters: { ...state.filters, [action.key]: action.value } };
      const filters = { ...state.filters };
      delete filters[action.key];
      return { ...state, filters };
    }
  }
}

export interface FilterBarAccessors<T> {
  getSearchText: (item: T) => string;
  filters?: Readonly<Record<string, (item: T) => string>>;
}

export function getFilterBarItems<T>(
  items: readonly T[],
  value: FilterBarValue,
  accessors: FilterBarAccessors<T>,
): T[] {
  const query = value.query.trim().toLowerCase();
  const conditions = Object.entries(value.filters).map(([key, expected]) => {
    const read =
      accessors.filters && Object.hasOwn(accessors.filters, key)
        ? accessors.filters[key]
        : undefined;
    if (!read) throw new RangeError(`Missing accessor for filter "${key}"`);
    return (item: T) => read(item) === expected;
  });
  return items.filter(
    (item) =>
      (!query || accessors.getSearchText(item).toLowerCase().includes(query)) &&
      conditions.every((matches) => matches(item)),
  );
}
