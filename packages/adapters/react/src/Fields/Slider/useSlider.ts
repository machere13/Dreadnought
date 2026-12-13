import type { ComponentPropsWithRef, ComponentPropsWithoutRef, CSSProperties } from 'react';
import { useSliderController } from './useSliderController.ts';
import { getSliderThumbs } from './getSliderThumbs.ts';
import type {
  SliderRange,
  UseRangeSliderOptions,
  UseSingleSliderOptions,
  UseSliderOptions,
} from './slider.types.ts';

type SliderResult<T> = Omit<ReturnType<typeof useSliderImplementation>, 'value'> & { value: T };

export function useSlider(options: UseRangeSliderOptions): SliderResult<SliderRange>;
export function useSlider(options?: UseSingleSliderOptions): SliderResult<number>;
export function useSlider(options: UseSliderOptions): SliderResult<number | SliderRange>;
export function useSlider(options: UseSliderOptions = {}): SliderResult<number | SliderRange> {
  return useSliderImplementation(options);
}

function useSliderImplementation(options: UseSliderOptions) {
  const controller = useSliderController(options);
  const thumbs = getSliderThumbs(controller);
  const {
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
    rootRef,
    railRef,
    activePointer,
    nearestThumb,
    candidate,
    className,
    style,
    start,
    progress,
    value,
    marks,
  } = controller;
  const rootProps: ComponentPropsWithRef<'div'> & {
    'data-ui': string;
    'data-disabled': string | undefined;
    'data-orientation': string;
  } = {
    ...slotProps.root,
    ref: rootRef,
    className: [className, slotProps.root?.className].filter(Boolean).join(' '),
    style: {
      ...slotProps.root?.style,
      ...style,
      '--dreadnought-slider-progress': `${progress * 100}%`,
      '--dreadnought-slider-start': `${start * 100}%`,
    } as CSSProperties,
    'data-ui': 'slider',
    'data-disabled': disabled ? '' : undefined,
    'data-orientation': orientation,
    onPointerDown: (event) => {
      slotProps.root?.onPointerDown?.(event);
      if (
        isDisabled() ||
        event.defaultPrevented ||
        event.button !== 0 ||
        !event.isPrimary ||
        activePointer.current !== null
      ) {
        return;
      }
      const next = candidate(event);
      if (next === undefined) {
        return;
      }
      const pressed = thumbs.findIndex((thumb) =>
        thumb.thumbRef.current?.contains(event.target as Node),
      );
      const index = pressed >= 0 ? (pressed as 0 | 1) : nearestThumb(next);
      event.preventDefault();
      request(next, index);
      const node = thumbs[index].thumbRef.current;
      node?.focus({ preventScroll: true });
      lastActive.current = index;
      activePointer.current = { id: event.pointerId, index, node };
      node?.setPointerCapture?.(event.pointerId);
    },
    onPointerMove: (event) => {
      slotProps.root?.onPointerMove?.(event);
      const pointer = activePointer.current;
      if (!pointer || pointer.id !== event.pointerId) {
        return;
      }
      if (isDisabled()) {
        stop();
        return;
      }
      const next = candidate(event);
      if (!event.defaultPrevented && next !== undefined) {
        request(next, pointer.index);
      }
    },
    onPointerUp: (event) => {
      slotProps.root?.onPointerUp?.(event);
      if (activePointer.current?.id === event.pointerId) {
        stop();
      }
    },
    onPointerCancel: (event) => {
      slotProps.root?.onPointerCancel?.(event);
      if (activePointer.current?.id === event.pointerId) {
        stop();
      }
    },
    onLostPointerCapture: (event) => {
      slotProps.root?.onLostPointerCapture?.(event);
      if (activePointer.current?.id === event.pointerId) {
        stop();
      }
    },
    onBlur: (event) => {
      slotProps.root?.onBlur?.(event);
      stop();
    },
  };
  const markBindings = points
    .filter((point) => point >= min && point <= max)
    .map((point) => {
      const markProps: ComponentPropsWithoutRef<'button'> & {
        'data-slot': string;
        'data-active': string | undefined;
      } = {
        ...slotProps.mark,
        id: slotProps.mark?.id ? `${slotProps.mark.id}-${point}` : undefined,
        type: 'button',
        tabIndex: -1,
        disabled,
        'data-slot': 'mark',
        'data-active':
          point >= (range ? values[0] : first) && point <= values[values.length - 1]
            ? ''
            : undefined,
        style: {
          ...slotProps.mark?.style,
          '--dreadnought-slider-mark-progress': `${position(point) * 100}%`,
        } as CSSProperties,
        onPointerDown: (event) => {
          slotProps.mark?.onPointerDown?.(event);
          event.stopPropagation();
        },
        onClick: (event) => {
          slotProps.mark?.onClick?.(event);
          if (event.defaultPrevented || isDisabled()) {
            return;
          }
          stop();
          const index = nearestThumb(point);
          request(point, index);
          thumbs[index].thumbRef.current?.focus({ preventScroll: true });
          lastActive.current = index;
        },
      };
      return { value: point, label: marks[point], markProps };
    });
  return {
    value,
    min: first,
    max: last,
    progress,
    start,
    disabled,
    rootRef,
    railRef,
    thumbRef,
    fieldRef,
    rootProps,
    marks: markBindings,
    thumbs,
  };
}
