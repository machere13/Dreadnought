import { getComboboxKeyAction, getNextEnabledValue, getTypeaheadValue } from '@dreadnought/core';
import type { KeyboardEvent } from 'react';
import type { SelectAdapterProps } from './SelectAdapter.types.ts';
import type { SelectController } from './useSelectController.ts';

export function getSelectKeyDown(
  props: SelectAdapterProps,
  { select, typeahead }: SelectController,
) {
  const { open, searchable, state, activeValue, setActive, setExpanded, remove, choose, close } =
    select;
  return function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    props.onKeyDown?.(event);
    props.slotProps?.control?.onKeyDown?.(event);
    if (event.defaultPrevented || event.nativeEvent.isComposing || props.disabled) {
      return;
    }
    const action = getComboboxKeyAction(event.key, {
      open,
      searchable,
      removeOnBackspace:
        props.multiple &&
        state.values.length > 0 &&
        event.currentTarget.value === '' &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey,
    });
    if (!action) {
      if (
        open &&
        !searchable &&
        event.key.length === 1 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey
      ) {
        const now = Date.now();
        const letter = event.key.toLowerCase();
        const previous = now - typeahead.current.time > 500 ? '' : typeahead.current.query;
        const query = previous === letter ? letter : previous + letter;
        typeahead.current = { query, time: now };
        const next = getTypeaheadValue(
          state.filteredOptions.map((option) => ({ ...option, text: option.label })),
          activeValue ?? '',
          query,
          { includeCurrent: query.length > 1 },
        );
        if (next !== undefined) {
          event.preventDefault();
          setActive(next);
        }
      }
      return;
    }
    typeahead.current.query = '';
    if (action.preventDefault) {
      event.preventDefault();
    }
    if (action.type === 'remove-last') {
      remove(state.values[state.values.length - 1]!);
      return;
    }
    if (action.type === 'close') {
      close();
      return;
    }
    if (action.type === 'open') {
      setExpanded(true);
      return;
    }
    if (action.type === 'select') {
      if (activeValue) {
        choose(activeValue);
      }
      return;
    }
    const direction = action.direction;
    if (!open) {
      setExpanded(true);
      setActive(
        getNextEnabledValue(
          state.filteredOptions,
          '',
          direction === 'previous' ? 'last' : 'first',
        ) ?? '',
      );
    } else {
      setActive(
        getNextEnabledValue(state.filteredOptions, activeValue ?? '', direction, { loop: false }) ??
          '',
      );
    }
  };
}
