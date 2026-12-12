import { useEffect, useMemo } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type { SelectAdapterProps } from './SelectAdapter.types.ts';
import type { SelectController } from './useSelectController.ts';

export function useSelectForm(props: SelectAdapterProps, { select, value }: SelectController) {
  const { name, multiple, disabled, required, slotProps = {} } = props;
  const { native, state, setActive, close, setValidationInvalid } = select;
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

  const nativeOptions = useMemo(() => {
    const known = new Set(select.state.options.map((option) => option.value));
    const selected = new Set(select.state.values);
    return {
      selected: select.state.options.filter((option) => selected.has(option.value)),
      additional: select.state.selectedOptions.filter((option) => !known.has(option.value)),
    };
  }, [select.state.options, select.state.values, select.state.selectedOptions]);

  function handleControlInvalid(event: FormEvent<HTMLInputElement>) {
    props.onInvalid?.(event);
    slotProps.control?.onInvalid?.(event);
    select.setValidationInvalid(true);
    if (!event.defaultPrevented) {
      event.currentTarget.focus();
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
  return { nativeOptions, nativeProps, handleControlInvalid };
}
