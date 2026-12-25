import { defineComponent, h, type PropType, type VNode, type SlotsType } from 'vue';
import {
  buttonPresentation,
  loaderPresentation,
  paginationPresentation,
  switchPresentation,
} from '@dreadnought/ui';
import type { PaginationChange } from '@dreadnought/vue/logic';
import {
  ButtonAdapter,
  buttonProps,
  PaginationAdapter,
  paginationProps,
  paginationEmits,
  SwitchAdapter,
  switchProps,
  type PaginationSummary,
} from '@dreadnought/vue/unstyled';

export const DnButton = defineComponent({
  name: 'DnButton',
  slots: Object as SlotsType<{ default: () => VNode[]; icon: () => VNode[] }>,
  props: {
    ...buttonProps,
    variant: {
      type: String as PropType<keyof typeof buttonPresentation.variants>,
      default: 'primary',
    },
    size: { type: String as PropType<keyof typeof buttonPresentation.sizes>, default: 'default' },
  },
  emits: { click: (_event: MouseEvent) => true },
  setup(props, { slots, emit }) {
    return () => {
      const { variant, size, ...button } = props;
      return h(
        ButtonAdapter,
        {
          ...button,
          class: [
            buttonPresentation.root,
            buttonPresentation.variants[variant],
            buttonPresentation.sizes[size],
          ],
          'data-variant': variant,
          'data-size': size,
          onClick: (event: MouseEvent) => emit('click', event),
        },
        slots,
      );
    };
  },
});

export const DnSwitch = defineComponent({
  name: 'DnSwitch',
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  props: switchProps,
  emits: { 'update:modelValue': (_value: boolean) => true },
  setup(props, { slots, emit }) {
    return () =>
      h(
        SwitchAdapter,
        {
          ...props,
          class: switchPresentation.root,
          'onUpdate:modelValue': (value: boolean) => emit('update:modelValue', value),
        },
        {
          ...slots,
          indicator: () =>
            props.loading &&
            h(
              'span',
              { 'data-ui': 'loader', 'data-size': 'small', class: loaderPresentation.root },
              [h('span', { class: loaderPresentation.graphic })],
            ),
        },
      );
  },
});

export const DnPagination = defineComponent({
  name: 'DnPagination',
  props: paginationProps,
  emits: paginationEmits,
  slots: Object as SlotsType<{ summary: PaginationSummary }>,
  setup(props, { slots, emit }) {
    return () =>
      h(
        PaginationAdapter,
        {
          ...props,
          class: paginationPresentation.root,
          slotClassNames: paginationPresentation,
          'onUpdate:current': (value: number) => emit('update:current', value),
          'onUpdate:pageSize': (value: number) => emit('update:pageSize', value),
          onChange: (value: PaginationChange) => emit('change', value),
        },
        slots,
      );
  },
});
