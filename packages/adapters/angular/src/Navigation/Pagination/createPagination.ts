import { computed, linkedSignal } from '@angular/core';
import { getPaginationState } from '@dreadnought/core';
import type { PaginationStateOptions } from '@dreadnought/core';

export interface PaginationOptions extends PaginationStateOptions {
  defaultCurrent?: number;
  defaultPageSize?: number;
}

export interface PaginationChange {
  current: number;
  pageSize: number;
}

export function createPagination(
  options: () => PaginationOptions,
  onRequest: (change: PaginationChange, previous: PaginationChange) => void,
) {
  const size = linkedSignal<PaginationOptions, number>({
    source: options,
    computation: (next, prev) => next.pageSize ?? prev?.value ?? next.defaultPageSize ?? 10,
  });
  const page = linkedSignal<PaginationOptions, number>({
    source: () => ({ ...options(), pageSize: size() }),
    computation: (next, prev) =>
      getPaginationState({
        ...next,
        current: next.current ?? prev?.value ?? next.defaultCurrent,
      }).current,
  });
  const state = computed(() =>
    getPaginationState({ ...options(), current: page(), pageSize: size() }),
  );
  function changePage(candidate: number) {
    const snapshot = state();
    const current = getPaginationState({ ...snapshot, current: candidate }).current;
    if (snapshot.disabled || snapshot.current === current) return;
    if (options().current === undefined) page.set(current);
    onRequest({ current, pageSize: snapshot.pageSize }, snapshot);
  }
  function changePageSize(pageSize: number) {
    const snapshot = state();
    getPaginationState({ total: snapshot.total, pageSize });
    if (snapshot.disabled || pageSize === snapshot.pageSize) return;
    if (options().pageSize === undefined) size.set(pageSize);
    if (options().current === undefined) page.set(1);
    onRequest({ current: 1, pageSize }, snapshot);
  }
  return { state, changePage, changePageSize };
}
