import { pickerEmits, treePickerEmits } from '@dreadnought/vue/unstyled';
import { defineComponent, h } from 'vue';
import { treeFieldPresentation } from '@dreadnought/ui';
import { treeSelectProps, TreeSelectAdapter } from '@dreadnought/vue/unstyled';
export const DnTreeSelect = defineComponent({
  props: treeSelectProps,
  emits: treePickerEmits,
  setup(props, { emit }) {
    return () =>
      h(TreeSelectAdapter, {
        ...props,
        classes: treeFieldPresentation,
        onExpandedKeysChange: (v: string[]) => emit('expandedKeysChange', v),
        onOpenChange: (v: boolean) => emit('openChange', v),
        'onUpdate:modelValue': (v: string[]) => emit('update:modelValue', v),
      });
  },
});
import { cascadeFieldPresentation } from '@dreadnought/ui';
import { cascaderProps, CascaderAdapter } from '@dreadnought/vue/unstyled';
export const DnCascader = defineComponent({
  props: cascaderProps,
  emits: pickerEmits,
  setup(props, { emit }) {
    return () =>
      h(CascaderAdapter, {
        ...props,
        classes: cascadeFieldPresentation,
        onOpenChange: (v: boolean) => emit('openChange', v),
        'onUpdate:modelValue': (v: string[]) => emit('update:modelValue', v),
      });
  },
});
