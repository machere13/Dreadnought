import type { KeyboardEvent, PointerEvent, FocusEvent } from 'react';
import type {
  SplitterElementProps,
  UseSplitterOptions,
  UseSplitterResult,
} from './splitter.types.ts';
import { splitterRef } from './splitterRef.ts';
import { useSplitterResize } from './useSplitterResize.ts';

export function useSplitter(options: UseSplitterOptions = {}): UseSplitterResult {
  const {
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
  } = useSplitterResize(options);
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
