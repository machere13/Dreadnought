import { DnIcon } from './Icon.ts';
import { defineComponent, h, type VNode, type SlotsType } from 'vue';
import {
  modalPresentation,
  buttonPresentation,
  drawerPresentation,
  floatingPanelPresentation,
  sliderPresentation,
  commandPalettePresentation,
} from '@dreadnought/ui';
const closeButton = [
  buttonPresentation.root,
  buttonPresentation.variants.ghosted,
  buttonPresentation.sizes.compact,
].join(' ');
const windowStyles = {
  ...modalPresentation,
  close: closeButton,
  modalClose: modalPresentation.close,
};
import { ModalAdapter, modalProps, modalEmits } from '@dreadnought/vue/unstyled';
export const DnModal = defineComponent({
  props: modalProps,
  slots: Object as SlotsType<{
    trigger?: (props: { open: () => void; expanded: boolean; disabled: boolean }) => VNode[];
    default: () => VNode[];
    footer?: () => VNode[];
  }>,
  emits: modalEmits,
  setup(props, { emit, slots }) {
    return () =>
      h(
        ModalAdapter,
        {
          ...props,
          classes: windowStyles,
          onOpenChange: (v: boolean) => emit('openChange', v),
        },
        { ...slots, closeIcon: () => h(DnIcon, { name: 'close' }) },
      );
  },
});
import { DrawerAdapter, drawerProps, drawerEmits } from '@dreadnought/vue/unstyled';
export const DnDrawer = defineComponent({
  props: drawerProps,
  slots: Object as SlotsType<{
    trigger?: (props: { open: () => void; expanded: boolean; disabled: boolean }) => VNode[];
    default: () => VNode[];
  }>,
  emits: drawerEmits,
  setup(props, { emit, slots }) {
    return () =>
      h(
        DrawerAdapter,
        {
          ...props,
          classes: { ...windowStyles, ...drawerPresentation },
          onOpenChange: (v: boolean) => emit('openChange', v),
        },
        slots,
      );
  },
});
import {
  CommandPaletteAdapter,
  commandPaletteProps,
  commandPaletteEmits,
} from '@dreadnought/vue/unstyled';
export const DnCommandPalette = defineComponent({
  props: commandPaletteProps,
  emits: commandPaletteEmits,
  slots: Object as SlotsType<{
    trigger?: (props: { open: () => void; expanded: boolean; disabled: boolean }) => VNode[];
  }>,
  setup(props, { emit, slots }) {
    return () =>
      h(
        CommandPaletteAdapter,
        {
          ...props,
          classes: {
            root: modalPresentation.root + ' ' + commandPalettePresentation.root,
            closeHint: commandPalettePresentation.closeHint,
          },
          onOpenChange: (v: boolean) => emit('openChange', v),
          onQueryChange: (v: string) => emit('queryChange', v),
          onCommandSelected: (item) => emit('commandSelected', item),
          onSelectItem: (v: string) => emit('selectItem', v),
        },
        {
          ...slots,
          closeIcon: () =>
            h('span', { class: commandPalettePresentation.closeHint, 'aria-hidden': 'true' }, [
              h('kbd', 'Esc'),
              h(DnIcon, { name: 'close' }),
            ]),
        },
      );
  },
});
import {
  FloatingPanelAdapter,
  floatingPanelProps,
  floatingPanelEmits,
} from '@dreadnought/vue/unstyled';
export const DnFloatingPanel = defineComponent({
  props: floatingPanelProps,
  slots: Object as SlotsType<{
    trigger?: (props: { open: () => void; expanded: boolean; disabled: boolean }) => VNode[];
    default: () => VNode[];
    footer?: () => VNode[];
  }>,
  emits: floatingPanelEmits,
  setup(props, { emit, slots }) {
    return () =>
      h(
        FloatingPanelAdapter,
        {
          ...props,
          classes: {
            ...floatingPanelPresentation,
            close: closeButton,
            root: floatingPanelPresentation.panel,
          },
          onOpenChange: (v: boolean) => emit('openChange', v),
        },
        slots,
      );
  },
});
import { SliderAdapter, sliderProps, sliderEmits } from '@dreadnought/vue/unstyled';
export const DnSlider = defineComponent({
  methods: {
    getControl(): HTMLDivElement | null {
      return this.$el ?? null;
    },
  },
  props: sliderProps,
  emits: sliderEmits,
  setup(props, { emit, slots }) {
    return () =>
      h(
        SliderAdapter,
        {
          ...props,
          classes: { root: sliderPresentation.root },
          onValuesChange: (v: [number, number]) => emit('valuesChange', v),
          onValueChange: (v: number) => emit('valueChange', v),
        },
        slots,
      );
  },
});
