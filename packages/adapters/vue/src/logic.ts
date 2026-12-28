export { useButton } from './Controls/Button/useButton.ts';
export { useSwitch } from './Fields/Switch/useSwitch.ts';
export type { SwitchOptions } from './Fields/Switch/useSwitch.ts';
export { usePagination } from './Navigation/Pagination/usePagination.ts';
export type { PaginationChange, PaginationOptions } from './Navigation/Pagination/usePagination.ts';

import { bindToastQueue, type ToastQueueItem, type ToastQueueOptions } from '@dreadnought/dom';
import { shallowRef, computed } from 'vue';
export type { ToastMessage, ToastQueueItem, ToastQueueOptions } from '@dreadnought/dom';

export function useToastQueue(options?: ToastQueueOptions) {
  const items = shallowRef<readonly ToastQueueItem[]>([]);
  const actions = bindToastQueue((value) => {
    items.value = value;
  }, options);
  return { ...actions, items: computed(() => items.value) };
}
