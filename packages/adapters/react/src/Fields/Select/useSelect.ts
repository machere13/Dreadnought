import {
  useEffect,
  useImperativeHandle,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  getComboboxKeyAction,
  getDisclosureOpen,
  getNextEnabledValue,
  getSelectState,
  getSelectionValue,
  getTypeaheadValue,
  getVirtualWindow,
} from '@dreadnought/core';
import type { SelectValue, SelectionAction } from '@dreadnought/core';
import type { KeyboardEvent, ChangeEvent, FocusEvent, FormEvent, MouseEvent } from 'react';
import type { SelectAdapterProps } from './SelectAdapter.types.ts';
import { useFieldValue } from '../../shared/useFieldValue.ts';
import { useAnchoredPopover } from '../../shared/useAnchoredPopover.ts';
import { useDismissableLayer } from '../../shared/useDismissableLayer.ts';

const empty: string[] = [];
export function useSelect(props: SelectAdapterProps) {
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
  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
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
  useEffect(() => {
    if (native.current?.validity.valid) {
      setValidationInvalid(false);
    }
  }, [value, props.required, props.disabled, props.multiple, props.options]);
  useEffect(() => {
    const form = native.current?.form;
    let attached = true;
    function reset(event: Event) {
      queueMicrotask(() => {
        if (attached && native.current?.form === form && !event.defaultPrevented) {
          setActive('');
          close();
          setValidationInvalid(false);
        }
      });
    }
    form?.addEventListener('reset', reset);
    return () => {
      attached = false;
      form?.removeEventListener('reset', reset);
    };
  }, [props.form]);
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
    onKeyDown,
  };
  const {
    options,
    value: controlledValue,
    defaultValue,
    onValueChange,
    multiple,
    showSearch,
    virtual: virtualOptions,
    placement,
    autoAdjustOverflow,
    allowClear,
    invalid,
    emptyContent = 'Нет вариантов',
    clearLabel = 'Очистить выбор',
    indicator = '▾',
    clearContent = '×',
    removeLabel = (option) => `Удалить ${option.label}`,
    removeContent = '×',
    maxTagCount,
    maxCount,
    tagRender,
    open: controlledOpen,
    defaultOpen,
    onOpenChange,
    loading = false,
    loadingContent = 'Загрузка…',
    optionRender,
    className,
    style,
    ref,
    name,
    required,
    disabled,
    slotProps = {},
    onKeyDown: consumerKeyDown,
    onClick,
    onBlur,
    ...inputProps
  } = props;
  useImperativeHandle(ref, () => control.current!);
  const display = select.state.selectedOptions.map((option) => option.label).join(', ');
  const visibleTags = select.state.selectedOptions.slice(
    0,
    maxTagCount === undefined || !Number.isFinite(maxTagCount)
      ? undefined
      : Math.max(0, Math.trunc(maxTagCount)),
  );
  const hiddenTagCount = select.state.selectedOptions.length - visibleTags.length;
  const nativeOptions = useMemo(() => {
    const known = new Set(select.state.options.map((option) => option.value));
    const selected = new Set(select.state.values);
    return {
      selected: select.state.options.filter((option) => selected.has(option.value)),
      additional: select.state.selectedOptions.filter((option) => !known.has(option.value)),
    };
  }, [select.state.options, select.state.values, select.state.selectedOptions]);

  function handleRootClick(event: MouseEvent<HTMLDivElement>) {
    slotProps.root?.onClick?.(event);
    if (
      !event.defaultPrevented &&
      event.target !== select.control.current &&
      !select.control.current?.matches(':disabled') &&
      !(event.target as Element).closest('button, [data-slot="popup"]')
    ) {
      select.control.current?.focus();
      select.setExpanded(true);
    }
  }

  function handleRootBlur(event: FocusEvent<HTMLDivElement>) {
    slotProps.root?.onBlur?.(event);
    if (
      !event.defaultPrevented &&
      !event.currentTarget.contains(event.relatedTarget) &&
      !popup.current?.contains(event.relatedTarget)
    ) {
      select.close();
    }
  }

  function handleControlInvalid(event: FormEvent<HTMLInputElement>) {
    props.onInvalid?.(event);
    slotProps.control?.onInvalid?.(event);
    select.setValidationInvalid(true);
    if (!event.defaultPrevented) {
      event.currentTarget.focus();
    }
  }

  function handleControlChange(event: ChangeEvent<HTMLInputElement>) {
    slotProps.control?.onChange?.(event);
    if (!event.defaultPrevented && searchable) {
      select.setQuery(event.currentTarget.value);
      select.setActive('');
      select.setExpanded(true);
    }
  }

  function handleControlClick(event: MouseEvent<HTMLInputElement>) {
    onClick?.(event);
    slotProps.control?.onClick?.(event);
    if (!event.defaultPrevented) {
      select.setExpanded(true);
    }
  }

  function handleControlBlur(event: FocusEvent<HTMLInputElement>) {
    onBlur?.(event);
    slotProps.control?.onBlur?.(event);
  }

  function handleClearClick(event: MouseEvent<HTMLButtonElement>) {
    slotProps.clear?.onClick?.(event);
    if (!event.defaultPrevented) {
      select.clear();
    }
  }

  function handleNativeChange(event: ChangeEvent<HTMLSelectElement>) {
    select.setValue(
      multiple
        ? Array.from(event.currentTarget.selectedOptions, (option) => option.value)
        : event.currentTarget.value || null,
    );
  }

  function handleNativeInvalid(event: FormEvent<HTMLSelectElement>) {
    event.preventDefault();
    event.stopPropagation();
    const control = select.control.current;
    if (control) {
      control.dispatchEvent(
        new control.ownerDocument.defaultView!.Event('invalid', { cancelable: true }),
      );
    }
  }

  function handlePopupMouseDown(event: MouseEvent<HTMLDivElement>) {
    slotProps.popup?.onMouseDown?.(event);
    event.preventDefault();
  }

  const rootProps = {
    ...slotProps.root,
    ref: root,
    'data-ui': 'select',
    'data-disabled': disabled ? '' : undefined,
    'data-invalid': state.invalid ? '' : undefined,
    'data-open': open ? '' : undefined,
    'data-loading': loading ? '' : undefined,
    className: [className, slotProps.root?.className].filter(Boolean).join(' '),
    style: style ?? slotProps.root?.style,
    onClick: handleRootClick,
    onBlur: handleRootBlur,
  };
  const controlProps = {
    ...inputProps,
    ...slotProps.control,
    ref: control,
    type: 'text' as const,
    'data-slot': 'control',
    disabled,
    role: 'combobox',
    readOnly: !searchable,
    autoComplete: 'off',
    'aria-haspopup': 'listbox' as const,
    'aria-expanded': open,
    'aria-controls': `${id}-listbox`,
    'aria-autocomplete': searchable ? ('list' as const) : ('none' as const),
    'aria-activedescendant': open && activeValue ? optionId(activeValue) : undefined,
    'aria-required': required || undefined,
    'aria-invalid': state.invalid || inputProps['aria-invalid'] || undefined,
    value: searchable && open ? query : multiple ? '' : display,
    placeholder:
      multiple && state.values.length > 0
        ? undefined
        : searchable && open && display
          ? display
          : inputProps.placeholder,
    onInvalid: handleControlInvalid,
    onChange: handleControlChange,
    onClick: handleControlClick,
    onBlur: handleControlBlur,
    onKeyDown: select.onKeyDown,
  };
  const nativeProps = {
    ref: native,
    hidden: true,
    'data-slot': 'native',
    name,
    form: props.form,
    disabled,
    required,
    'aria-hidden': true as const,
    tabIndex: -1,
    multiple,
    value: multiple ? [...state.values] : (state.values[0] ?? ''),
    onChange: handleNativeChange,
    onInvalid: handleNativeInvalid,
  };
  const popupProps = {
    ...slotProps.popup,
    ref: popup,
    id: `${id}-listbox`,
    role: 'listbox',
    popover: 'manual' as const,
    hidden: !open,
    'aria-busy': loading || undefined,
    'data-slot': 'popup',
    'data-virtual': virtual.enabled ? '' : undefined,
    'aria-label': slotProps.popup?.['aria-label'] ?? props['aria-label'] ?? 'Варианты',
    'aria-labelledby':
      slotProps.popup?.['aria-labelledby'] ??
      (slotProps.popup?.['aria-label'] ? undefined : props['aria-labelledby']),
    'aria-multiselectable': multiple || undefined,
    onMouseDown: handlePopupMouseDown,
  };
  const optionsByValue = useMemo(
    () => new Map(state.options.map((option) => [option.value, option])),
    [state.options],
  );
  const clearProps = {
    ...slotProps.clear,
    type: 'button' as const,
    'data-slot': 'clear',
    disabled,
    'aria-label': clearLabel,
    onClick: handleClearClick,
  };
  function getOptionProps(value: string, optionProps = slotProps.option) {
    const option = optionsByValue.get(value);
    if (!option) throw new Error('Unknown select option');
    return {
      ...optionProps,
      id: optionId(value),
      'aria-label': option.label,
      role: 'option',
      'aria-selected': state.values.includes(value),
      'aria-disabled': option.disabled || undefined,
      'data-slot': 'option',
      'data-active': value === activeValue ? '' : undefined,
      onClick: (event: MouseEvent<HTMLDivElement>) => {
        optionProps?.onClick?.(event);
        if (!event.defaultPrevented) choose(value);
      },
    };
  }
  return {
    ...select,
    rootProps,
    controlProps,
    nativeProps,
    popupProps,
    clearProps,
    getOptionProps,
    nativeOptions,
    visibleTags,
    hiddenTagCount,
  };
}
export type UseSelectOptions = SelectAdapterProps;
export type UseSelectResult = ReturnType<typeof useSelect>;
