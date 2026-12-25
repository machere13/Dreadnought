import { getCheckableState } from '@dreadnought/core';
import { computed, ref, toValue, type MaybeRefOrGetter } from 'vue';

export interface SwitchOptions {
  modelValue?: boolean;
  defaultChecked?: boolean;
  loading?: boolean;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
}

export function useSwitch(
  options: MaybeRefOrGetter<SwitchOptions>,
  request?: (checked: boolean) => void,
) {
  const initial = toValue(options).defaultChecked ?? false;
  const stored = ref(initial);
  const state = computed(() => {
    const props = toValue(options);
    return getCheckableState({ ...props, checked: props.modelValue ?? stored.value });
  });
  function change(checked: boolean) {
    const { loading, modelValue } = toValue(options);
    if (loading || state.value.disabled || state.value.checked === checked) return;
    if (modelValue === undefined) stored.value = checked;
    request?.(checked);
  }
  function reset() {
    stored.value = initial;
  }
  return { state, change, reset };
}
