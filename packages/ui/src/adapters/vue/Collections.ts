import type { DisplayRow } from '@dreadnought/vue/unstyled';
import { defineComponent, h, type SlotsType, type VNode } from 'vue';
import {
  listPresentation,
  descriptionsPresentation,
  timelinePresentation,
  statisticPresentation,
} from '@dreadnought/ui';
import { ListAdapter, listProps } from '@dreadnought/vue/unstyled';
export const DnList = defineComponent({
  props: listProps,
  slots: Object as SlotsType<{
    item?: (scope: { item: DisplayRow; index: number }) => VNode[];
    actions?: (scope: { item: DisplayRow; index: number }) => VNode[];
    empty?: () => VNode[];
    description?: (scope: { item: DisplayRow; index: number }) => VNode[];
    loading?: () => VNode[];
  }>,
  setup(props, { slots }) {
    return () => h(ListAdapter, { ...props, classes: listPresentation }, slots);
  },
});
import { DescriptionsAdapter, descriptionsProps } from '@dreadnought/vue/unstyled';
export const DnDescriptions = defineComponent({
  props: descriptionsProps,
  setup(props, { slots }) {
    return () => h(DescriptionsAdapter, { ...props, classes: descriptionsPresentation }, slots);
  },
});
import { TimelineAdapter, timelineProps } from '@dreadnought/vue/unstyled';
export const DnTimeline = defineComponent({
  props: timelineProps,
  setup(props, { slots }) {
    return () => h(TimelineAdapter, { ...props, classes: timelinePresentation }, slots);
  },
});
import { StatisticAdapter, statisticProps } from '@dreadnought/vue/unstyled';
export const DnStatistic = defineComponent({
  props: statisticProps,
  slots: Object as SlotsType<{
    label?: () => VNode[];
    unit?: () => VNode[];
    empty?: () => VNode[];
    changeLabel?: () => VNode[];
  }>,
  setup(props, { slots }) {
    return () => h(StatisticAdapter, { ...props, classes: statisticPresentation }, slots);
  },
});
