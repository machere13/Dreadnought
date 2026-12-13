import { useState } from 'react';
import { getCascaderState, type CascaderOption } from '@dreadnought/core';

export interface UseCascaderOptions {
  options: readonly CascaderOption[];
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
  disabled?: boolean;
}

export function useCascader({
  options,
  value,
  defaultValue = [],
  onValueChange,
  disabled = false,
}: UseCascaderOptions) {
  const [internal, setInternal] = useState<readonly string[]>(defaultValue);
  const accepted = value ?? internal;
  const selected = getCascaderState(options, accepted);
  const [draft, setDraft] = useState<readonly string[] | null>(null);
  const state = draft === null ? selected : getCascaderState(options, draft);
  function cancel() {
    setDraft(null);
  }
  function publish(next: string[]) {
    cancel();
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  }
  function choose(level: number, key: string) {
    if (disabled) return false;
    const option = state.columns[level]?.find((item) => item.value === key);
    if (!option || option.disabled) return false;
    const next = state.path.slice(0, level).map((item) => item.value);
    next.push(key);
    if (option.children?.length) {
      setDraft(next);
      return false;
    }
    publish(next);
    return true;
  }
  function clear() {
    if (!disabled && accepted.length) publish([]);
  }
  function reset() {
    cancel();
    if (value === undefined) setInternal(defaultValue);
  }
  return {
    value: accepted,
    selected: selected.complete ? selected.path : [],
    columns: state.columns,
    path: state.path,
    choose,
    clear,
    cancel,
    reset,
  };
}
