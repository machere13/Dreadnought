import {
  defineComponent,
  h,
  ref,
  computed,
  onMounted,
  onBeforeUnmount,
  type SlotsType,
  type VNode,
  type PropType,
} from 'vue';
import { getToolbarState } from '@dreadnought/core';
import {
  watchWidth,
  splitBounds,
  splitDrag,
  splitKey,
  navigateItems,
  type NavigationItem as Entry,
} from '@dreadnought/dom';
export interface NavigationItem extends Entry {}
type Classes = Readonly<Record<string, string>>;
export const layoutProps = {
  sidebar: { type: Boolean, default: false },
  defaultCollapsed: { type: Boolean, default: false },
  breakpoint: { type: Number, default: 640 },
} as const;
export const layoutEmits = { collapsedChange: (_value: boolean) => true };
export const LayoutAdapter = defineComponent({
  props: { ...layoutProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{
    header?: () => VNode[];
    sidebar?: () => VNode[];
    default?: () => VNode[];
    footer?: () => VNode[];
  }>,
  emits: layoutEmits,
  setup(props, { slots, emit }) {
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
      return h('div', { ref: root, class: c.root }, [
        slots.header && h('header', { class: c.header }, slots.header()),
        h('div', { class: c.root, 'data-direction': 'horizontal' }, [
          props.sidebar &&
            h(
              'aside',
              { class: c.sidebar, 'data-mobile': mobile.value, 'data-collapsed': collapsed.value },
              [
                h(
                  'button',
                  {
                    type: 'button',
                    class: c.trigger,
                    'aria-expanded': !collapsed.value,
                    'aria-label': collapsed.value ? 'Развернуть меню' : 'Свернуть меню',
                    onClick: () => {
                      collapsed.value = !collapsed.value;
                      emit('collapsedChange', collapsed.value);
                    },
                  },
                  collapsed.value ? '›' : '‹',
                ),
                h('div', { class: c.body, hidden: collapsed.value }, slots.sidebar?.()),
              ],
            ),
          h('div', { class: c.content }, slots.default?.()),
        ]),
        slots.footer && h('footer', { class: c.footer }, slots.footer()),
      ]);
    };
  },
});
export const splitterProps = {
  label: { type: String, required: true },
  defaultSize: { type: Number, default: 240 },
  minFirst: { type: Number, default: 80 },
  minSecond: { type: Number, default: 80 },
} as const;
export const splitterEmits = { sizeChange: (_value: number) => true };
export const SplitterAdapter = defineComponent({
  props: { ...splitterProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{ first?: () => VNode[]; default?: () => VNode[] }>,
  emits: splitterEmits,
  setup(props, { slots, emit }) {
    const root = ref<HTMLElement>(),
      width = ref(0),
      size = ref(props.defaultSize);
    let stop: (() => void) | undefined;
    onMounted(() => {
      stop = watchWidth(root.value!, (w) => (width.value = w));
    });
    onBeforeUnmount(() => stop?.());
    const bounds = computed(() =>
      splitBounds(size.value, width.value, props.minFirst, props.minSecond),
    );
    function update(v: number) {
      size.value = Math.min(bounds.value.max, Math.max(bounds.value.min, v));
      emit('sizeChange', size.value);
    }
    return () => {
      const c = props.classes ?? {},
        b = bounds.value;
      return h(
        'div',
        {
          ref: root,
          class: c.root,
          style: {
            display: 'grid',
            gridTemplateColumns: b.stacked ? 'minmax(0,1fr)' : b.size + 'px 10px minmax(0,1fr)',
          },
        },
        [
          h('div', { class: c.panel, style: { overflow: 'auto' } }, slots.first?.()),
          h('div', {
            class: c.separator,
            role: 'separator',
            hidden: b.stacked,
            tabindex: b.min === b.max ? -1 : 0,
            'aria-label': props.label,
            'aria-orientation': 'vertical',
            'aria-disabled': b.min === b.max,
            'aria-valuemin': b.min,
            'aria-valuemax': b.max,
            'aria-valuenow': b.size,
            style: { cursor: 'col-resize', touchAction: 'none' },
            onPointerdown: (e: PointerEvent) => splitDrag(e, update),
            onKeydown: (e: KeyboardEvent) => splitKey(e, b, update),
          }),
          h('div', { class: c.panel, style: { overflow: 'auto' } }, slots.default?.()),
        ],
      );
    };
  },
});
export const cardProps = {
  title: { type: String },
  compact: { type: Boolean, default: false },
} as const;
export const cardEmits = {};
export const CardAdapter = defineComponent({
  props: { ...cardProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{
    extra?: () => VNode[];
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
          'data-size': props.compact ? 'compact' : 'default',
          'data-has-sections': !!(props.title || slots.extra || slots.footer || slots.actions),
        },
        [
          (props.title || slots.extra) &&
            h('header', { class: c.header }, [
              props.title && h('div', { class: c.title }, props.title),
              slots.extra && h('div', { class: c.extra }, slots.extra()),
            ]),
          h('div', { class: c.body }, slots.default?.()),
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
  setup(props) {
    return () => {
      const c = props.classes ?? {};
      return h(
        'nav',
        { class: c.root, 'aria-label': props.label },
        h(
          'ol',
          { class: c.list },
          props.items.map((i, index) =>
            h(
              'li',
              { class: c.item, key: i.value },
              index === props.items.length - 1
                ? h('span', { class: c.current, 'aria-current': 'page' }, i.label)
                : i.href && !i.disabled
                  ? h('a', { class: c.link, href: i.href }, i.label)
                  : h('span', i.label),
            ),
          ),
        ),
      );
    };
  },
});
