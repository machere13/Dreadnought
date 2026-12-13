import { useEffect, useId, useImperativeHandle, useRef } from 'react';
import type { FocusEvent, KeyboardEvent } from 'react';
import { useAnchoredPopover } from '../../shared/useAnchoredPopover.ts';
import { usePickerForm } from '../../shared/usePickerForm.ts';
import { datePickerText } from './datePickerState.ts';
import type { DatePickerAdapterProps, UseDatePickerResult } from './datePicker.types.ts';
import type { CalendarDate } from '@dreadnought/core';

export function useDatePickerField(
  picker: UseDatePickerResult,
  visible: boolean,
  {
    id,
    ref,
    placement = 'bottomLeft',
    onKeyDown,
    form,
  }: Pick<DatePickerAdapterProps, 'id' | 'ref' | 'placement' | 'onKeyDown' | 'form'>,
) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const popupId = `${fieldId}-calendar`;
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const initiator = useRef<HTMLElement | null>(null);
  const focusRequested = useRef(false);
  const current = useRef(picker);
  current.current = picker;
  useImperativeHandle(ref, () => input.current!);
  useAnchoredPopover(picker.open && visible, root, popup, root.current, false, {
    placement,
    autoAdjustOverflow: true,
    pointAtCenter: false,
    arrow: false,
  });
  const text = datePickerText(picker.value);
  function openCalendar(target: HTMLElement) {
    initiator.current = target;
    focusRequested.current = true;
    picker.setOpen(!picker.open);
  }
  function cancel() {
    picker.cancel();
    initiator.current?.focus({ preventScroll: true });
  }
  function choose(date: CalendarDate) {
    if (picker.readOnly) return;
    focusRequested.current = true;
    picker.choose(date);
    if (picker.mode === 'single' || picker.range.start !== null) {
      initiator.current?.focus({ preventScroll: true });
    }
  }
  function keyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.nativeEvent.isComposing || picker.disabled) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      cancel();
      return;
    }
    if (event.key === 'ArrowDown' && event.altKey) {
      event.preventDefault();
      openCalendar(event.currentTarget);
      return;
    }
    if (event.key === 'Enter' && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      picker.confirm();
    }
  }
  function blur(event: FocusEvent<HTMLDivElement>) {
    if (event.defaultPrevented || root.current?.contains(event.relatedTarget as Node | null))
      return;
    queueMicrotask(() => {
      const node = root.current;
      if (!node || node.contains(node.ownerDocument.activeElement)) return;
      current.current.confirm();
      current.current.setOpen(false);
    });
  }
  usePickerForm(input, root, {
    form,
    isDirty: () => picker.draft.some((draft, index) => draft !== text[index]),
    confirm: picker.confirm,
    reset: picker.reset,
  });
  useEffect(() => {
    if (!picker.open) return;
    const doc = root.current?.ownerDocument;
    const outside = (event: PointerEvent) => {
      if (root.current?.contains(event.target as Node)) return;
      current.current.confirm();
      current.current.setOpen(false);
    };
    doc?.addEventListener('pointerdown', outside);
    return () => doc?.removeEventListener('pointerdown', outside);
  }, [picker.open]);

  return {
    fieldId,
    popupId,
    root,
    input,
    popup,
    focusRequested,
    text,
    openCalendar,
    cancel,
    choose,
    keyDown,
    blur,
  };
}
