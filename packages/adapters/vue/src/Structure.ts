import {
  defineComponent,
  h,
  ref,
  computed,
  watch,
  useId,
  onMounted,
  onBeforeUnmount,
  type SlotsType,
  type VNode,
  type PropType,
} from 'vue';
import { getToolbarState } from '@dreadnought/core';
import {
  watchWidth,
  splitState,
  bindSplitter,
  navigateItems,
  type NavigationItem as Entry,
} from '@dreadnought/dom';
export interface NavigationItem extends Entry {}
type Classes = Readonly<Record<string, string>>;
export const layoutProps = {
  direction: String as PropType<'vertical' | 'horizontal'>,
  sidebar: { type: Boolean, default: false },
  defaultCollapsed: { type: Boolean, default: false },
  breakpoint: { type: Number, default: 640 },
} as const;
export const layoutEmits = { collapsedChange: (_value: boolean) => true };
export const LayoutAdapter = defineComponent({
  props: { ...layoutProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{
    indicator?: () => VNode[];
    header?: () => VNode[];
    sidebar?: () => VNode[];
    default?: () => VNode[];
    footer?: () => VNode[];
  }>,
  emits: layoutEmits,
  setup(props, { slots, emit }) {
    const bodyId = useId();
    const root = ref<HTMLElement>(),
      mobile = ref(false),
      collapsed = ref(props.defaultCollapsed);
    onMounted(() => {
      stop = watchWidth(root.value!, (w) => {
        const next = w < props.breakpoint;
        if (next !== mobile.value) {
          mobile.value = next;
          collapsed.value = next || props.defaultCollapsed;
          emit('collapsedChange', collapsed.value);
        }
      });
    });
    let stop: (() => void) | undefined;
    onBeforeUnmount(() => stop?.());
    return () => {
      const c = props.classes ?? {};
      return h(
        'div',
        {
          ref: root,
          class: c.root,
          'data-ui': 'layout',
          'data-direction': props.direction ?? 'vertical',
        },
        [
          slots.header && h('header', { class: c.header }, slots.header()),
          h('div', { class: c.root, 'data-direction': 'horizontal' }, [
            props.sidebar &&
              h(
                'aside',
                {
                  class: c.sidebar,
                  'data-mobile': mobile.value,
                  'data-collapsed': collapsed.value,
                },
                [
                  h(
                    'button',
                    {
                      type: 'button',
                      class: c.trigger,
                      'aria-controls': bodyId,
                      'aria-expanded': !collapsed.value,
                      'aria-label': collapsed.value ? 'Развернуть меню' : 'Свернуть меню',
                      onClick: () => {
                        collapsed.value = !collapsed.value;
                        emit('collapsedChange', collapsed.value);
                      },
                    },
                    slots.indicator
                      ? h('span', { 'aria-hidden': true }, slots.indicator())
                      : collapsed.value
                        ? '›'
                        : '‹',
                  ),
                  h(
                    'div',
                    { id: bodyId, class: c.body, hidden: collapsed.value },
                    slots.sidebar?.(),
                  ),
                ],
              ),
            h('div', { class: c.content }, slots.default?.()),
          ]),
          slots.footer && h('footer', { class: c.footer }, slots.footer()),
        ],
      );
    };
  },
});
export const splitterProps = {
  slotProps: Object as PropType<
    Partial<
      Record<'root' | 'first' | 'second' | 'separator', { className?: string; title?: string }>
    >
  >,
  size: { type: Number },
  minSize: { type: Number },
  minSecondarySize: { type: Number },
  maxSize: { type: Number },
  step: { type: Number, default: 10 },
  disabled: { type: Boolean, default: false },
  orientation: { type: String as PropType<'horizontal' | 'vertical'>, default: 'horizontal' },
  dir: { type: String as PropType<'ltr' | 'rtl'> },
  label: { type: String, required: true },
  defaultSize: { type: Number, default: 240 },
  minFirst: { type: Number, default: 80 },
  minSecond: { type: Number, default: 80 },
} as const;
export const splitterEmits = {
  resizeEnd: (_event: { size: number; reason: 'commit' | 'cancel' }) => true,
  sizeChange: (_value: number) => true,
};
export const SplitterAdapter = defineComponent({
  props: { ...splitterProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{ first?: () => VNode[]; default?: () => VNode[] }>,
  emits: splitterEmits,
  setup(props, { slots, emit }) {
    const root = ref<HTMLElement>(),
      dimensions = ref({ width: 0, height: 0 }),
      local = ref(props.defaultSize);
    const id = useId();
    const bounds = computed(() =>
      splitState(props.size ?? local.value, dimensions.value, {
        ...props,
        minSize: props.minSize ?? props.minFirst,
        minSecondarySize: props.minSecondarySize ?? props.minSecond,
      }),
    );
    let host: ReturnType<typeof bindSplitter> | undefined;
    function update(value: number) {
      if (props.size === undefined) local.value = value;
      emit('sizeChange', value);
    }
    watch(
      bounds,
      (b) => {
        host?.check();
        if (!b.stacked && b.size !== (props.size ?? local.value)) update(b.size);
      },
      { immediate: true },
    );
    onMounted(() => {
      host = bindSplitter(
        root.value!,
        (v) => (dimensions.value = v),
        () => bounds.value,
        update,
        (event) => emit('resizeEnd', event),
      );
    });
    onBeforeUnmount(() => host?.destroy());
    return () => {
      const c = props.classes ?? {},
        b = bounds.value;
      return h(
        'div',
        {
          ref: root,
          class: [c.root, props.slotProps?.root?.className],
          title: props.slotProps?.root?.title,
          style: {
            display: 'grid',
            gridTemplateColumns: b.columns,
            gridTemplateRows: b.rows,
          },
          dir: props.dir,
          'data-ui': 'splitter',
          'data-orientation': props.orientation,
        },
        [
          h(
            'div',
            {
              id,
              class: [c.panel, props.slotProps?.first?.className],
              title: props.slotProps?.first?.title,
              style: { overflow: 'auto' },
            },
            slots.first?.(),
          ),
          h('div', {
            class: [c.separator, props.slotProps?.separator?.className],
            title: props.slotProps?.separator?.title,
            role: 'separator',
            hidden: b.stacked,
            tabindex: b.locked ? -1 : 0,
            'aria-controls': id,
            'aria-label': props.label,
            'aria-orientation': b.vertical ? 'horizontal' : 'vertical',
            'aria-disabled': b.locked,
            'aria-valuemin': b.min,
            'aria-valuemax': b.max,
            'aria-valuenow': b.size,
            style: {
              cursor: b.cursor,
              touchAction: 'none',
              display: b.stacked ? 'none' : undefined,
            },
          }),
          h(
            'div',
            {
              class: [c.panel, props.slotProps?.second?.className],
              title: props.slotProps?.second?.title,
              style: { overflow: 'auto' },
            },
            slots.default?.(),
          ),
        ],
      );
    };
  },
});
export const cardProps = {
  size: String as PropType<'default' | 'compact'>,
  variant: String as PropType<'outlined' | 'borderless'>,
  title: { type: String },
  compact: { type: Boolean, default: false },
} as const;
export const cardEmits = {};
export const CardAdapter = defineComponent({
  props: { ...cardProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{
    extra?: () => VNode[];
    cover?: () => VNode[];
    default?: () => VNode[];
    footer?: () => VNode[];
    actions?: () => VNode[];
  }>,
  emits: cardEmits,
  setup(props, { slots }) {
    return () => {
      const c = props.classes ?? {};
      return h(
        'article',
        {
          class: c.root,
          'data-ui': 'card',
          'data-variant': props.variant ?? 'outlined',
          'data-size': props.size ?? (props.compact ? 'compact' : 'default'),
          'data-has-sections': !!(
            slots.cover ||
            props.title ||
            slots.extra ||
            slots.footer ||
            slots.actions
          ),
        },
        [
          slots.cover && h('div', { class: c.cover, 'data-slot': 'cover' }, slots.cover()),
          (props.title || slots.extra) &&
            h('header', { class: c.header }, [
              props.title && h('div', { class: c.title }, props.title),
              slots.extra && h('div', { class: c.extra }, slots.extra()),
            ]),
          props.title || slots.extra || slots.cover || slots.footer || slots.actions
            ? h('div', { class: c.body, 'data-slot': 'body' }, slots.default?.())
            : slots.default?.(),
          slots.footer && h('footer', { class: c.footer }, slots.footer()),
          slots.actions && h('div', { class: c.actions }, slots.actions()),
        ],
      );
    };
  },
});
export const toolbarProps = {
  orientation: String as PropType<'horizontal' | 'vertical'>,
  navigation: { type: String as PropType<'native' | 'roving'>, default: 'roving' },
  loop: { type: Boolean, default: true },
  label: { type: String, required: true },
  items: { type: Array as PropType<readonly NavigationItem[]>, required: true },
  vertical: { type: Boolean, default: false },
} as const;
export const toolbarEmits = { activate: (_value: string) => true };
export const ToolbarAdapter = defineComponent({
  props: { ...toolbarProps, classes: Object as PropType<Classes> },
  emits: toolbarEmits,
  setup(props, { emit }) {
    const active = ref<string>();
    return () => {
      const c = props.classes ?? {},
        orientation = props.orientation ?? (props.vertical ? 'vertical' : 'horizontal');
      const state = getToolbarState({
        items: props.items,
        orientation,
        navigation: props.navigation,
        activeValue: active.value,
      });
      return h(
        'div',
        {
          class: [c.root, c[orientation]],
          role: state.role,
          'aria-label': props.label,
          'aria-orientation': state.ariaOrientation,
          'data-navigation': '',
        },
        props.items.map((i) =>
          h(
            'button',
            {
              type: 'button',
              class: c.action,
              key: i.value,
              disabled: i.disabled,
              'data-nav-item': i.value,
              tabindex: props.navigation === 'native' ? 0 : state.tabStopValue === i.value ? 0 : -1,
              onFocus: () => (active.value = i.value),
              onClick: () => emit('activate', i.value),
              onKeydown: (e: KeyboardEvent) =>
                props.navigation === 'roving' &&
                navigateItems(e, props.items, i.value, orientation === 'vertical', props.loop),
            },
            i.label,
          ),
        ),
      );
    };
  },
});
export const breadcrumbProps = {
  label: { type: String, required: true },
  items: { type: Array as PropType<readonly NavigationItem[]>, required: true },
} as const;
export const breadcrumbEmits = {};
export const BreadcrumbAdapter = defineComponent({
  props: { ...breadcrumbProps, classes: Object as PropType<Classes> },
  emits: breadcrumbEmits,
  setup(props, { slots }) {
    return () => {
      if (!props.items.length) return null;
      const c = props.classes ?? {};
      return h(
        'nav',
        { class: c.root, 'aria-label': props.label, 'data-ui': 'breadcrumb' },
        h(
          'ol',
          { class: c.list },
          props.items.map((item, index) => {
            const current = index === props.items.length - 1;
            const link = item.href != null && !item.disabled;
            return h(
              'li',
              { class: c.item, key: item.value },
              h(
                link ? 'a' : 'span',
                {
                  class: [link && c.link, current && c.current],
                  'aria-current': current ? 'page' : undefined,
                  href: link ? item.href : undefined,
                },
                slots.item?.({ item, index, current }) ?? item.label,
              ),
            );
          }),
        ),
      );
    };
  },
});
