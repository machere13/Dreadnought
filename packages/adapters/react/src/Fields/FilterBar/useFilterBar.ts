import { useRef, useState } from 'react';
import { getFilterBarValue, type FilterBarValue, type FilterBarAction } from '@dreadnought/core';

export interface UseFilterBarOptions {
  value?: FilterBarValue;
  defaultValue?: FilterBarValue;
  onValueChange?: (value: FilterBarValue) => void;
  disabled?: boolean;
}

export function useFilterBar({
  value,
  defaultValue,
  onValueChange,
  disabled = false,
}: UseFilterBarOptions = {}) {
  const [internal, setInternal] = useState<FilterBarValue>(
    () => defaultValue ?? { query: '', filters: {} },
  );
  const pending = useRef(internal);
  const current = value ?? internal;
  function change(action: FilterBarAction) {
    if (disabled) return;
    const next = getFilterBarValue(value ?? pending.current, action);
    if (value === undefined) {
      pending.current = next;
      setInternal(next);
    }
    onValueChange?.(next);
  }
  return {
    value: current,
    active: current.query.length > 0 || Object.keys(current.filters).length > 0,
    setQuery: (query: string) => change({ type: 'search', query }),
    setFilter: (key: string, value: string | null) => change({ type: 'filter', key, value }),
    reset: () => change({ type: 'reset' }),
  };
}
