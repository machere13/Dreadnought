import { getPaginationState, type PaginationStateOptions } from '@dreadnought/core';
import { computed, ref, toValue, watch, type MaybeRefOrGetter } from 'vue';

export interface PaginationOptions extends PaginationStateOptions {
  defaultCurrent?: number;
  defaultPageSize?: number;
}

export type PaginationChange = { current: number; pageSize: number };

export function usePagination(
  options: MaybeRefOrGetter<PaginationOptions>,
  request?: (change: PaginationChange, previous: PaginationChange) => void,
) {
  const current = ref(toValue(options).defaultCurrent ?? 1);
  const pageSize = ref(toValue(options).defaultPageSize ?? 10);
  const state = computed(() => {
    const props = toValue(options);
    return getPaginationState({
      total: props.total,
      current: props.current ?? current.value,
      pageSize: props.pageSize ?? pageSize.value,
      disabled: props.disabled,
    });
  });
  watch(
    state,
    (snapshot) => {
      if (toValue(options).current === undefined) current.value = snapshot.current;
    },
    { immediate: true },
  );

  function changePage(candidate: number) {
    const previous = state.value;
    const next = getPaginationState({ ...previous, current: candidate }).current;
    if (previous.disabled || next === previous.current) return;
    if (toValue(options).current === undefined) current.value = next;
    request?.({ current: next, pageSize: previous.pageSize }, previous);
  }
  function changePageSize(candidate: number) {
    const previous = state.value;
    getPaginationState({ total: previous.total, pageSize: candidate });
    if (previous.disabled || candidate === previous.pageSize) return;
    const props = toValue(options);
    if (props.pageSize === undefined) pageSize.value = candidate;
    if (props.current === undefined) current.value = 1;
    request?.({ current: 1, pageSize: candidate }, previous);
  }
  return { state, changePage, changePageSize };
}
