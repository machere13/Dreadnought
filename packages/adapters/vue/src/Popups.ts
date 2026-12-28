import {
  defineComponent,
  h,
  ref,
  watchEffect,
  onBeforeUnmount,
  useId,
  useSlots,
  type PropType,
  type VNode,
  type SlotsType,
} from 'vue';
import { createPopupController, menuKeys, menuState, type NestedMenuEntry } from '@dreadnought/dom';
import type { TooltipPlacement } from '@dreadnought/core';

type Classes = Readonly<Record<string, string>>;
function usePopup(
  props: {
    label: string;
    title?: string;
    description?: string;
    initialFocus?: 'first' | 'selected';
    placement: TooltipPlacement;
    arrow?: boolean;
    autoAdjustOverflow: boolean;
    disabled: boolean;
    delay?: number;
    openDelay?: number;
    closeDelay?: number;
    describedBy?: string;
    open?: boolean;
    defaultOpen?: boolean;
    classes?: Classes;
  },
  tooltip: boolean,
  change: (v: boolean) => void,
  visible: (v: boolean) => void = () => {},
) {
  const slots = useSlots();
  const button = ref<HTMLButtonElement>(),
    panel = ref<HTMLElement>(),
    id = useId();
  let handler: ReturnType<typeof createPopupController> | undefined;
  watchEffect(
    () => {
      if (!button.value || !panel.value) return;
      handler ??= createPopupController(button.value, panel.value, change, visible);
      handler.update({
        tooltip,
        placement: props.placement,
        autoAdjustOverflow: props.autoAdjustOverflow,
        disabled: props.disabled,
        open: props.open,
        defaultOpen: props.defaultOpen,
        delay: props.openDelay ?? props.delay ?? 0,
        closeDelay: props.closeDelay,
        describedBy: props.describedBy,
      });
    },
    { flush: 'post' },
  );
  onBeforeUnmount(() => handler?.destroy());
  return {
    id,
    close: () => handler?.close(),
    render: (content: () => VNode[] | string | undefined) => [
      h(
        'button',
        {
          type: 'button',
          ref: button,
          'aria-label': props.label,
          class: props.classes?.trigger,
          disabled: props.disabled,
          'aria-haspopup': tooltip ? undefined : props.initialFocus ? 'menu' : 'dialog',
          'data-initial-focus': props.initialFocus,
        },
        slots.trigger?.() ?? props.label,
      ),
      h(
        'div',
        {
          ref: panel,
          'data-popup-arrow': props.arrow ? '' : undefined,
          id,
          hidden: true,
          class: props.classes?.root,
          role: tooltip ? 'tooltip' : props.initialFocus ? undefined : 'dialog',
          'data-ui': tooltip ? 'tooltip' : props.initialFocus ? 'dropdown' : 'popover',
          tabindex: -1,
          'aria-label': tooltip || props.title ? undefined : props.label,
          'aria-labelledby': props.title ? id + '-title' : undefined,
          'aria-describedby': props.title && props.description ? id + '-description' : undefined,
        },
        [
          content(),
          props.arrow
            ? h('span', {
                'aria-hidden': 'true',
                'data-ui': tooltip ? 'tooltip-arrow' : 'popover-arrow',
              })
            : null,
        ],
      ),
    ],
  };
}
const visibilityProps = {
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
} as const;
export const tooltipProps = {
  arrow: Boolean,
  describedBy: String,
  ...visibilityProps,
  openDelay: Number,
  closeDelay: Number,
  label: { type: String, required: true },
  placement: { type: String as PropType<TooltipPlacement>, default: 'bottom' },
  autoAdjustOverflow: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  description: { type: String, required: true },
  delay: { type: Number, default: 300 },
} as const;
export const tooltipEmits = { openChange: (_value: boolean) => true };
export const TooltipAdapter = defineComponent({
  props: { ...tooltipProps, classes: Object as PropType<Classes> },
  emits: tooltipEmits,
  slots: Object as SlotsType<{ trigger?: () => VNode[] }>,
  setup(props, { emit }) {
    const popup = usePopup(props, true, (v) => emit('openChange', v));
    return () => popup.render(() => props.description);
  },
});
export const popoverProps = {
  arrow: Boolean,
  ...visibilityProps,
  label: { type: String, required: true },
  placement: { type: String as PropType<TooltipPlacement>, default: 'bottom' },
  autoAdjustOverflow: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
} as const;
export const popoverEmits = { openChange: (_value: boolean) => true };
export const PopoverAdapter = defineComponent({
  props: { ...popoverProps, classes: Object as PropType<Classes> },
  slots: Object as SlotsType<{ default: () => VNode[]; trigger?: () => VNode[] }>,
  emits: popoverEmits,
  setup(props, { slots, emit }) {
    const popup = usePopup(props, false, (v) => emit('openChange', v));
    return () => popup.render(() => slots.default?.());
  },
});
export const popconfirmProps = {
  arrow: Boolean,
  description: String,
  pendingLabel: { type: String, default: 'Выполняется…' },
  errorMessage: { type: String, default: 'Не удалось выполнить действие. Повторите попытку' },
  label: { type: String, required: true },
  placement: { type: String as PropType<TooltipPlacement>, default: 'bottom' },
  autoAdjustOverflow: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  title: { type: String, required: true },
  confirmText: { type: String, default: 'Подтвердить' },
  cancelText: { type: String, default: 'Отмена' },
  confirmAction: { type: Function as PropType<() => void | Promise<void>> },
} as const;
export const popconfirmEmits = {
  openChange: (_value: boolean) => true,
  confirm: () => true,
  cancel: () => true,
};
export const PopconfirmAdapter = defineComponent({
  props: { ...popconfirmProps, classes: Object as PropType<Classes> },
  emits: popconfirmEmits,
  slots: Object as SlotsType<{ trigger?: () => VNode[] }>,
  setup(props, { emit }) {
    const pending = ref(false),
      error = ref('');
    const popup = usePopup(
      props,
      false,
      (v) => emit('openChange', v),
      () => {
        error.value = '';
      },
    );
    async function confirm() {
      if (pending.value) return;
      error.value = '';
      pending.value = true;
      try {
        await props.confirmAction?.();
        popup.close();
        emit('confirm');
      } catch {
        error.value = props.errorMessage;
      } finally {
        pending.value = false;
      }
    }
    return () =>
      popup.render(() => [
        h('div', { 'data-ui': 'popconfirm' }, [
          h('strong', { id: popup.id + '-title' }, props.title),
          props.description && h('div', { id: popup.id + '-description' }, props.description),
          error.value && h('div', { role: 'alert' }, error.value),
          h('div', { 'data-slot': 'actions' }, [
            h(
              'button',
              {
                type: 'button',
                class: props.classes?.cancel,
                disabled: pending.value,
                onClick: () => {
                  popup.close();
                  emit('cancel');
                },
              },
              props.cancelText,
            ),
            h(
              'button',
              {
                type: 'button',
                class: props.classes?.primary,
                'data-loading': pending.value || undefined,
                disabled: pending.value,
                onClick: confirm,
              },
              pending.value ? props.pendingLabel : props.confirmText,
            ),
          ]),
        ]),
      ]);
  },
});
export interface MenuNode extends NestedMenuEntry {}
export const menuProps = {
  renderIndicator: Function as PropType<(expanded: boolean, key: string) => string>,
  slotProps: Object as PropType<{
    item?: { className?: string; title?: string };
    renderSelectionMark?: (selected: boolean) => string;
  }>,
  mode: String as PropType<'actions' | 'navigation'>,
  openKeys: Array as PropType<readonly string[]>,
  defaultOpenKeys: Array as PropType<readonly string[]>,
  label: { type: String, required: true },
  items: { type: Array as PropType<readonly MenuNode[]>, required: true },
  value: { type: String, default: '' },
} as const;
export const menuEmits = {
  openKeysChange: (_keys: string[]) => true,
  selectItem: (_value: string) => true,
};
export const MenuAdapter = defineComponent({
  props: { ...menuProps, classes: Object as PropType<Classes> },
  emits: menuEmits,
  setup(props, { emit }) {
    const internal = ref(props.defaultOpenKeys ?? []);
    return () => {
      const rows = menuState(
        props.items,
        props.openKeys ?? internal.value,
        props.value,
        props.mode,
      );
      const c = props.classes ?? {};
      return h(
        'div',
        {
          'data-ui': 'menu',
          role: props.mode === 'navigation' ? 'navigation' : 'menu',
          'aria-label': props.label,
          class: c.menu,
          onKeydown: menuKeys,
        },
        rows.map((item, index) => {
          const key = item.value;
          if (item.type === 'divider')
            return h('div', { key, role: 'separator', 'data-slot': 'menu-divider' });
          if (item.type === 'group')
            return h('div', { key, class: c.groupLabel }, item.ariaLabel ?? item.label);
          const link = item.href !== undefined && !item.nextKeys;
          return h(
            'div',
            {
              key,
              role: 'none',
              'data-slot': 'menu-entry',
              style: { paddingInlineStart: item.depth * 16 + 'px' },
            },
            [
              item.group && item.group !== rows[index - 1]?.group
                ? h('div', { class: c.groupLabel }, item.group)
                : null,
              h(
                link ? 'a' : 'button',
                {
                  ...(link
                    ? {
                        href: item.disabled ? undefined : item.href,
                        target: item.target,
                        rel: item.rel,
                      }
                    : { type: 'button', disabled: item.disabled }),
                  class: [c.item, props.slotProps?.item?.className],
                  title: props.slotProps?.item?.title,
                  role: item.role,
                  tabindex: item.tabIndex,
                  'aria-label': item.ariaLabel,
                  'aria-current': item.current,
                  'aria-checked': item.checked,
                  'aria-expanded': item.expanded,
                  'aria-disabled': item.disabled,
                  'data-menu-key': key,
                  'data-menu-parent': item.parent,
                  onClick: () => {
                    if (item.disabled) return;
                    if (!item.nextKeys) return emit('selectItem', key);
                    if (props.openKeys === undefined) internal.value = item.nextKeys;
                    emit('openKeysChange', item.nextKeys);
                  },
                },
                [
                  h('span', { 'data-slot': 'menu-label' }, item.label),
                  props.slotProps?.renderSelectionMark
                    ? h(
                        'span',
                        { 'aria-hidden': 'true' },
                        props.slotProps.renderSelectionMark(props.value === item.value),
                      )
                    : null,
                  item.nextKeys
                    ? h(
                        'span',
                        { 'aria-hidden': 'true', 'data-slot': 'menu-indicator' },
                        props.renderIndicator?.(!!item.expanded, item.value) ??
                          (item.expanded ? '▾' : '▸'),
                      )
                    : null,
                ],
              ),
            ],
          );
        }),
      );
    };
  },
});
export const dropdownProps = {
  menuProps: Object as PropType<{ className?: string; label?: string; title?: string }>,
  arrow: Boolean,
  initialFocus: { type: String as PropType<'first' | 'selected'>, default: 'selected' },
  ...visibilityProps,
  label: { type: String, required: true },
  placement: { type: String as PropType<TooltipPlacement>, default: 'bottom' },
  autoAdjustOverflow: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  items: { type: Array as PropType<readonly MenuEntry[]>, required: true },
  value: { type: String, default: '' },
} as const;
export const dropdownEmits = {
  openChange: (_value: boolean) => true,
  selectItem: (_value: string) => true,
};
export const DropdownAdapter = defineComponent({
  props: { ...dropdownProps, classes: Object as PropType<Classes> },
  emits: dropdownEmits,
  slots: Object as SlotsType<{ trigger?: () => VNode[] }>,
  setup(props, { emit }) {
    const expanded = ref<readonly string[]>([]);
    const popup = usePopup(
      props,
      false,
      (v) => emit('openChange', v),
      (open) => {
        if (!open) expanded.value = [];
      },
    );
    return () =>
      popup.render(() => [
        h(MenuAdapter, {
          title: props.menuProps?.title,
          class: props.menuProps?.className,
          classes: props.classes,
          items: props.items,
          value: props.value,
          label: props.menuProps?.label ?? props.label,
          openKeys: expanded.value,
          onOpenKeysChange: (keys: string[]) => (expanded.value = keys),
          onSelectItem: (key: string) => {
            popup.close();
            emit('selectItem', key);
          },
        }),
      ]);
  },
});

export interface MenuEntry extends NestedMenuEntry {}
