import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentPropsWithRef, KeyboardEvent, FocusEvent, PointerEvent } from 'react';
import { getCollectionMove } from '@dreadnought/core';
import type { CollectionContainer, CollectionMove, SelectionKey } from '@dreadnought/core';
import type {
  ReorderElementProps,
  ReorderTarget,
  UseCollectionReorderOptions,
  UseCollectionReorderResult,
} from './collectionReorder.types.ts';
import { reorderRef } from './reorderRef.ts';
import { useReorderPointer } from './useReorderPointer.ts';

interface Session<C extends SelectionKey, I extends SelectionKey> {
  snapshot: readonly CollectionContainer<C, I>[];
  move: CollectionMove<C, I>;
  target: ReorderTarget<C> | null;
}

export function useCollectionReorder<C extends SelectionKey, I extends SelectionKey>(
  options: UseCollectionReorderOptions<C, I>,
): UseCollectionReorderResult<C, I> {
  const id = useId();
  const current = useRef(options);
  const containers = useRef(new Map<C, HTMLElement>());
  const items = useRef(new Map<I, HTMLElement>());
  const handles = useRef(new Map<I, HTMLButtonElement>());
  const session = useRef<Session<C, I> | null>(null);
  const [view, setView] = useState<Session<C, I> | null>(null);
  const [announcement, announce] = useState('');
  const pendingFocus = useRef<{ item: I; from: C; doc: Document; previous: Element | null } | null>(
    null,
  );
  useLayoutEffect(() => {
    current.current = options;
  });
  const itemLabel = (item: I) => current.current.getItemLabel?.(item) ?? String(item);
  const containerLabel = (container: C) =>
    current.current.getContainerLabel?.(container) ?? String(container);
  function blocked(from: C, item: I, latest = current.current) {
    return (
      latest.disabled ||
      latest.disabledItems?.includes(item) ||
      latest.disabledContainers?.includes(from)
    );
  }
  function begin(from: C, item: I, handle: HTMLButtonElement) {
    if (session.current || blocked(from, item) || handle.matches(':disabled')) return false;
    const snapshot = current.current.collections;
    const index = snapshot.find((column) => column.id === from)?.items.indexOf(item) ?? -1;
    if (index < 0) return false;
    const next = {
      snapshot,
      move: { item, from, to: from, index },
      target: { container: from, index },
    };
    session.current = next;
    setView(next);
    announce(`Выбран для переноса: ${itemLabel(item)}.`);
    handle.focus({ preventScroll: true });
    return session.current === next;
  }
  function target(next: ReorderTarget<C> | null) {
    const active = session.current;
    if (
      !active ||
      (active.target?.container === next?.container && active.target?.index === next?.index)
    )
      return;
    const updated = { ...active, target: next };
    session.current = updated;
    setView(updated);
    announce(
      next
        ? `Место переноса: ${containerLabel(next.container)}, позиция ${next.index + 1}.`
        : 'Нет места для переноса.',
    );
  }
  function finish(commit: boolean, restore = true) {
    const active = session.current;
    session.current = null;
    pointer.stop();
    if (!active) return;
    const handle = handles.current.get(active.move.item);
    const doc = handle?.ownerDocument ?? containers.current.get(active.move.from)?.ownerDocument;
    if (restore && doc)
      pendingFocus.current = {
        item: active.move.item,
        from: active.move.from,
        doc,
        previous: doc.activeElement,
      };
    setView(null);
    const latest = current.current;
    if (
      commit &&
      active.target &&
      latest.collections === active.snapshot &&
      handle?.isConnected &&
      !handle.matches(':disabled') &&
      !blocked(active.move.from, active.move.item)
    ) {
      const move = { ...active.move, to: active.target.container, index: active.target.index };
      const next = getCollectionMove(latest.collections, move, latest);
      if (next !== latest.collections) {
        announce(
          `Запрошен перенос: ${itemLabel(move.item)} в ${containerLabel(move.to)}, позиция ${move.index + 1}.`,
        );
        latest.onMove(next, move);
        return;
      }
    }
    announce(commit ? 'Порядок не изменён.' : 'Перенос отменён.');
  }
  const pointer = useReorderPointer({ ...options, containers, items, begin, target, finish });
  useLayoutEffect(() => {
    const active = session.current;
    if (
      active &&
      (!handles.current.get(active.move.item)?.isConnected ||
        handles.current.get(active.move.item)?.matches(':disabled') ||
        active.snapshot !== options.collections ||
        blocked(active.move.from, active.move.item) ||
        (active.target && options.disabledContainers?.includes(active.target.container)))
    )
      finish(false);
    const pending = pendingFocus.current;
    pendingFocus.current = null;
    if (
      !pending ||
      (pending.doc.activeElement !== pending.previous &&
        pending.doc.activeElement !== pending.doc.body)
    )
      return;
    const handle = handles.current.get(pending.item);
    (handle?.isConnected && !handle.matches(':disabled')
      ? handle
      : containers.current.get(pending.from)
    )?.focus({
      preventScroll: true,
    });
  });
  useLayoutEffect(
    () => () => {
      session.current = null;
      pendingFocus.current = null;
    },
    [],
  );

  function keydown(event: KeyboardEvent<HTMLButtonElement>, from: C, item: I) {
    if (
      event.defaultPrevented ||
      event.nativeEvent.isComposing ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      blocked(from, item)
    )
      return;
    const active = session.current;
    if (!active) {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        begin(from, item, event.currentTarget);
      }
      return;
    }
    if (active.move.item !== item) return;
    if (event.key === 'Escape' || event.key === 'Tab') {
      if (event.key === 'Escape') event.preventDefault();
      finish(false, event.key !== 'Tab');
      return;
    }
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      finish(true);
      return;
    }
    const destination = active.target ?? { container: from, index: active.move.index };
    const columns = current.current.collections.filter(
      (column) => !current.current.disabledContainers?.includes(column.id),
    );
    let column = columns.find((entry) => entry.id === destination.container);
    if (!column) return;
    let index = destination.index;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const offset = event.key === 'ArrowLeft' ? -1 : 1;
      column = columns[Math.max(0, Math.min(columns.length - 1, columns.indexOf(column) + offset))];
    } else if (event.key === 'ArrowUp') index--;
    else if (event.key === 'ArrowDown') index++;
    else if (event.key === 'Home') index = 0;
    else if (event.key === 'End') index = column.items.length;
    else return;
    event.preventDefault();
    const length = column.items.length - Number(column.items.includes(item));
    target({ container: column.id, index: Math.max(0, Math.min(length, index)) });
  }
  function getContainerProps(container: C, props: ReorderElementProps = {}) {
    return {
      ...props,
      role: props.role ?? 'list',
      tabIndex: props.tabIndex ?? -1,
      ref: reorderRef(containers.current, container, props.ref),
    };
  }
  function getItemProps(from: C, item: I, props: ReorderElementProps = {}) {
    return {
      ...props,
      role: props.role ?? 'listitem',
      'data-reorder-active': view?.move.item === item ? '' : undefined,
      ref: reorderRef(items.current, item, props.ref),
    };
  }
  function getHandleProps(from: C, item: I, props: ComponentPropsWithRef<'button'> = {}) {
    return {
      ...props,
      type: 'button' as const,
      disabled: props.disabled || Boolean(blocked(from, item, options)),
      ref: reorderRef(handles.current, item, props.ref),
      style: { ...props.style, touchAction: 'none' },
      'aria-pressed': view?.move.item === item,
      'aria-describedby': [props['aria-describedby'], id].filter(Boolean).join(' '),
      onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => {
        props.onKeyDown?.(event);
        keydown(event, from, item);
      },
      onBlur: (event: FocusEvent<HTMLButtonElement>) => {
        props.onBlur?.(event);
        if (!event.defaultPrevented && session.current?.move.item === item) finish(false, false);
      },
      onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
        props.onPointerDown?.(event);
        pointer.start(event, from, item);
      },
      onPointerMove: (event: PointerEvent<HTMLButtonElement>) => {
        props.onPointerMove?.(event);
        if (!event.defaultPrevented) pointer.move(event);
      },
      onPointerUp: (event: PointerEvent<HTMLButtonElement>) => {
        props.onPointerUp?.(event);
        if (event.defaultPrevented) pointer.cancel(event);
        else pointer.end(event);
      },
      onPointerCancel: (event: PointerEvent<HTMLButtonElement>) => {
        props.onPointerCancel?.(event);
        pointer.cancel(event);
      },
      onLostPointerCapture: (event: PointerEvent<HTMLButtonElement>) => {
        props.onLostPointerCapture?.(event);
        pointer.cancel(event);
      },
    };
  }
  return {
    activeItem: view?.move.item,
    target: view?.target ?? null,
    announcement,
    instructionsProps: {
      id,
      children:
        'Enter или пробел — начать и подтвердить перенос. Стрелки — место, Home/End — края, Escape — отмена.',
    },
    statusProps: {
      role: 'status',
      'aria-live': 'polite' as const,
      'aria-atomic': true as const,
      children: announcement,
    },
    cancel: () => finish(false),
    getContainerProps,
    getItemProps,
    getHandleProps,
  };
}

export type { UseCollectionReorderResult } from './collectionReorder.types.ts';
