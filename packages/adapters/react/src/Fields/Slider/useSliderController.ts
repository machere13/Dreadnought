import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { getSteppedRange, getSteppedValue } from '@dreadnought/core';
import { useFieldValue } from '../../shared/useFieldValue.ts';
import type { SliderRange, UseSliderOptions } from './slider.types.ts';

export function useSliderController(options: UseSliderOptions) {
  const {
    min = 0,
    max = 100,
    step = 1,
    marks = {},
    range = false,
    orientation = 'horizontal',
    value: controlled,
    defaultValue,
    disabled: ownDisabled = false,
    onValueChange,
    name,
    form,
    className,
    style,
    slotProps = {},
    ...props
  } = options;
  const initial = useRef(defaultValue ?? (range ? ([min, max] as const) : min));
  const fieldRef = useRef<HTMLInputElement>(null);
  const upperFieldRef = useRef<HTMLInputElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const upperThumbRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const activePointer = useRef<{ id: number; index: 0 | 1; node: HTMLDivElement | null } | null>(
    null,
  );
  const lastActive = useRef<0 | 1>(0);
  const [inheritedDisabled, setInheritedDisabled] = useState(false);
  const disabled = ownDisabled || inheritedDisabled;
  const [stored, setValue] = useFieldValue<number | readonly [number, number]>(
    controlled,
    initial.current,
    (next) => {
      if (options.range) {
        options.onValueChange?.([...(next as SliderRange)] as SliderRange);
      } else {
        options.onValueChange?.(next as number);
      }
    },
    fieldRef,
    form,
  );
  const points = Object.keys(marks)
    .map(Number)
    .sort((a, b) => a - b);
  const grid = { min, max, step, points };
  const first = getSteppedValue(min, grid);
  const last = getSteppedValue(max, grid);
  const value = range
    ? getSteppedRange(typeof stored === 'number' ? [stored, last] : stored, grid)
    : getSteppedValue(typeof stored === 'number' ? stored : stored[0], grid);
  const pendingValue = useRef(value);
  useLayoutEffect(() => {
    pendingValue.current = value;
  }, [value]);
  function currentValue() {
    return controlled === undefined ? pendingValue.current : value;
  }
  const values = typeof value === 'number' ? [value] : value;
  const scaleMax = step === null ? max : last;
  const position = (value: number) => (scaleMax === min ? 0 : (value - min) / (scaleMax - min));
  const start = range ? position(values[0]) : 0;
  const progress = position(values[values.length - 1]);
  function request(candidate: number, index: 0 | 1) {
    const current = currentValue();
    if (typeof current === 'number') {
      const next = getSteppedValue(candidate, grid);
      if (next !== current) {
        if (controlled === undefined) {
          pendingValue.current = next;
        }
        setValue(next);
      }
    } else {
      const next = getSteppedRange(current, grid, { index, value: candidate });
      if (next[0] !== current[0] || next[1] !== current[1]) {
        if (controlled === undefined) {
          pendingValue.current = next;
        }
        setValue(next);
      }
    }
  }
  function nearestThumb(next: number) {
    if (!range) {
      return 0;
    }
    const current = currentValue();
    const values = typeof current === 'number' ? [current] : current;
    const lowerDistance = Math.abs(next - values[0]);
    const upperDistance = Math.abs(next - values[1]);
    if (lowerDistance !== upperDistance) {
      return lowerDistance < upperDistance ? 0 : 1;
    }
    if (values[0] === values[1] && next !== values[0]) {
      return next > values[0] ? 1 : 0;
    }
    return lastActive.current;
  }
  function isDisabled() {
    return ownDisabled || !!fieldRef.current?.matches(':disabled');
  }
  function stop() {
    const pointer = activePointer.current;
    activePointer.current = null;
    if (pointer?.node?.hasPointerCapture?.(pointer.id)) {
      pointer.node.releasePointerCapture(pointer.id);
    }
  }
  useEffect(() => {
    const field = fieldRef.current;
    if (!field) {
      return;
    }
    function syncDisabled() {
      const next = field!.matches(':disabled');
      setInheritedDisabled(next);
      if (next) {
        stop();
      }
    }
    syncDisabled();
    const observer = new MutationObserver(syncDisabled);
    for (let node = field.parentElement; node; node = node.parentElement) {
      if (node.tagName === 'FIELDSET') {
        observer.observe(node, { attributes: true, attributeFilter: ['disabled'] });
      }
    }
    const document = field.ownerDocument;
    let attached = true;
    function reset(event: Event) {
      if (event.target !== fieldRef.current?.form) {
        return;
      }
      queueMicrotask(() => {
        if (
          attached &&
          event.target === fieldRef.current?.form &&
          controlled === undefined &&
          !event.defaultPrevented
        ) {
          stop();
        }
      });
    }
    document.addEventListener('reset', reset, true);
    return () => {
      attached = false;
      observer.disconnect();
      document.removeEventListener('reset', reset, true);
    };
  });
  useEffect(() => {
    stop();
  }, [range, orientation]);
  useEffect(() => () => stop(), []);
  function candidate(event: PointerEvent<HTMLDivElement>) {
    const rect = railRef.current?.getBoundingClientRect();
    if (!rect || (orientation === 'vertical' ? rect.height : rect.width) <= 0) {
      return undefined;
    }
    const ratio = Math.max(
      0,
      Math.min(
        1,
        orientation === 'vertical'
          ? 1 - (event.clientY - rect.top) / rect.height
          : (event.clientX - rect.left) / rect.width,
      ),
    );
    return min + (scaleMax - min) * ratio;
  }
  return {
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
  };
}
