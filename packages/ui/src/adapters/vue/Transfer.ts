import { transferEmits } from '@dreadnought/vue/unstyled';
import { defineComponent, h } from 'vue';
import { transferPresentation } from '@dreadnought/ui';
import { transferProps, TransferAdapter } from '@dreadnought/vue/unstyled';
export const DnTransfer = defineComponent({
  props: transferProps,
  emits: transferEmits,
  setup(props, { emit }) {
    return () =>
      h(TransferAdapter, {
        ...props,
        classes: transferPresentation,
        'onUpdate:modelValue': (v: string[]) => emit('update:modelValue', v),
      });
  },
});
