import { defineComponent, h, computed, type PropType, type SlotsType, type VNode } from 'vue';
import { getDescriptionsLayout, getStatisticState, getTimelineItems } from '@dreadnought/core';
import {
  displayList,
  deltaTone,
  type DisplayRow as BaseDisplayRow,
  type DetailRow as BaseDetailRow,
  type Delta as BaseDelta,
  type DisplayEvent as BaseDisplayEvent,
} from '@dreadnought/dom';
type Classes = Readonly<Record<string, string>>;
export const listProps = {
  size: String as PropType<'default' | 'compact'>,
  getKey: Function as PropType<(item: DisplayRow, index: number) => string | number>,
  getGroup: Function as PropType<(item: DisplayRow, index: number) => string | undefined>,
  items: { type: Array as PropType<readonly DisplayRow[]>, required: true as const },
  loading: { type: Boolean, default: false },
  label: { type: String },
  bordered: { type: Boolean, default: false },
  compact: { type: Boolean, default: false },
  emptyText: { type: String, default: 'Нет элементов' },
  loadingText: { type: String, default: 'Загрузка…' },
};
export const ListAdapter = defineComponent({
  props: { ...listProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{
    item?: (scope: { item: DisplayRow; index: number }) => VNode[];
    actions?: (scope: { item: DisplayRow; index: number }) => VNode[];
    empty?: () => VNode[];
    description?: (scope: { item: DisplayRow; index: number }) => VNode[];
    loading?: () => VNode[];
  }>,
  setup(p, { slots }) {
    const state = computed(() => displayList(p.items, p.loading, p.getKey, p.getGroup));
    const grouped = computed(
      () => state.value.groups.length !== 1 || state.value.groups[0][0] !== undefined,
    );
    return () =>
      h(
        'div',
        {
          class: p.classes?.root,
          'data-ui': 'list',
          role: grouped.value && p.label ? 'group' : undefined,
          'aria-label': grouped.value ? p.label : undefined,
          'data-bordered': p.bordered || undefined,
          'data-size': p.size ?? (p.compact ? 'compact' : 'default'),
        },
        [
          p.loading || state.value.empty
            ? h(
                'div',
                { role: 'status', 'data-slot': 'status' },
                p.loading ? (slots.loading?.() ?? p.loadingText) : (slots.empty?.() ?? p.emptyText),
              )
            : null,
          ...state.value.groups.map(([group, rows]) =>
            h('div', { key: group, 'data-slot': 'group' }, [
              group ? h('div', { 'data-slot': 'group-label' }, group) : null,
              h(
                'ul',
                {
                  role: 'list',
                  'aria-busy': p.loading || undefined,
                  'data-slot': 'items',
                  'aria-label': group || p.label,
                },
                rows.map(({ key, item, index }) =>
                  h('li', { key, 'data-slot': 'item' }, [
                    h('div', { 'data-slot': 'content' }, [
                      h(
                        'div',
                        { 'data-slot': 'label' },
                        slots.item?.({ item, index }) ?? item.label,
                      ),
                      slots.description || item.description
                        ? h(
                            'div',
                            { 'data-slot': 'description' },
                            slots.description?.({ item, index }) ?? item.description,
                          )
                        : null,
                    ]),
                    slots.actions
                      ? h('div', { 'data-slot': 'actions' }, slots.actions({ item, index }))
                      : null,
                  ]),
                ),
              ),
            ]),
          ),
        ],
      );
  },
});
export const descriptionsProps = {
  items: { type: Array as PropType<readonly DetailRow[]>, required: true as const },
  columns: { type: Number, default: 2 },
  bordered: { type: Boolean, default: false },
  label: { type: String },
  layout: { type: String as PropType<'horizontal' | 'vertical'>, default: 'vertical' },
  emptyText: { type: String, default: '—' },
};
export const DescriptionsAdapter = defineComponent({
  props: { ...descriptionsProps, classes: Object as PropType<Classes> },
  setup(p) {
    const grid = computed(() => getDescriptionsLayout(p));
    return () =>
      h(
        'div',
        {
          class: p.classes?.root,
          'data-ui': 'descriptions',
          'data-layout': p.layout,
          'data-bordered': p.bordered || undefined,
        },
        [
          h(
            'dl',
            { 'data-slot': 'list', 'data-columns': grid.value.columns, 'aria-label': p.label },
            p.items.map((row, i) =>
              h('div', { key: row.id, 'data-slot': 'item', 'data-span': grid.value.spans[i] }, [
                h('dt', { 'data-slot': 'label' }, row.label),
                h('dd', { 'data-slot': 'value' }, row.value ?? p.emptyText),
              ]),
            ),
          ),
        ],
      );
  },
});
export const timelineProps = {
  items: { type: Array as PropType<readonly DisplayEvent[]>, required: true as const },
  reverse: { type: Boolean, default: false },
  label: { type: String },
};
export const TimelineAdapter = defineComponent({
  props: { ...timelineProps, classes: Object as PropType<Classes> },
  setup(p) {
    return () =>
      h(
        'ol',
        { class: p.classes?.root, 'data-ui': 'timeline', role: 'list', 'aria-label': p.label },
        getTimelineItems(p).map((item) =>
          h('li', { key: item.id, 'data-slot': 'event' }, [
            h(
              'span',
              { 'data-slot': 'marker', 'aria-hidden': 'true' },
              item.marker || [h('span', { 'data-slot': 'dot' })],
            ),
            h('div', { 'data-slot': 'content' }, [
              h('div', { 'data-slot': 'title' }, item.title),
              item.timestamp
                ? h(
                    'time',
                    { 'data-slot': 'time', datetime: item.timestamp.dateTime },
                    item.timestamp.label,
                  )
                : null,
              item.description ? h('div', { 'data-slot': 'description' }, item.description) : null,
            ]),
          ]),
        ),
      );
  },
});
export const statisticProps = {
  variant: String as PropType<'outlined' | 'plain'>,
  label: { type: String, required: true as const },
  value: { type: [Number, null] as PropType<number | null>, required: true as const },
  unit: { type: String },
  locale: { type: String, default: 'ru-RU' },
  change: { type: Object as PropType<Delta> },
  formatOptions: { type: Object as PropType<Intl.NumberFormatOptions> },
  emptyText: { type: String, default: '—' },
  outlined: { type: Boolean, default: true },
};
export const StatisticAdapter = defineComponent({
  props: { ...statisticProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{
    label?: () => VNode[];
    unit?: () => VNode[];
    empty?: () => VNode[];
    changeLabel?: () => VNode[];
  }>,
  setup(p, { slots }) {
    const state = computed(() => getStatisticState(p));
    return () => {
      const { value, change } = state.value;
      return h(
        'dl',
        {
          class: p.classes?.root,
          'data-ui': 'statistic',
          'data-variant': p.variant ?? (p.outlined ? 'outlined' : 'plain'),
        },
        [
          h('dt', { 'data-slot': 'label' }, slots.label?.() ?? p.label),
          h('dd', { 'data-slot': 'value' }, [
            h('span', { 'data-slot': 'number' }, value ?? slots.empty?.() ?? p.emptyText),
            value !== null && (slots.unit || p.unit)
              ? h('span', { 'data-slot': 'unit' }, slots.unit?.() ?? p.unit)
              : null,
          ]),
          change
            ? h(
                'dd',
                {
                  'data-slot': 'change',
                  'data-direction': change.direction,
                  'data-tone': p.change?.tone ?? deltaTone(change.direction),
                },
                [
                  h('span', { 'data-slot': 'delta' }, change.text),
                  slots.changeLabel || p.change?.label
                    ? h(
                        'span',
                        { 'data-slot': 'change-label' },
                        slots.changeLabel?.() ?? p.change?.label,
                      )
                    : null,
                ],
              )
            : null,
        ],
      );
    };
  },
});
export interface DisplayRow extends BaseDisplayRow {}

export interface DetailRow extends BaseDetailRow {}

export interface DisplayEvent extends BaseDisplayEvent {}

export interface Delta extends BaseDelta {}
