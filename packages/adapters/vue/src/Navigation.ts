import { treeItems, type TreeSource } from '@dreadnought/dom';
import {
  defineComponent,
  h,
  ref,
  computed,
  type SlotsType,
  type VNode,
  type PropType,
  watch,
  useId,
  nextTick,
} from 'vue';
import { getStepsState, toggleAccordionValue } from '@dreadnought/core';
import { navigateItems, treeModel } from '@dreadnought/dom';
import type { NavigationItem } from './Structure.ts';
type Classes = Readonly<Record<string, string>>;
export const accordionProps = {
  defaultExpanded: Array as PropType<readonly string[]>,
  items: { type: Array as PropType<readonly NavigationItem[]>, required: true },
  multiple: { type: Boolean, default: false },
  expanded: { type: Array as PropType<readonly string[]> },
} as const;
export const accordionEmits = { expandedChange: (_value: string[]) => true };
export const AccordionAdapter = defineComponent({
  props: { ...accordionProps, classes: Object as PropType<Classes> },
  emits: accordionEmits,
  slots: Object as SlotsType<{
    indicator?: () => VNode[];
    panel?: (item: NavigationItem) => VNode[];
  }>,
  setup(props, { emit, slots }) {
    const id = useId(),
      local = ref<string[]>([...(props.defaultExpanded ?? [])]);
    const expanded = computed(() => props.expanded ?? local.value);
    function toggle(value: string) {
      const next = props.multiple
        ? toggleAccordionValue(expanded.value, value)
        : expanded.value.includes(value)
          ? []
          : [value];
      local.value = next;
      emit('expandedChange', next);
    }
    return () => {
      const c = props.classes ?? {};
      return h(
        'div',
        { class: c.root, 'data-navigation': '' },
        props.items.map((i, index) => {
          const open = expanded.value.includes(i.value),
            key = id + '-' + index;
          return h('div', { class: c.item, key: i.value }, [
            h(
              'h3',
              h(
                'button',
                {
                  type: 'button',
                  id: key,
                  class: c.trigger,
                  disabled: i.disabled,
                  'data-nav-item': i.value,
                  'data-state': open ? 'open' : 'closed',
                  'aria-expanded': open,
                  'aria-controls': key + '-panel',
                  onClick: () => toggle(i.value),
                  onKeydown: (e: KeyboardEvent) => navigateItems(e, props.items, i.value, true),
                },
                [
                  i.label,
                  h(
                    'span',
                    { class: c.indicator, 'aria-hidden': true },
                    slots.indicator?.() ?? '⌄',
                  ),
                ],
              ),
            ),
            h(
              'div',
              {
                id: key + '-panel',
                role: 'region',
                'aria-labelledby': key,
                class: c.panel,
                hidden: !open,
              },
              slots.panel?.(i) ?? i.description,
            ),
          ]);
        }),
      );
    };
  },
});
export const tabsProps = {
  defaultValue: String,
  orientation: String as PropType<'horizontal' | 'vertical'>,
  label: { type: String, required: true },
  items: { type: Array as PropType<readonly NavigationItem[]>, required: true },
  value: { type: String },
} as const;
export const tabsEmits = { valueChange: (_value: string) => true };
export const TabsAdapter = defineComponent({
  props: { ...tabsProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{
    default?: () => VNode[];
    panel?: (item: NavigationItem) => VNode[];
  }>,
  emits: tabsEmits,
  setup(props, { slots, emit }) {
    const id = useId(),
      local = ref<string | undefined>(props.defaultValue),
      root = ref<HTMLElement>();
    const active = computed(
      () =>
        props.items.find((i) => !i.disabled && i.value === (props.value ?? local.value)) ??
        props.items.find((i) => !i.disabled),
    );
    function select(v: string) {
      if (active.value?.value !== v) {
        local.value = v;
        emit('valueChange', v);
      }
    }
    watch(active, (next, old) => {
      const el = root.value;
      if (!el || !old || props.items.some((i) => i.value === old.value && !i.disabled)) return;
      if (next) emit('valueChange', next.value);
      if (el.contains(el.ownerDocument.activeElement))
        nextTick(() => el.querySelector<HTMLElement>('[aria-selected=true]')?.focus());
    });
    return () => {
      const c = props.classes ?? {},
        items = props.items;
      return h(
        'div',
        { class: c.root, ref: root, 'data-orientation': props.orientation ?? 'horizontal' },
        [
          h(
            'div',
            { class: c.listContainer, 'data-orientation': props.orientation ?? 'horizontal' },
            h(
              'div',
              {
                class: c.list,
                role: 'tablist',
                'aria-orientation': props.orientation ?? 'horizontal',
                'aria-label': props.label,
                'data-navigation': '',
              },
              items.map((i, k) =>
                h(
                  'button',
                  {
                    type: 'button',
                    role: 'tab',
                    key: i.value,
                    id: id + '-' + k,
                    'data-nav-item': i.value,
                    class: c.tab,
                    disabled: i.disabled,
                    tabindex: active.value === i ? 0 : -1,
                    'aria-controls': id + '-panel',
                    'aria-selected': active.value === i,
                    onClick: () => select(i.value),
                    onKeydown: (e: KeyboardEvent) => {
                      const v = navigateItems(e, items, i.value, props.orientation === 'vertical');
                      if (v !== undefined) select(v);
                    },
                  },
                  i.label,
                ),
              ),
            ),
          ),
          active.value &&
            h(
              'div',
              {
                role: 'tabpanel',
                class: c.panel,
                tabindex: 0,
                id: id + '-panel',
                'aria-labelledby': id + '-' + items.indexOf(active.value),
              },
              [slots.panel?.(active.value) ?? active.value.description, slots.default?.()],
            ),
        ],
      );
    };
  },
});
export const stepsProps = {
  completeIndicator: String,
  orientation: String as PropType<'horizontal' | 'vertical'>,
  label: { type: String, required: true },
  items: { type: Array as PropType<readonly NavigationItem[]>, required: true },
  current: { type: Number, default: 1 },
  vertical: { type: Boolean, default: false },
} as const;
export const stepsEmits = { currentChange: (_value: number) => true };
export const StepsAdapter = defineComponent({
  props: { ...stepsProps, classes: Object as PropType<Classes> },
  emits: stepsEmits,
  setup(props, { emit, slots }) {
    const state = computed(() => getStepsState({ items: props.items, current: props.current }));
    return () =>
      h(
        'ol',
        {
          class: props.classes?.root,
          'aria-label': props.label,
          'data-orientation': props.orientation ?? (props.vertical ? 'vertical' : 'horizontal'),
        },
        props.items.map((i, k) => {
          const s = state.value[k]!;
          return h(
            'li',
            {
              key: i.value,
              'data-slot': 'item',
              'data-status': s.status,
              'aria-current': s.status === 'current' ? 'step' : undefined,
              'aria-disabled': i.disabled && s.status !== 'current' ? true : undefined,
            },
            h(
              s.canActivate ? 'button' : 'span',
              {
                'data-slot': 'step',
                ...(s.canActivate
                  ? { type: 'button', onClick: () => emit('currentChange', s.number) }
                  : {}),
              },
              [
                h('span', { 'data-slot': 'number', 'aria-hidden': true }, i.error ? '!' : s.number),
                h('span', { 'data-slot': 'content' }, [
                  h('span', { 'data-slot': 'title' }, [
                    i.label,
                    s.status === 'complete'
                      ? (props.completeIndicator ?? slots.complete?.())
                      : undefined,
                  ]),
                  (i.description || i.error) &&
                    h(
                      'span',
                      { 'data-slot': 'description' },
                      (i.error ? 'Ошибка. ' : '') + (i.description ?? ''),
                    ),
                ]),
              ],
            ),
          );
        }),
      );
  },
});
export const treeSourceProps = {
  items: Array as PropType<readonly NavigationItem[]>,
  records: Array as PropType<TreeSource['records']>,
  getKey: Function as PropType<TreeSource['getKey']>,
  getLabel: Function as PropType<TreeSource['getLabel']>,
  getChildren: Function as PropType<TreeSource['getChildren']>,
  getDisabled: Function as PropType<TreeSource['getDisabled']>,
  getSelectable: Function as PropType<TreeSource['getSelectable']>,
  getCheckDisabled: Function as PropType<TreeSource['getCheckDisabled']>,
} as const;
export const treeProps = {
  renderSelectionMark: Function as PropType<(item: NavigationItem) => string>,
  renderIndicator: Function as PropType<(item: NavigationItem, expanded: boolean) => string>,
  renderCheckbox: Function as PropType<
    (item: NavigationItem, state: 'mixed' | 'true' | 'false') => string
  >,
  renderLabel: Function as PropType<(item: NavigationItem) => string>,
  ...treeSourceProps,
  disabled: { type: Boolean, default: false },
  selectable: Boolean,
  multiple: { type: Boolean, default: false },
  checkStrictly: { type: Boolean, default: false },
  defaultExpandedKeys: Array as PropType<readonly string[]>,
  defaultCheckedKeys: Array as PropType<readonly string[]>,
  defaultSelectedKeys: Array as PropType<readonly string[]>,
  selectedKeys: Array as PropType<readonly string[]>,
  label: { type: String, required: true },

  value: { type: String },
  checkable: { type: Boolean, default: false },
  expanded: { type: Array as PropType<readonly string[]> },
  checked: { type: Array as PropType<readonly string[]> },
} as const;
export const treeEmits = {
  selectedKeysChange: (_v: string[]) => true,
  valueChange: (_value: string) => true,
  expandedChange: (_value: string[]) => true,
  checkedChange: (_value: string[]) => true,
};
export const TreeAdapter = defineComponent({
  props: { ...treeProps, classes: Object as PropType<Classes> },
  emits: treeEmits,
  setup(props, { emit, slots }) {
    const id = useId(),
      root = ref<HTMLElement>(),
      focus = ref<string>(),
      local = ref<string[]>([...(props.defaultSelectedKeys ?? [])]),
      open = ref<string[]>([...(props.defaultExpandedKeys ?? [])]),
      ticks = ref<string[]>([...(props.defaultCheckedKeys ?? [])]);
    const selected = computed(
      () => props.selectedKeys ?? (props.value === undefined ? local.value : [props.value]),
    );
    const expanded = computed(() => props.expanded ?? open.value);
    const nodes = computed(() => treeItems(props));
    const model = computed(() =>
      treeModel(
        nodes.value,
        expanded.value,
        props.checked ?? ticks.value,
        props.checkStrictly,
        props.selectable,
      ),
    );
    const active = computed(
      () => model.value.enabled.find((r) => r.key === focus.value) ?? model.value.enabled[0],
    );
    function act(type: string, key: string) {
      if (props.disabled || !model.value.allows(type, key)) return;
      focus.value = key;
      if (type === 'select' && props.selectable) {
        const next = props.multiple ? toggleAccordionValue(selected.value, key) : [key];
        if (props.selectedKeys === undefined && props.value === undefined) local.value = next;
        emit('selectedKeysChange', next);
        if (!props.multiple) emit('valueChange', key);
      }
      if (type === 'expand') {
        open.value = toggleAccordionValue(expanded.value, key);
        emit('expandedChange', open.value);
      }
      if (type === 'check') {
        ticks.value = model.value.toggle(key);
        emit('checkedChange', ticks.value);
      }
      root.value?.focus({ preventScroll: true });
      nextTick(() =>
        root.value
          ?.querySelector<HTMLElement>('[data-active=true]')
          ?.scrollIntoView?.({ block: 'nearest' }),
      );
    }
    function keydown(e: KeyboardEvent) {
      if (props.disabled || !active.value) return;
      const action = model.value.keyAction(active.value.key, e, props.checkable);
      if (action) {
        e.preventDefault();
        act(action.type, action.key);
      }
    }
    return () => {
      const c = props.classes ?? {},
        rows = model.value.rows;
      const renderRow = ({
        index: k,
        row: r,
      }: {
        index: number;
        row: (typeof rows)[number];
      }): VNode => {
        const children = model.value.childrenOf(k);
        const state = model.value.state(r.key);
        return h(
          'li',
          {
            role: 'treeitem',
            id: id + '-' + k,
            class: c.item,
            key: r.key,
            'aria-level': r.depth + 1,
            'aria-disabled': props.disabled || !!r.record.disabled,
            'aria-selected':
              props.selectable && r.record.selectable !== false
                ? selected.value.includes(r.key)
                : undefined,
            'aria-expanded': r.expandable ? r.expanded : undefined,
            'aria-checked': props.checkable ? state : undefined,
            'data-active': r === active.value,
          },
          [
            h(
              'div',
              {
                class: c.content,
                'data-slot': 'content',
                onClick: (e: MouseEvent) => {
                  if (r.record.disabled) return;
                  const target = e.target as HTMLElement;
                  act(
                    target.closest('[data-branch]')
                      ? 'expand'
                      : target.closest('[data-slot=tree-checkbox]')
                        ? 'check'
                        : props.selectable
                          ? 'select'
                          : 'expand',
                    r.key,
                  );
                },
              },
              [
                r.expandable &&
                  h(
                    'span',
                    { class: c.indicator, 'data-branch': '', 'aria-hidden': true },
                    props.renderIndicator
                      ? h('span', props.renderIndicator(r.record, !!r.expanded))
                      : (slots.indicator?.() ?? h('span', '⌄')),
                  ),
                props.checkable &&
                  h(
                    'span',
                    { 'data-slot': 'tree-checkbox', 'aria-hidden': true },
                    props.renderCheckbox?.(r.record, state) ??
                      slots.checkbox?.({
                        state,
                        blocked: !!(props.disabled || r.record.disabled || r.record.checkDisabled),
                      }) ??
                      h('input', {
                        type: 'checkbox',
                        tabindex: -1,
                        checked: state === 'true',
                        indeterminate: state === 'mixed',
                        disabled: props.disabled || r.record.disabled || r.record.checkDisabled,
                        style: { pointerEvents: 'none', accentColor: 'currentColor' },
                      }),
                  ),
                props.renderLabel?.(r.record) ?? r.record.label,
                props.selectable && selected.value.includes(r.key) && props.renderSelectionMark
                  ? h('span', { 'aria-hidden': true }, props.renderSelectionMark(r.record))
                  : null,
              ],
            ),
            children.length
              ? h('ul', { role: 'group', class: c.group }, children.map(renderRow))
              : null,
          ],
        );
      };
      return h(
        'ul',
        {
          ref: root,
          class: c.root,
          role: 'tree',
          'aria-multiselectable': props.selectable ? props.multiple : undefined,
          'aria-disabled': props.disabled,
          tabindex: props.disabled ? -1 : 0,
          'aria-label': props.label,
          'aria-activedescendant': active.value ? id + '-' + rows.indexOf(active.value) : undefined,
          onKeydown: keydown,
        },
        model.value.childrenOf(-1).map(renderRow),
      );
    };
  },
});
