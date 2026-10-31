import type {
  CollectionContainer,
  CollectionMove,
  CollectionMoveOptions,
  SelectionKey,
} from '@dreadnought/core';
import type { ComponentPropsWithRef, HTMLAttributes, Ref, RefCallback } from 'react';

export interface UseCollectionReorderOptions<
  C extends SelectionKey,
  I extends SelectionKey,
> extends CollectionMoveOptions<C, I> {
  collections: readonly CollectionContainer<C, I>[];
  onMove: (next: readonly CollectionContainer<C, I>[], move: CollectionMove<C, I>) => void;
  getItemLabel?: (item: I) => string;
  getContainerLabel?: (container: C) => string;
}

export interface ReorderTarget<C extends SelectionKey> {
  container: C;
  index: number;
}

export type ReorderElementProps = HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement> };

export interface UseCollectionReorderResult<C extends SelectionKey, I extends SelectionKey> {
  activeItem: I | undefined;
  target: ReorderTarget<C> | null;
  announcement: string;
  instructionsProps: { id: string; children: string };
  statusProps: { role: 'status'; 'aria-live': 'polite'; 'aria-atomic': true; children: string };
  cancel: () => void;
  getContainerProps: (
    container: C,
    props?: ReorderElementProps,
  ) => Omit<ReorderElementProps, 'ref'> & { ref: RefCallback<HTMLElement> };
  getItemProps: (
    container: C,
    item: I,
    props?: ReorderElementProps,
  ) => Omit<ReorderElementProps, 'ref'> & { ref: RefCallback<HTMLElement> };
  getHandleProps: (
    container: C,
    item: I,
    props?: ComponentPropsWithRef<'button'>,
  ) => ComponentPropsWithRef<'button'>;
}
