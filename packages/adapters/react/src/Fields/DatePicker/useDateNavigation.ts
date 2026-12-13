import { useRef, type RefObject } from 'react';
import {
  searchCalendarDate,
  parseCalendarDate,
  type CalendarDate,
  type CalendarConstraints,
  type CalendarNavigation,
} from '@dreadnought/core';
import {
  clampDatePickerMonth,
  firstDatePickerDay,
  type DatePickerModel,
} from './datePickerState.ts';

interface NavigationOptions {
  current: RefObject<DatePickerModel>;
  mounted: RefObject<boolean>;
  disabled: boolean | undefined;
  limits: CalendarConstraints;
  weekStartsOn: number;
  from: CalendarDate | undefined;
  update: (patch: Partial<DatePickerModel>) => void;
}

export function useDateNavigation({
  current,
  mounted,
  disabled,
  limits,
  weekStartsOn,
  from,
  update,
}: NavigationOptions) {
  const navigation = useRef<{
    iterator: Generator<void, CalendarDate>;
    timer?: ReturnType<typeof setTimeout>;
  } | null>(null);
  function stopNavigation() {
    if (navigation.current?.timer !== undefined) clearTimeout(navigation.current.timer);
    navigation.current = null;
  }
  function setMonth(date: CalendarDate) {
    if (!mounted.current || disabled) return;
    const month = clampDatePickerMonth(date, limits);
    const preferred = current.current.activeDate ?? month;
    const candidate = `${month.slice(0, 7)}-${preferred.slice(8)}`;
    update({
      month,
      activeDate: firstDatePickerDay(
        month,
        parseCalendarDate(candidate) ? candidate : month,
        limits,
        weekStartsOn,
        from,
      ),
    });
  }
  function move(action: CalendarNavigation) {
    stopNavigation();
    if (disabled || current.current.activeDate === null) return;
    const pending = {
      iterator: searchCalendarDate(
        current.current.activeDate,
        action,
        limits,
        weekStartsOn,
        current.current.range.start ?? undefined,
      ),
      timer: undefined as ReturnType<typeof setTimeout> | undefined,
    };
    navigation.current = pending;
    function resume() {
      if (!mounted.current || navigation.current !== pending) return;
      for (let index = 0; index < 512; index++) {
        const step = pending.iterator.next();
        if (step.done) {
          update({ activeDate: step.value, month: `${step.value.slice(0, 7)}-01` });
          return;
        }
      }
      pending.timer = setTimeout(resume, 0);
    }
    resume();
  }
  return { stopNavigation, move, setMonth };
}
