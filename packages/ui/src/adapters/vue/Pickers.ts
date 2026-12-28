import { DnIcon } from './Icon.ts';
import { mergeSlotClasses } from '@dreadnought/ui';
import { pickerEmits, treePickerEmits } from '@dreadnought/vue/unstyled';
import { type PropType, defineComponent, h } from 'vue';
import { treeFieldPresentation } from '@dreadnought/ui';
import { treeSelectProps, TreeSelectAdapter } from '@dreadnought/vue/unstyled';
export const DnTreeSelect = defineComponent({
  methods: {
    getControl(): HTMLButtonElement | null {
      const adapter = this.$refs.adapter as { getControl(): HTMLButtonElement | null } | undefined;
      return adapter?.getControl() ?? null;
    },
  },
  props: {
    ...treeSelectProps,
    slotClassNames: Object as PropType<Partial<Record<keyof typeof treeFieldPresentation, string>>>,
  },
  emits: treePickerEmits,
  setup(props, { emit }) {
    return () => {
      const { slotClassNames, ...adapterProps } = props;
      const classes = mergeSlotClasses(treeFieldPresentation, slotClassNames);
      return h(TreeSelectAdapter, {
        ref: 'adapter',
        ...adapterProps,
        classes,
        onExpandedKeysChange: (v: string[]) => emit('expandedKeysChange', v),
        onOpenChange: (v: boolean) => emit('openChange', v),
        'onUpdate:modelValue': (v: string[]) => emit('update:modelValue', v),
      });
    };
  },
});
import { cascadeFieldPresentation } from '@dreadnought/ui';
import { cascaderProps, CascaderAdapter } from '@dreadnought/vue/unstyled';
export const DnCascader = defineComponent({
  props: cascaderProps,
  emits: pickerEmits,
  setup(props, { emit }) {
    return () =>
      h(
        CascaderAdapter,
        {
          ...props,
          classes: cascadeFieldPresentation,
          onOpenChange: (v: boolean) => emit('openChange', v),
          'onUpdate:modelValue': (v: string[]) => emit('update:modelValue', v),
        },
        {
          indicator: () => h(DnIcon, { name: 'down' }),
          clear: () => h(DnIcon, { name: 'close' }),
          next: () => h(DnIcon, { name: 'right' }),
          mark: ({ selected }: { selected: boolean }) =>
            h(
              'span',
              {
                'aria-hidden': true,
                'data-slot': 'option-check',
                class: cascadeFieldPresentation.mark,
              },
              selected ? [h(DnIcon, { name: 'check' })] : [],
            ),
        },
      );
  },
});
