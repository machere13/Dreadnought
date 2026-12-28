export * from './Navigation/Pagination/createPagination';

import { bindToastQueue, type ToastQueueItem, type ToastQueueOptions } from '@dreadnought/dom';
import { signal } from '@angular/core';
export type { ToastMessage, ToastQueueItem, ToastQueueOptions } from '@dreadnought/dom';

export function createToastQueue(options?: ToastQueueOptions) {
  const items = signal<readonly ToastQueueItem[]>([]);
  const actions = bindToastQueue(items.set, options);
  return { ...actions, items: items.asReadonly() };
}
