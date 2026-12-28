import { defineComponent, h, type VNode, type SlotsType } from 'vue';
import {
  tooltipPresentation,
  popoverPresentation,
  buttonPresentation,
  menuPresentation,
  dropdownPresentation,
} from '@dreadnought/ui';
const actions = {
  trigger: buttonPresentation.root + ' ' + buttonPresentation.variants.outlined,
  primary: buttonPresentation.root + ' ' + buttonPresentation.variants.primary,
};
const confirmationClasses = {
  ...actions,
  root: [popoverPresentation.root, popoverPresentation.confirmation].join(' '),
  cancel: [
    buttonPresentation.root,
    buttonPresentation.variants.secondary,
    buttonPresentation.sizes.compact,
  ].join(' '),
  primary: [
    buttonPresentation.root,
    buttonPresentation.variants.primary,
    buttonPresentation.sizes.compact,
  ].join(' '),
};
const menuClasses = { ...menuPresentation, menu: menuPresentation.root };
import { TooltipAdapter, tooltipProps, tooltipEmits } from '@dreadnought/vue/unstyled';
export const DnTooltip = defineComponent({
  props: tooltipProps,
  emits: tooltipEmits,
  slots: Object as SlotsType<{ trigger?: () => VNode[] }>,
  setup(props, { emit, slots }) {
    return () =>
      h(
        TooltipAdapter,
        {
          ...props,
          classes: { ...actions, ...tooltipPresentation },
          onOpenChange: (v: boolean) => emit('openChange', v),
        },
        slots,
      );
  },
});
import { PopoverAdapter, popoverProps, popoverEmits } from '@dreadnought/vue/unstyled';
export const DnPopover = defineComponent({
  props: popoverProps,
  slots: Object as SlotsType<{ default: () => VNode[]; trigger?: () => VNode[] }>,
  emits: popoverEmits,
  setup(props, { emit, slots }) {
    return () =>
      h(
        PopoverAdapter,
        {
          ...props,
          classes: { ...actions, ...popoverPresentation },
          onOpenChange: (v: boolean) => emit('openChange', v),
        },
        slots,
      );
  },
});
import { PopconfirmAdapter, popconfirmProps, popconfirmEmits } from '@dreadnought/vue/unstyled';
export const DnPopconfirm = defineComponent({
  props: popconfirmProps,
  emits: popconfirmEmits,
  slots: Object as SlotsType<{ trigger?: () => VNode[] }>,
  setup(props, { emit, slots }) {
    return () =>
      h(
        PopconfirmAdapter,
        {
          ...props,
          classes: confirmationClasses,
          onOpenChange: (v: boolean) => emit('openChange', v),
          onConfirm: () => emit('confirm'),
          onCancel: () => emit('cancel'),
        },
        slots,
      );
  },
});
import { MenuAdapter, menuProps, menuEmits } from '@dreadnought/vue/unstyled';
export const DnMenu = defineComponent({
  props: menuProps,
  emits: menuEmits,
  setup(props, { emit, slots }) {
    return () =>
      h(
        MenuAdapter,
        {
          ...props,
          classes: menuClasses,
          onOpenKeysChange: (keys: string[]) => emit('openKeysChange', keys),
          onSelectItem: (v: string) => emit('selectItem', v),
        },
        slots,
      );
  },
});
import { DropdownAdapter, dropdownProps, dropdownEmits } from '@dreadnought/vue/unstyled';
export const DnDropdown = defineComponent({
  props: dropdownProps,
  emits: dropdownEmits,
  slots: Object as SlotsType<{ trigger?: () => VNode[] }>,
  setup(props, { emit, slots }) {
    return () =>
      h(
        DropdownAdapter,
        {
          ...props,
          classes: { ...actions, ...menuClasses, ...dropdownPresentation },
          onOpenChange: (v: boolean) => emit('openChange', v),
          onSelectItem: (v: string) => emit('selectItem', v),
        },
        slots,
      );
  },
});
