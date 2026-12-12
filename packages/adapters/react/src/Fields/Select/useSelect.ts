import { useImperativeHandle, useMemo } from 'react';
import type { ChangeEvent, FocusEvent, MouseEvent } from 'react';
import type { SelectAdapterProps } from './SelectAdapter.types.ts';
import { getSelectKeyDown } from './getSelectKeyDown.ts';
import { useSelectController } from './useSelectController.ts';
import { useSelectForm } from './useSelectForm.ts';

export function useSelect(props: SelectAdapterProps) {
  const controller = useSelectController(props);
  const { select } = controller;
  const {
    id,
    root,
    control,
    popup,
    state,
    searchable,
    open,
    activeValue,
    optionId,
    query,
    virtual,
    choose,
  } = select;
  const onKeyDown = getSelectKeyDown(props, controller);
  const { nativeOptions, nativeProps, handleControlInvalid } = useSelectForm(props, controller);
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
    onKeyDown,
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
    onKeyDown,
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
