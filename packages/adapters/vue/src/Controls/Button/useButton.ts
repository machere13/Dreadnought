import { getButtonState, type ButtonCoreOptions } from '@dreadnought/core';
import { computed, toValue, type MaybeRefOrGetter } from 'vue';

export function useButton(options: MaybeRefOrGetter<ButtonCoreOptions> = {}) {
  const state = computed(() => getButtonState(toValue(options)));
  function activate(event: MouseEvent) {
    if (!state.value.actionBlocked) return true;
    event.preventDefault();
    event.stopPropagation();
    return false;
  }
  return { state, activate };
}
