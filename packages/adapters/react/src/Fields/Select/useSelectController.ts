import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  getDisclosureOpen,
  getSelectState,
  getSelectionValue,
  getVirtualWindow,
} from '@dreadnought/core';
import type { SelectValue, SelectionAction } from '@dreadnought/core';
import type { SelectAdapterProps } from './SelectAdapter.types.ts';
import { useFieldValue } from '../../shared/useFieldValue.ts';
import { useAnchoredPopover } from '../../shared/useAnchoredPopover.ts';
import { useDismissableLayer } from '../../shared/useDismissableLayer.ts';

const empty: string[] = [];
export function useSelectController(props: SelectAdapterProps) {
  const search = typeof props.showSearch === 'object' ? props.showSearch : undefined;
  const searchable = Boolean(props.showSearch);
  const searchValue = search?.searchValue;
  const onSearch = search?.onSearch;
  const id = useId();
  const control = useRef<HTMLInputElement>(null);
  const native = useRef<HTMLSelectElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const [expanded, setLocalExpanded] = useState(props.defaultOpen ?? false);
  const [localQuery, setLocalQuery] = useState(search?.defaultSearchValue ?? '');
  const query = searchValue ?? localQuery;
  const [active, setActive] = useState('');
  const typeahead = useRef({ query: '', time: 0 });
  const [validationInvalid, setValidationInvalid] = useState(false);
  const [value, setFieldValue] = useFieldValue<SelectValue>(
    props.value,
    props.defaultValue ?? (props.multiple ? empty : null),
    (next) => {
      if (props.multiple) {
        props.onValueChange?.([...(next as string[])]);
      } else {
        props.onValueChange?.(next as string | null);
      }
    },
    native,
    props.form,
  );
  const pendingValue = useRef(value);
  useLayoutEffect(() => {
    pendingValue.current = value;
  }, [value]);
  function setValue(next: SelectValue) {
    if (props.value === undefined) {
      pendingValue.current = next;
    }
    setFieldValue(next);
  }
  const open = (props.open ?? expanded) && !props.disabled;
  useLayoutEffect(() => {
    if (!open) typeahead.current.query = '';
  }, [open]);
  const current = useRef({ open, query, props, searchValue, onSearch });
  useLayoutEffect(() => {
    current.current = { open, query, props, searchValue, onSearch };
  });
  const state = useMemo(
    () =>
      getSelectState({
        ...props,
        filterOption: search?.filterOption,
        optionFilterProp: search?.optionFilterProp,
        filterSort: search?.filterSort,
        value,
        query: open ? query : '',
        invalid: props.invalid || validationInvalid,
      }),
    [
      props.options,
      props.multiple,
      props.maxCount,
      props.disabled,
      props.required,
      props.invalid,
      validationInvalid,
      value,
      open,
      query,
      search?.filterOption,
      search?.optionFilterProp,
      search?.filterSort,
    ],
  );
  const virtual = useMemo(() => {
    const {
      itemHeight = 40,
      height = 256,
      overscan = 3,
    } = typeof props.virtual === 'object' ? props.virtual : {};
    const settings = { itemHeight, height, overscan };
    const count = state.groups.reduce(
      (total, group) => total + group.options.length + Number(group.label !== undefined),
      0,
    );
    const window = getVirtualWindow({ ...settings, count, scrollTop: 0 });
    return {
      ...settings,
      enabled: props.virtual !== false && window.totalHeight > settings.height,
    };
  }, [props.virtual, state.groups]);
  const activeValue =
    state.filteredOptions.find((option) => option.value === active && !option.disabled)?.value ??
    state.filteredOptions.find((option) => state.values.includes(option.value) && !option.disabled)
      ?.value ??
    state.filteredOptions.find((option) => !option.disabled)?.value;
  const optionId = (v: string) => `${id}-option-${encodeURIComponent(v)}`;

  function setExpanded(next: boolean) {
    const snapshot = current.current;
    next = getDisclosureOpen(snapshot.open, next ? 'open' : 'close', {
      disabled: snapshot.props.disabled || control.current?.matches(':disabled'),
    });
    if (next === snapshot.open) {
      return;
    }
    if (snapshot.props.open === undefined) {
      snapshot.open = next;
      setLocalExpanded(next);
    }
    snapshot.props.onOpenChange?.(next);
  }
  function setQuery(next: string) {
    const snapshot = current.current;
    if (next === snapshot.query) {
      return;
    }
    if (snapshot.searchValue === undefined) {
      snapshot.query = next;
      setLocalQuery(next);
    }
    snapshot.onSearch?.(next);
  }
  function close() {
    typeahead.current.query = '';
    setExpanded(false);
    setQuery('');
  }
  function changeSelection(action: SelectionAction<string>) {
    const currentValue = props.value === undefined ? pendingValue.current : value;
    setValue(
      getSelectionValue(currentValue, action, {
        disabled: props.disabled || control.current?.matches(':disabled'),
        required: props.required,
        maxCount: props.maxCount,
        disabledValues: state.options
          .filter((option) => option.disabled)
          .map((option) => option.value),
      }),
    );
  }
  function choose(v: string) {
    const option = state.options.find((option) => option.value === v);
    if (props.disabled || !option || option.disabled || control.current?.matches(':disabled')) {
      return;
    }
    changeSelection({ type: props.multiple ? 'toggle' : 'select', value: v });
    setValidationInvalid(false);
    if (props.multiple) {
      setActive(v);
      setQuery('');
    } else {
      close();
    }
    control.current?.focus();
  }
  function clear() {
    changeSelection({ type: 'clear' });
    setValidationInvalid(false);
    close();
    control.current?.focus();
  }
  function remove(value: string) {
    changeSelection({ type: 'deselect', value });
    setValidationInvalid(false);
    control.current?.focus();
  }
  useAnchoredPopover(open, root, popup, root.current, true, {
    placement: props.placement ?? 'bottomLeft',
    autoAdjustOverflow: props.autoAdjustOverflow ?? true,
    pointAtCenter: false,
    arrow: false,
  });
  useDismissableLayer({
    open,
    anchor: root,
    popup,
    onDismiss: close,
    dismissOnEscape: false,
    dismissOnFocusOutside: false,
  });
  useEffect(() => {
    if (props.disabled) {
      setLocalExpanded(false);
      setQuery('');
    }
  }, [props.disabled]);
  const select = {
    id,
    control,
    native,
    root,
    popup,
    state,
    virtual,
    open,
    query,
    searchable,
    activeValue,
    optionId,
    choose,
    clear,
    remove,
    close,
    setValue,
    setExpanded,
    setQuery,
    setActive,
    setValidationInvalid,
  };
  return { select, value, typeahead };
}

export type SelectController = ReturnType<typeof useSelectController>;
