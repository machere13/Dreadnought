import { defineComponent, h, ref, watch, type PropType, type SlotsType, type VNode } from 'vue';
import { getLoaderState } from '@dreadnought/core';

export const IconAdapter = defineComponent({
  name: 'IconAdapter',
  props: { label: String },
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(props, { slots, attrs }) {
    return () => {
      const label = props.label ?? attrs['aria-label'];
      return h(
        'span',
        {
          'data-ui': 'icon',
          role: label ? 'img' : undefined,
          'aria-label': label,
          'aria-hidden': label ? undefined : true,
        },
        slots.default?.(),
      );
    };
  },
});

export const loaderProps = {
  loading: { type: Boolean, default: true },
  delay: { type: Number, default: 0 },
  label: { type: String, default: 'Loading' },
  showLabel: Boolean,
  slotClassNames: Object as PropType<
    Partial<Record<'content' | 'indicator' | 'graphic' | 'label', string>>
  >,
};
export const LoaderAdapter = defineComponent({
  name: 'LoaderAdapter',
  props: loaderProps,
  slots: Object as SlotsType<{ default?: () => VNode[]; indicator?: () => VNode[] }>,
  setup(props, { slots }) {
    const visible = ref(false);
    watch(
      () => [props.loading, props.delay] as const,
      ([loading, delay], _, cleanup) => {
        const wait = Number.isFinite(delay) ? Math.min(Math.max(0, delay), 2147483647) : 0;
        visible.value = loading && !wait;
        if (loading && wait && typeof window !== 'undefined') {
          const timer = setTimeout(() => (visible.value = true), wait);
          cleanup(() => clearTimeout(timer));
        }
      },
      { immediate: true },
    );
    return () => {
      const state = getLoaderState({ loading: props.loading });
      const classes = props.slotClassNames;
      return h(
        'div',
        {
          ...state.rootProps,
          'data-ui': 'loader',
          'data-overlay': slots.default ? '' : undefined,
          'data-loading': props.loading ? '' : undefined,
          'data-custom-indicator': slots.indicator ? '' : undefined,
        },
        [
          slots.default
            ? h(
                'div',
                { 'data-slot': 'content', class: classes?.content, inert: props.loading ? true : undefined },
                slots.default(),
              )
            : null,
          visible.value
            ? h(
                'div',
                {
                  ...state.indicatorProps,
                  'aria-label': props.label,
                  'data-slot': 'indicator',
                  class: classes?.indicator,
                },
                [
                  h(
                    'span',
                    { 'data-slot': 'graphic', class: classes?.graphic, 'aria-hidden': true },
                    slots.indicator?.(),
                  ),
                  props.showLabel
                    ? h('span', { 'data-slot': 'label', class: classes?.label }, props.label)
                    : null,
                ],
              )
            : null,
        ],
      );
    };
  },
});
