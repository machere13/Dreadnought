import {
  useSlots,
  useId,
  defineComponent,
  h,
  ref,
  watchPostEffect,
  computed,
  type PropType,
  type VNode,
  type SlotsType,
} from 'vue';
import {
  bindPaletteShortcut,
  mountSlider,
  floatPanel,
  enterDialog,
  drawerSize,
  type PanelPlacement,
} from '@dreadnought/dom';
import {
  getCommandPaletteState,
  type CommandPaletteFilter,
  type CommandPaletteItem,
} from '@dreadnought/core';

type Classes = Readonly<Record<string, string>>;
type WindowProps = {
  title: string;
  open?: boolean | undefined;
  defaultOpen: boolean;
  shortcut?: boolean;
  mountPolicy?: 'lazy' | 'eager' | 'unmount' | undefined;
  side?: string;
  classes?: Classes;
  disabled?: boolean;
  closable?: boolean;
  closeLabel?: string;
  closeIcon?: string;
  content?: string;
  footer?: string;
  placement?: string;
  size?: string | number;
  rootClassName?: string;
  rootStyle?: Record<string, string | number>;
  className?: string;
  closeOnEscape?: boolean;
  closeOnBackdrop?: boolean;
};
function windowView(
  props: WindowProps,
  change: (value: boolean) => void,
  content: (close: () => void) => VNode[] | undefined,
  floating = false,
  footerSlot?: (() => VNode[]) | undefined,
  palette = false,
) {
  const internal = ref(props.defaultOpen);
  const active = computed(() => !props.disabled && (props.open ?? internal.value));
  const visited = ref(active.value);
  function request(value: boolean) {
    if (props.open === undefined) internal.value = value;
    change(value);
  }
  const close = () => request(false);
  watchPostEffect((clean) => {
    if (active.value) visited.value = true;
    else if (props.shortcut && !props.disabled && typeof document !== 'undefined')
      clean(bindPaletteShortcut(document, () => request(true)));
  });
  const panel = ref<HTMLDialogElement>(),
    handle = ref<HTMLElement>();
  watchPostEffect((clean) => {
    if (!active.value || !panel.value) return;
    clean(
      floating
        ? floatPanel(panel.value, handle.value!, close, props.placement as PanelPlacement)
        : enterDialog(panel.value, close, props),
    );
  });
  const slots = useSlots();
  const open = () => {
    if (!props.disabled && (floating || !active.value)) request(!active.value);
  };
  const view = () => {
    if (
      props.disabled ||
      (!active.value &&
        !(props.mountPolicy === 'eager' || (props.mountPolicy === 'lazy' && visited.value)))
    )
      return null;
    const c = props.classes ?? {};
    const side = props.side && (props.placement ?? props.side);
    const footer = footerSlot?.() ?? props.footer;
    return h(
      floating ? 'section' : 'dialog',
      {
        ref: panel,
        'data-ui': floating ? 'floating-panel' : 'modal',
        'aria-label': props.title,
        role: floating ? 'region' : undefined,
        class: [
          floating && c.panel ? c.panel : c.root,
          side && c[side],
          !floating && props.rootClassName,
          props.className,
        ],
        style:
          floating && c.panel
            ? {}
            : floating
              ? {
                  position: 'fixed',
                  top: '20vh',
                  left: '10vw',
                  width: 'min(360px,100vw)',
                  maxWidth: '100vw',
                  maxHeight: '100dvh',
                  overflow: 'auto',
                  resize: 'both',
                  zIndex: 999,
                  ...props.rootStyle,
                }
              : side
                ? drawerSize(side, props.size)
                : undefined,
      },
      palette
        ? content(close)
        : [
            h(
              'header',
              {
                class: c.header,
                'data-slot': 'drawer-header',
                style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
              },
              [
                h(
                  'h2',
                  {
                    class: c.title,
                    ref: handle,
                    tabindex: floating ? 0 : undefined,
                    style: floating ? { touchAction: 'none', cursor: 'move', flex: 1 } : undefined,
                  },
                  props.title,
                ),
                props.closable === false
                  ? null
                  : h(
                      'button',
                      {
                        type: 'button',
                        class: [c.close, !side && c.modalClose],
                        'aria-label': props.closeLabel,
                        onClick: close,
                      },
                      h(
                        'span',
                        { 'data-slot': side ? 'label' : 'icon' },
                        props.closeIcon ??
                          slots.closeIcon?.() ??
                          (floating && c.icon
                            ? h(
                                'span',
                                { class: c.icon, 'data-ui': 'icon', 'aria-hidden': true },
                                h(
                                  'svg',
                                  { viewBox: c.closeBox, fill: 'currentColor' },
                                  h('path', { d: c.closePath }),
                                ),
                              )
                            : '×'),
                      ),
                    ),
              ],
            ),
            h(
              'div',
              { class: c.body, 'data-slot': 'drawer-body' },
              content(close) ?? props.content,
            ),
            footer !== undefined && h('footer', { 'data-slot': 'footer', class: c.footer }, footer),
          ],
    );
  };
  return () => {
    const trigger = slots.trigger?.({ open, expanded: active.value, disabled: !!props.disabled });
    const c = props.classes;
    if (floating && c?.panel)
      return h(
        'div',
        {
          'data-ui': 'floating-panel-root',
          class: [c.root, c[props.placement ?? 'bottom-right'], props.rootClassName],
          style: props.rootStyle,
        },
        [view(), trigger ?? h('span', { hidden: true })],
      );
    return trigger ? [trigger, view()] : view();
  };
}
export const modalProps = {
  content: String,
  footer: String,
  mountPolicy: String as PropType<'lazy' | 'eager' | 'unmount'>,
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  closeLabel: { type: String, default: 'Закрыть' },
  closeIcon: String,
  closable: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  closeOnBackdrop: { type: Boolean, default: true },
  closeOnEscape: { type: Boolean, default: true },
  title: { type: String, required: true },
} as const;
export const modalEmits = { openChange: (_value: boolean) => true };
export const ModalAdapter = defineComponent({
  props: { ...modalProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{
    trigger?: (props: { open: () => void; expanded: boolean; disabled: boolean }) => VNode[];
    default: () => VNode[];
    closeIcon?: () => VNode[];
    footer?: () => VNode[];
  }>,
  emits: modalEmits,
  setup(props, { slots, emit }) {
    return windowView(
      props,
      (value) => emit('openChange', value),
      () => slots.default?.(),
      false,
      slots.footer,
    );
  },
});
export const drawerProps = {
  placement: String as PropType<'left' | 'right' | 'top' | 'bottom'>,
  size: [String, Number] as PropType<string | number>,
  content: String,
  mountPolicy: String as PropType<'lazy' | 'eager' | 'unmount'>,
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  closeLabel: { type: String, default: 'Закрыть' },
  closeIcon: String,
  closable: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  closeOnBackdrop: { type: Boolean, default: true },
  closeOnEscape: { type: Boolean, default: true },
  title: { type: String, required: true },
  side: { type: String as PropType<'left' | 'right' | 'top' | 'bottom'>, default: 'right' },
} as const;
export const drawerEmits = { openChange: (_value: boolean) => true };
export const DrawerAdapter = defineComponent({
  props: { ...drawerProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{
    trigger?: (props: { open: () => void; expanded: boolean; disabled: boolean }) => VNode[];
    default: () => VNode[];
  }>,
  emits: drawerEmits,
  setup(props, { slots, emit }) {
    return windowView(
      props,
      (value) => emit('openChange', value),
      () => slots.default?.(),
      false,
    );
  },
});
export const commandPaletteProps = {
  className: String,
  shortcut: Boolean,
  query: String,
  defaultQuery: { type: String, default: '' },
  loading: { type: Boolean, default: false },
  loadingContent: { type: String, default: 'Загрузка…' },
  emptyContent: { type: String, default: 'Ничего не найдено' },
  inputLabel: String,
  resultsLabel: { type: String, default: 'Результаты' },
  filter: { type: [Boolean, Function] as PropType<CommandPaletteFilter>, default: undefined },
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  closeLabel: { type: String, default: 'Закрыть' },
  closeIcon: String,
  closable: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  closeOnBackdrop: { type: Boolean, default: true },
  closeOnEscape: { type: Boolean, default: true },
  title: { type: String, required: true },
  items: { type: Array as PropType<readonly CommandPaletteItem[]>, required: true },
  placeholder: { type: String, default: 'Поиск команд' },
} as const;
export const commandPaletteEmits = {
  queryChange: (_v: string) => true,
  openChange: (_value: boolean) => true,
  commandSelected: (_item: CommandPaletteItem) => true,
  selectItem: (_value: string) => true,
};
export const CommandPaletteAdapter = defineComponent({
  props: { ...commandPaletteProps, classes: Object as PropType<Classes> },
  emits: commandPaletteEmits,
  slots: Object as SlotsType<{
    closeIcon?: () => VNode[];
    trigger?: (props: { open: () => void; expanded: boolean; disabled: boolean }) => VNode[];
  }>,
  setup(props, { emit }) {
    const id = 'dn-commands-' + useId();
    const slots = useSlots();
    const draft = ref(props.defaultQuery),
      query = computed(() => props.query ?? draft.value),
      active = ref('');
    const state = computed(() =>
      getCommandPaletteState({
        items: props.loading ? [] : props.items,
        filter: props.filter,
        query: query.value,
        activeValue: active.value,
      }),
    );
    function changeOpen(value: boolean) {
      active.value = '';
      emit('openChange', value);
    }
    function choose(item: CommandPaletteItem, requestClose: () => void) {
      if (item.disabled) return;
      requestClose();
      emit('selectItem', item.value);
      emit('commandSelected', item);
    }
    const optionIds = computed(
      () => new Map(state.value.items.map((item, index) => [item.value, id + '-' + index])),
    );
    const optionId = (item: CommandPaletteItem) => optionIds.value.get(item.value)!;
    return windowView(
      props,
      changeOpen,
      (close) => [
        h('div', { 'data-slot': 'palette' }, [
          h('h2', { 'data-slot': 'title' }, props.title),
          h('div', { 'data-slot': 'controls' }, [
            h('input', {
              role: 'combobox',
              type: 'text',
              autocomplete: 'off',
              'data-slot': 'query',
              'aria-autocomplete': 'list',
              'aria-expanded': Boolean(state.value.items.length),
              'aria-controls': id,
              'aria-activedescendant': state.value.activeItem
                ? optionId(state.value.activeItem)
                : undefined,
              autofocus: true,
              placeholder: props.placeholder,
              'aria-label': props.inputLabel ?? props.title,
              value: query.value,
              class: props.classes?.field,
              onInput: (e: Event) => {
                const next = (e.target as HTMLInputElement).value;
                if (props.query === undefined) draft.value = next;
                else (e.target as HTMLInputElement).value = props.query;
                emit('queryChange', next);
                active.value = '';
              },
              onKeydown: (e: KeyboardEvent) => {
                if (
                  e.defaultPrevented ||
                  e.isComposing ||
                  e.keyCode === 229 ||
                  e.ctrlKey ||
                  e.altKey ||
                  e.metaKey ||
                  e.shiftKey
                )
                  return;
                if (e.key === 'Enter' && state.value.activeItem) {
                  e.preventDefault();
                  if (!e.repeat) choose(state.value.activeItem, close);
                }
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  active.value =
                    state.value.navigate(e.key === 'ArrowDown' ? 'next' : 'previous') ?? '';
                  const item = state.value.activeItem;
                  if (item)
                    (e.target as HTMLElement).ownerDocument
                      .getElementById(optionId(item))
                      ?.scrollIntoView?.({ block: 'nearest' });
                }
              },
            }),
            props.closable &&
              h(
                'button',
                {
                  type: 'button',
                  'data-slot': 'close',
                  'aria-label': props.closeLabel,
                  onClick: close,
                },
                props.closeIcon ?? slots.closeIcon?.() ?? props.closeLabel,
              ),
          ]),
          h('div', { 'data-slot': 'results' }, [
            !state.value.items.length &&
              h(
                'div',
                { role: 'status', 'data-slot': 'status' },
                props.loading ? props.loadingContent : props.emptyContent,
              ),
            h(
              'div',
              {
                id,
                role: 'listbox',
                'aria-label': props.resultsLabel,
                'aria-busy': props.loading,
                hidden: !state.value.items.length,
              },
              [...state.value.groups].map(([group, items], index) =>
                h(
                  'div',
                  {
                    role: group ? 'group' : 'presentation',
                    'aria-labelledby': group ? id + '-group-' + index : undefined,
                  },
                  [
                    group &&
                      h('div', { id: id + '-group-' + index, 'data-slot': 'group-label' }, group),
                    ...items.map((item) =>
                      h(
                        'div',
                        {
                          key: item.value,
                          role: 'option',
                          id: optionId(item),
                          'aria-selected': item.value === state.value.activeItem?.value,
                          'aria-disabled': item.disabled || undefined,
                          'data-slot': 'option',
                          onMousedown: (e: MouseEvent) => e.preventDefault(),
                          onMousemove: () => {
                            if (!item.disabled) active.value = item.value;
                          },
                          onClick: (e: MouseEvent) => {
                            if (!e.defaultPrevented) choose(item, close);
                          },
                        },
                        [
                          h('span', { 'data-slot': 'label' }, item.label),
                          item.description &&
                            h('span', { 'data-slot': 'description' }, item.description),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ]),
        ]),
      ],
      false,
      undefined,
      true,
    );
  },
});
export const floatingPanelProps = {
  content: String,
  footer: String,
  placement: String as PropType<PanelPlacement>,
  rootClassName: String,
  rootStyle: Object as PropType<Record<string, string | number>>,
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  closeLabel: { type: String, default: 'Закрыть' },
  closeIcon: String,
  closable: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  title: { type: String, required: true },
} as const;
export const floatingPanelEmits = { openChange: (_value: boolean) => true };
export const FloatingPanelAdapter = defineComponent({
  props: { ...floatingPanelProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{
    trigger?: (props: { open: () => void; expanded: boolean; disabled: boolean }) => VNode[];
    default: () => VNode[];
    footer?: () => VNode[];
  }>,
  emits: floatingPanelEmits,
  setup(props, { slots, emit }) {
    return windowView(
      props,
      (value) => emit('openChange', value),
      () => slots.default?.(),
      true,
      slots.footer,
    );
  },
});
import { useField } from './fieldHost.ts';
export const sliderProps = {
  slotProps: Object as PropType<
    Partial<
      Record<
        'root' | 'rail' | 'track' | 'thumb' | 'mark' | 'field',
        { className?: string; title?: string }
      >
    >
  >,
  tooltip: {
    type: [Boolean, Object] as PropType<false | { formatter?: (value: number) => string }>,
    default: undefined,
  },
  renderThumb: Function as PropType<(value: number, index: 0 | 1) => string>,
  label: { type: String, required: true },
  value: Number,
  defaultValue: Number,
  name: String,
  form: String,
  range: Boolean,
  values: Array as unknown as PropType<readonly [number, number]>,
  defaultValues: Array as unknown as PropType<readonly [number, number]>,
  marks: Object as PropType<Readonly<Record<number, string>>>,
  orientation: { type: String as PropType<'vertical' | 'horizontal'>, default: 'horizontal' },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  step: { type: Number as PropType<number | null>, default: 1 },
  disabled: Boolean,
} as const;
export const sliderEmits = {
  valueChange: (_value: number) => true,
  valuesChange: (_value: [number, number]) => true,
};
export const SliderAdapter = defineComponent({
  props: { ...sliderProps, classes: Object as PropType<Classes> },
  emits: sliderEmits,
  setup(props, { emit }) {
    return useField(
      (root) =>
        mountSlider(root, (v) =>
          Array.isArray(v) ? emit('valuesChange', v) : emit('valueChange', v),
        ),
      () => ({ ...props }),
    );
  },
});
