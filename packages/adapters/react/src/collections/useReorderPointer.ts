import { useLayoutEffect, useRef } from 'react';
import type { PointerEvent, RefObject } from 'react';
import type { CollectionContainer, SelectionKey } from '@dreadnought/core';
import type { ReorderTarget } from './collectionReorder.types.ts';

interface Options<C extends SelectionKey, I extends SelectionKey> {
  collections: readonly CollectionContainer<C, I>[];
  disabledContainers?: readonly C[];
  containers: RefObject<Map<C, HTMLElement>>;
  items: RefObject<Map<I, HTMLElement>>;
  begin: (from: C, item: I, handle: HTMLButtonElement) => boolean;
  target: (target: ReorderTarget<C> | null) => void;
  finish: (commit: boolean) => void;
}

export function useReorderPointer<C extends SelectionKey, I extends SelectionKey>(
  options: Options<C, I>,
) {
  const current = useRef(options);
  const pointer = useRef<{
    id: number;
    item: I;
    handle: HTMLButtonElement;
    x: number;
    y: number;
    frame?: number;
  } | null>(null);
  useLayoutEffect(() => {
    current.current = options;
  });

  function stop() {
    const active = pointer.current;
    pointer.current = null;
    if (!active) return;
    const view = active.handle.ownerDocument.defaultView;
    if (active.frame !== undefined) view?.cancelAnimationFrame(active.frame);
    if (active.handle.hasPointerCapture?.(active.id))
      active.handle.releasePointerCapture(active.id);
  }
  useLayoutEffect(() => stop, []);

  function locate() {
    const active = pointer.current;
    if (!active) return;
    const hit = active.handle.ownerDocument.elementFromPoint?.(active.x, active.y);
    if (!hit) return;
    for (const [id, node] of current.current.containers.current) {
      if (node.contains(hit) && !current.current.disabledContainers?.includes(id))
        return { id, node };
    }
  }
  function update() {
    const active = pointer.current;
    if (!active) return;
    const found = locate();
    if (!found) {
      current.current.target(null);
      return;
    }
    const items =
      current.current.collections
        .find((column) => column.id === found.id)
        ?.items.filter((item) => item !== active.item) ?? [];
    let index = items.length;
    for (let position = 0; position < items.length; position++) {
      const rect = current.current.items.current.get(items[position])?.getBoundingClientRect();
      if (rect && active.y < rect.top + rect.height / 2) {
        index = position;
        break;
      }
    }
    current.current.target({ container: found.id, index });
  }
  function scroll() {
    const active = pointer.current;
    if (!active) return;
    const found = locate();
    if (found) {
      const rect = found.node.getBoundingClientRect();
      const distance =
        active.y < rect.top + 24
          ? active.y - rect.top - 24
          : active.y > rect.bottom - 24
            ? active.y - rect.bottom + 24
            : 0;
      const delta = Math.max(-12, Math.min(12, distance / 2));
      if (delta) {
        const limit = Math.max(0, found.node.scrollHeight - found.node.clientHeight);
        found.node.scrollTop = Math.max(0, Math.min(limit, found.node.scrollTop + delta));
        update();
      }
    }
    active.frame = active.handle.ownerDocument.defaultView?.requestAnimationFrame(scroll);
  }
  function start(event: PointerEvent<HTMLButtonElement>, from: C, item: I) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.isPrimary === false ||
      pointer.current
    )
      return;
    if (!current.current.begin(from, item, event.currentTarget)) return;
    event.preventDefault();
    pointer.current = {
      id: event.pointerId,
      item,
      handle: event.currentTarget,
      x: event.clientX,
      y: event.clientY,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    scroll();
  }
  function move(event: PointerEvent<HTMLButtonElement>) {
    const active = pointer.current;
    if (!active || active.id !== event.pointerId) return;
    active.x = event.clientX;
    active.y = event.clientY;
    update();
  }
  function end(event: PointerEvent<HTMLButtonElement>) {
    if (pointer.current?.id !== event.pointerId) return;
    move(event);
    stop();
    current.current.finish(true);
  }
  function cancel(event: PointerEvent<HTMLButtonElement>) {
    if (pointer.current?.id !== event.pointerId) return;
    stop();
    current.current.finish(false);
  }
  return { start, move, end, cancel, stop };
}
