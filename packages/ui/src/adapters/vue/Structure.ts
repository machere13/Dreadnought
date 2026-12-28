import { DnIcon } from './Icon.ts';
import { mergeSlotClasses } from '@dreadnought/ui';
import { type PropType, defineComponent, h, type VNode, type SlotsType } from 'vue';
import {
  layoutPresentation,
  splitterPresentation,
  cardPresentation,
  toolbarPresentation,
  breadcrumbPresentation,
  buttonPresentation,
} from '@dreadnought/ui';
import { LayoutAdapter, layoutProps, layoutEmits } from '@dreadnought/vue/unstyled';
export const DnLayout = defineComponent({
  props: layoutProps,
  slots: Object as SlotsType<{
    header?: () => VNode[];
    sidebar?: () => VNode[];
    default?: () => VNode[];
    footer?: () => VNode[];
  }>,
  emits: layoutEmits,
  setup(props, { slots, emit }) {
    return () =>
      h(
        LayoutAdapter,
        {
          ...props,
          classes: layoutPresentation,
          onCollapsedChange: (v: boolean) => emit('collapsedChange', v),
        },
        { indicator: () => [h(DnIcon, { name: 'menu' })], ...slots },
      );
  },
});
import { SplitterAdapter, splitterProps, splitterEmits } from '@dreadnought/vue/unstyled';
export const DnSplitter = defineComponent({
  props: splitterProps,
  slots: Object as SlotsType<{ first?: () => VNode[]; default?: () => VNode[] }>,
  emits: splitterEmits,
  setup(props, { slots, emit }) {
    return () =>
      h(
        SplitterAdapter,
        {
          ...props,
          classes: splitterPresentation,
          onResizeEnd: (event) => emit('resizeEnd', event),
          onSizeChange: (v: number) => emit('sizeChange', v),
        },
        slots,
      );
  },
});
import { CardAdapter, cardProps, cardEmits } from '@dreadnought/vue/unstyled';
export const DnCard = defineComponent({
  props: {
    ...cardProps,
    slotClassNames: Object as PropType<Partial<Record<keyof typeof cardPresentation, string>>>,
  },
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
      const { slotClassNames, ...adapterProps } = props;
      const classes = mergeSlotClasses(cardPresentation, slotClassNames);
      return h(CardAdapter, { ...adapterProps, classes }, slots);
    };
  },
});
import { ToolbarAdapter, toolbarProps, toolbarEmits } from '@dreadnought/vue/unstyled';
export const DnToolbar = defineComponent({
  props: toolbarProps,
  emits: toolbarEmits,
  setup(props, { slots, emit }) {
    return () =>
      h(
        ToolbarAdapter,
        {
          ...props,
          classes: {
            root: toolbarPresentation.root,
            ...toolbarPresentation.orientations,
            action: [
              buttonPresentation.root,
              buttonPresentation.variants.ghosted,
              buttonPresentation.sizes.compact,
            ].join(' '),
          },
          onActivate: (v: string) => emit('activate', v),
        },
        slots,
      );
  },
});
import { BreadcrumbAdapter, breadcrumbProps, breadcrumbEmits } from '@dreadnought/vue/unstyled';
export const DnBreadcrumb = defineComponent({
  props: {
    ...breadcrumbProps,
    slotClassNames: Object as PropType<
      Partial<Record<keyof typeof breadcrumbPresentation, string>>
    >,
  },
  emits: breadcrumbEmits,
  setup(props, { slots }) {
    return () => {
      const { slotClassNames, ...adapterProps } = props;
      const classes = mergeSlotClasses(breadcrumbPresentation, slotClassNames);
      return h(BreadcrumbAdapter, { ...adapterProps, classes }, slots);
    };
  },
});
