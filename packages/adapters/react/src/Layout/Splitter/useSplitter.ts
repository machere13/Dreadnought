import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent, FocusEvent } from 'react';
import { getResizeState } from '@dreadnought/core';
import type {
  SplitterElementProps,
  UseSplitterOptions,
  UseSplitterResult,
} from './splitter.types.ts';
import { splitterRef } from './splitterRef.ts';
import { useSplitterMeasure } from './useSplitterMeasure.ts';

export function useSplitter(options: UseSplitterOptions = {}): UseSplitterResult {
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
  function getRootProps(props: SplitterElementProps = {}) {
    return {
      ...props,
      ref: splitterRef(props.ref, root),
      dir: dir ?? props.dir,
      'data-ui': 'splitter',
      'data-orientation': orientation,
      'data-resizing': resizing ? '' : undefined,
      style: {
        ...props.style,
        display: 'flex',
        flexDirection: horizontal ? ('row' as const) : ('column' as const),
        gap: 0,
        minWidth: 0,
        minHeight: 0,
      },
    };
  }
  function getPrimaryProps(props: SplitterElementProps = {}) {
    return {
      ...props,
      id: `${id}-primary`,
      ref: splitterRef(props.ref),
      style: {
        overflow: 'auto',
        ...props.style,
        flex: `0 0 ${bounds.size}px`,
        boxSizing: 'border-box' as const,
        minWidth: 0,
        minHeight: 0,
      },
    };
  }
  function getSecondaryProps(props: SplitterElementProps = {}) {
    return {
      ...props,
      ref: splitterRef(props.ref),
      style: {
        overflow: 'auto',
        ...props.style,
        flex: '1 1 0',
        boxSizing: 'border-box' as const,
        minWidth: 0,
        minHeight: 0,
      },
    };
  }
  function getSeparatorProps(props: SplitterElementProps = {}) {
    return {
      ...props,
      ref: splitterRef(props.ref, separator),
      role: 'separator',
      tabIndex: disabled || bounds.min === bounds.max ? -1 : (props.tabIndex ?? 0),
      'aria-label':
        props['aria-label'] ?? (props['aria-labelledby'] ? undefined : 'Изменить размер панели'),
      'aria-controls': `${id}-primary`,
      'aria-orientation': horizontal ? ('vertical' as const) : ('horizontal' as const),
      'aria-valuenow': bounds.size,
      'aria-valuemin': bounds.min,
      'aria-valuemax': bounds.max,
      'aria-disabled': disabled || bounds.min === bounds.max || undefined,
      style: {
        flex: '0 0 auto',
        minWidth: horizontal ? 8 : 0,
        minHeight: horizontal ? 0 : 8,
        cursor:
          disabled || bounds.min === bounds.max
            ? 'default'
            : horizontal
              ? 'col-resize'
              : 'row-resize',
        ...props.style,
        touchAction: 'none',
      },
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        props.onKeyDown?.(event);
        keydown(event);
      },
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        props.onPointerDown?.(event);
        down(event);
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        props.onPointerMove?.(event);
        move(event);
      },
      onPointerUp: (event: PointerEvent<HTMLElement>) => {
        props.onPointerUp?.(event);
        if (event.pointerId !== drag.current?.id) return;
        if (event.defaultPrevented) finish(true);
        else {
          move(event);
          finish(false);
        }
      },
      onPointerCancel: (event: PointerEvent<HTMLElement>) => {
        props.onPointerCancel?.(event);
        if (event.pointerId === drag.current?.id) finish(true);
      },
      onLostPointerCapture: (event: PointerEvent<HTMLElement>) => {
        props.onLostPointerCapture?.(event);
        if (event.pointerId === drag.current?.id) finish(true);
      },
      onBlur: (event: FocusEvent<HTMLElement>) => {
        props.onBlur?.(event);
        if (!event.defaultPrevented) finish(true, false);
      },
    };
  }
  return {
    ...bounds,
    resizing,
    cancel: () => finish(true),
    getRootProps,
    getPrimaryProps,
    getSecondaryProps,
    getSeparatorProps,
  };
}
