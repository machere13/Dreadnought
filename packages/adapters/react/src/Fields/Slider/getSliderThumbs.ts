import type {
  ComponentPropsWithRef,
  ComponentPropsWithoutRef,
  CSSProperties,
  KeyboardEvent,
} from 'react';
import { getNavigationDirection, getNextEnabledValue } from '@dreadnought/core';
import type { useSliderController } from './useSliderController.ts';

export function getSliderThumbs({
  values,
  slotProps,
  range,
  orientation,
  first,
  last,
  disabled,
  points,
  min,
  max,
  position,
  isDisabled,
  request,
  lastActive,
  stop,
  thumbRef,
  fieldRef,
  props,
  step,
  upperThumbRef,
  upperFieldRef,
  name,
  form,
  ownDisabled,
  currentValue,
}: ReturnType<typeof useSliderController>) {
  return values.map((current, number) => {
    const index = number as 0 | 1;
    const ref = index === 0 ? thumbRef : upperThumbRef;
    const thumbSlot = (
      Array.isArray(slotProps.thumb) ? slotProps.thumb[index] : slotProps.thumb
    ) as ComponentPropsWithoutRef<'div'> | undefined;
    const fieldSlot = (
      Array.isArray(slotProps.field) ? slotProps.field[index] : slotProps.field
    ) as ComponentPropsWithoutRef<'input'> | undefined;
    const thumbId = thumbSlot?.id ?? props.id;
    const fieldId = fieldSlot?.id;
    const thumbProps: ComponentPropsWithRef<'div'> & { 'data-slot': string; 'data-index': number } =
      {
        ...props,
        ...thumbSlot,
        ref,
        id:
          index === 1 && thumbId && !(Array.isArray(slotProps.thumb) && thumbSlot?.id)
            ? `${thumbId}-end`
            : thumbId,
        style: {
          ...thumbSlot?.style,
          '--dreadnought-slider-thumb-progress': `${position(current) * 100}%`,
        } as CSSProperties,
        role: 'slider',
        'data-slot': 'thumb',
        'data-index': index,
        'aria-orientation': orientation,
        'aria-valuemin': range && index === 1 ? values[0] : first,
        'aria-valuemax': range && index === 0 ? values[1] : last,
        'aria-valuenow': current,
        'aria-disabled': disabled,
        tabIndex: disabled ? -1 : 0,
        onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
          props.onKeyDown?.(event);
          thumbSlot?.onKeyDown?.(event);
          if (
            isDisabled() ||
            event.defaultPrevented ||
            event.nativeEvent.isComposing ||
            event.ctrlKey ||
            event.altKey ||
            event.metaKey ||
            event.shiftKey
          ) {
            return;
          }
          const direction =
            getNavigationDirection(event.key, { orientation }) ??
            (orientation === 'horizontal'
              ? getNavigationDirection(event.key, { homeEnd: false })
              : undefined);
          if (!direction) {
            return;
          }
          event.preventDefault();
          const value = currentValue();
          const current = typeof value === 'number' ? value : value[index];
          const increase = event.key === 'ArrowRight' || event.key === 'ArrowUp';
          const next =
            step === null
              ? Number(
                  getNextEnabledValue(
                    points
                      .filter((point) => point >= min && point <= max)
                      .map((point) => ({ value: String(point) })),
                    String(current),
                    direction === 'first' || direction === 'last'
                      ? direction
                      : increase
                        ? 'next'
                        : 'previous',
                    { loop: false },
                  ),
                )
              : direction === 'first'
                ? first
                : direction === 'last'
                  ? last
                  : current + (increase ? step : -step);
          request(next, index);
        },
        onPointerDown: (event) => {
          props.onPointerDown?.(event);
          thumbSlot?.onPointerDown?.(event);
        },
        onPointerMove: (event) => {
          props.onPointerMove?.(event);
          thumbSlot?.onPointerMove?.(event);
        },
        onPointerUp: (event) => {
          props.onPointerUp?.(event);
          thumbSlot?.onPointerUp?.(event);
        },
        onPointerCancel: (event) => {
          props.onPointerCancel?.(event);
          thumbSlot?.onPointerCancel?.(event);
        },
        onLostPointerCapture: (event) => {
          props.onLostPointerCapture?.(event);
          thumbSlot?.onLostPointerCapture?.(event);
        },
        onPointerEnter: (event) => {
          props.onPointerEnter?.(event);
          thumbSlot?.onPointerEnter?.(event);
        },
        onPointerLeave: (event) => {
          props.onPointerLeave?.(event);
          thumbSlot?.onPointerLeave?.(event);
        },
        onFocus: (event) => {
          lastActive.current = index;
          props.onFocus?.(event);
          thumbSlot?.onFocus?.(event);
        },
        onBlur: (event) => {
          props.onBlur?.(event);
          thumbSlot?.onBlur?.(event);
          stop();
        },
      };
    const fieldProps: ComponentPropsWithRef<'input'> = {
      ...fieldSlot,
      ref: index === 0 ? fieldRef : upperFieldRef,
      id: index === 1 && fieldId && !Array.isArray(slotProps.field) ? `${fieldId}-end` : fieldId,
      type: 'hidden',
      name,
      form,
      value: current,
      disabled: ownDisabled,
    };
    return { value: current, progress: position(current), thumbRef: ref, thumbProps, fieldProps };
  });
}
