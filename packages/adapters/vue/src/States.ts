import { defineComponent, h, type PropType, type SlotsType, type VNode } from 'vue';
import { getEmptyState, getSkeletonState, getProgressState } from '@dreadnought/core';

export const emptyProps = {
  title: String,
  description: String,
  reason: { type: String as PropType<'empty' | 'no-results'>, default: 'empty' },
  announce: Boolean,
};
export const EmptyAdapter = defineComponent({
  props: emptyProps,
  slots: Object as SlotsType<{ icon?: () => VNode[]; action?: () => VNode[] }>,
  setup(props, { slots }) {
    return () => {
      const state = getEmptyState(props);
      return h('div', { 'data-ui': 'empty', 'data-reason': state.reason }, [
        slots.icon ? h('div', { 'data-slot': 'icon', 'aria-hidden': true }, slots.icon()) : null,
        h('div', { ...state.messageProps, 'data-slot': 'message' }, [
          h(
            'div',
            { 'data-slot': 'title' },
            props.title ?? (state.reason === 'empty' ? 'Нет данных' : 'Ничего не найдено'),
          ),
          props.description ? h('div', { 'data-slot': 'description' }, props.description) : null,
        ]),
        slots.action ? h('div', { 'data-slot': 'action' }, slots.action()) : null,
      ]);
    };
  },
});
export const skeletonProps = {
  label: String,
  variant: { type: String as PropType<'text' | 'block' | 'circle'>, default: 'text' },
  count: { type: Number, default: 1 },
  width: [String, Number] as PropType<string | number>,
  height: [String, Number] as PropType<string | number>,
};
function dimension(value?: string | number) {
  return typeof value === 'number' ? value + 'px' : value;
}
export const SkeletonAdapter = defineComponent({
  props: skeletonProps,
  setup(props) {
    return () => {
      const state = getSkeletonState(props);
      return h('div', { 'data-ui': 'skeleton', 'data-variant': state.variant }, [
        props.label ? h('div', { 'data-slot': 'label', role: 'status' }, props.label) : null,
        ...Array.from({ length: state.count }, (_, key) =>
          h('div', {
            ...state.shapeProps,
            key,
            'data-slot': 'shape',
            style: { inlineSize: dimension(props.width), blockSize: dimension(props.height) },
          }),
        ),
      ]);
    };
  },
});
export const progressProps = {
  value: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  label: String,
  showPercent: { type: Boolean, default: true },
  slotClassNames: Object as PropType<Partial<Record<'track' | 'fill' | 'label', string>>>,
};
export const ProgressAdapter = defineComponent({
  props: progressProps,
  setup(props) {
    return () => {
      const state = getProgressState(props);
      const classes = props.slotClassNames;
      const rounded = Math.round(state.percent);
      const caption =
        rounded === 0 && state.value > 0
          ? '<1%'
          : rounded === 100 && !state.complete
            ? '>99%'
            : rounded + '%';
      return h('div', { ...state.rootProps, 'data-ui': 'progress', 'aria-label': props.label }, [
        h('div', { 'data-slot': 'track', 'aria-hidden': true, class: classes?.track }, [
          h('div', {
            'data-slot': 'fill',
            class: classes?.fill,
            style: { width: state.percent + '%' },
          }),
        ]),
        props.showPercent
          ? h('span', { 'data-slot': 'label', class: classes?.label }, caption)
          : null,
      ]);
    };
  },
});
