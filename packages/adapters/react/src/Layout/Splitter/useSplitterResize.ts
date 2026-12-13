import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { getResizeState } from '@dreadnought/core';
import type { UseSplitterOptions } from './splitter.types.ts';
import { useSplitterMeasure } from './useSplitterMeasure.ts';

export function useSplitterResize(options: UseSplitterOptions) {
  const {
    size: controlled,
    defaultSize = 240,
    minSize = 80,
    minSecondarySize = 80,
    maxSize,
    step = 10,
    orientation = 'horizontal',
    dir,
    disabled = false,
  } = options;
  if (!Number.isFinite(step) || step <= 0)
    throw new RangeError('Splitter step must be positive and finite.');
  const id = useId();
  const root = useRef<HTMLElement>(null);
  const separator = useRef<HTMLElement>(null);
  const [local, setLocal] = useState(defaultSize);
  const [resizing, setResizing] = useState(false);
  const horizontal = orientation === 'horizontal';
  const available = useSplitterMeasure(root, separator, horizontal);
  const requested = controlled ?? local;
  const capacity = available ?? (maxSize ?? Math.max(minSize, requested)) + minSecondarySize;
  const bounds = getResizeState(requested, {
    available: capacity,
    minSize,
    maxSize,
    minSecondarySize,
  });
  const current = useRef({ options, requested, ...bounds });
  const drag = useRef<{
    id: number;
    origin: number;
    point: number;
    last: number;
    node: HTMLElement;
    horizontal: boolean;
    direction: string;
    min: number;
    max: number;
    capacity: number;
  } | null>(null);
  const focus = useRef<{ doc: Document; previous: Element | null } | null>(null);
  useLayoutEffect(() => {
    current.current = { options, requested, ...bounds };
  });
  function direction() {
    return (
      current.current.options.dir ??
      root.current?.ownerDocument.defaultView?.getComputedStyle(root.current).direction ??
      'ltr'
    );
  }
  function change(value: number) {
    const latest = current.current;
    const next = Math.max(latest.min, Math.min(latest.max, value));
    if (next !== latest.requested) {
      if (latest.options.size === undefined) {
        latest.requested = next;
        latest.size = next;
        setLocal(next);
      }
      latest.options.onSizeChange?.(next);
    }
    return next;
  }
  function release() {
    const active = drag.current;
    drag.current = null;
    if (active?.node.hasPointerCapture?.(active.id)) active.node.releasePointerCapture(active.id);
    return active;
  }
  function finish(cancel: boolean, restoreFocus = true) {
    const active = release();
    if (!active) return;
    if (restoreFocus)
      focus.current = {
        doc: active.node.ownerDocument,
        previous: active.node.ownerDocument.activeElement,
      };
    setResizing(false);
    const next = cancel ? change(active.origin) : active.last;
    current.current.options.onResizeEnd?.(next, cancel ? 'cancel' : 'commit');
  }
  useLayoutEffect(() => {
    if (requested !== bounds.size) change(bounds.size);
  }, [requested, bounds.min, bounds.max]);
  useLayoutEffect(() => {
    const active = drag.current;
    if (
      active &&
      (disabled ||
        !active.node.isConnected ||
        horizontal !== active.horizontal ||
        direction() !== active.direction ||
        capacity !== active.capacity ||
        bounds.min !== active.min ||
        bounds.max !== active.max)
    )
      finish(true);
    const pending = focus.current;
    focus.current = null;
    if (
      !disabled &&
      pending &&
      (pending.doc.activeElement === pending.previous ||
        pending.doc.activeElement === pending.doc.body)
    ) {
      separator.current?.focus({ preventScroll: true });
    }
  });
  useLayoutEffect(
    () => () => {
      release();
      focus.current = null;
    },
    [],
  );
  function down(event: PointerEvent<HTMLElement>) {
    if (
      event.defaultPrevented ||
      disabled ||
      bounds.min === bounds.max ||
      event.button !== 0 ||
      event.isPrimary === false ||
      drag.current
    )
      return;
    const point = horizontal ? event.clientX : event.clientY;
    if (!Number.isFinite(point)) return;
    event.preventDefault();
    const active = {
      id: event.pointerId,
      origin: current.current.size,
      last: current.current.size,
      point,
      node: event.currentTarget,
      horizontal,
      direction: direction(),
      min: bounds.min,
      max: bounds.max,
      capacity,
    };
    drag.current = active;
    setResizing(true);
    event.currentTarget.focus({ preventScroll: true });
    if (drag.current === active) event.currentTarget.setPointerCapture?.(event.pointerId);
  }
  function move(event: PointerEvent<HTMLElement>) {
    const active = drag.current;
    if (!active || event.pointerId !== active.id || event.defaultPrevented) return;
    const point = active.horizontal ? event.clientX : event.clientY;
    if (!Number.isFinite(point)) return;
    const factor = active.horizontal && active.direction === 'rtl' ? -1 : 1;
    const next = Math.max(
      current.current.min,
      Math.min(current.current.max, active.origin + (point - active.point) * factor),
    );
    if (next !== active.last) {
      active.last = next;
      change(next);
    }
  }
  function keydown(event: KeyboardEvent<HTMLElement>) {
    if (
      event.defaultPrevented ||
      event.nativeEvent.isComposing ||
      disabled ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.target !== event.currentTarget
    )
      return;
    if (drag.current) {
      if (event.key === 'Escape' || event.key === 'Tab') {
        if (event.key === 'Escape') event.preventDefault();
        finish(true, event.key !== 'Tab');
      }
      return;
    }
    const negative = horizontal ? 'ArrowLeft' : 'ArrowUp';
    const positive = horizontal ? 'ArrowRight' : 'ArrowDown';
    let next: number;
    if (event.key === 'Home') next = bounds.min;
    else if (event.key === 'End') next = bounds.max;
    else if (event.key === negative || event.key === positive) {
      const factor = horizontal && direction() === 'rtl' ? -1 : 1;
      next = current.current.size + (event.key === negative ? -step : step) * factor;
    } else return;
    event.preventDefault();
    next = Math.max(bounds.min, Math.min(bounds.max, next));
    if (next !== current.current.size) {
      change(next);
      current.current.options.onResizeEnd?.(next, 'commit');
    }
  }
  return {
    id,
    root,
    separator,
    bounds,
    resizing,
    dir,
    horizontal,
    orientation,
    disabled,
    drag,
    finish,
    keydown,
    down,
    move,
  };
}
