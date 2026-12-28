import { DnIcon } from './Icon.ts';
import type { NavigationItem } from '@dreadnought/vue/unstyled';
import { CheckboxAdapter } from '@dreadnought/vue/unstyled';
import { checkboxPresentation, mergeSlotClasses } from '@dreadnought/ui';
import { type PropType, defineComponent, h, type VNode, type SlotsType } from 'vue';
import {
  accordionPresentation,
  tabsPresentation,
  stepsPresentation,
  treePresentation,
} from '@dreadnought/ui';
import { AccordionAdapter, accordionProps, accordionEmits } from '@dreadnought/vue/unstyled';
export const DnAccordion = defineComponent({
  props: accordionProps,
  emits: accordionEmits,
  slots: Object as SlotsType<{ panel?: (item: NavigationItem) => VNode[] }>,
  setup(props, { slots, emit }) {
    return () =>
      h(
        AccordionAdapter,
        {
          ...props,
          classes: accordionPresentation,
          onExpandedChange: (v: string[]) => emit('expandedChange', v),
        },
        { indicator: () => [h(DnIcon, { name: 'down' })], ...slots },
      );
  },
});
import { TabsAdapter, tabsProps, tabsEmits } from '@dreadnought/vue/unstyled';
export const DnTabs = defineComponent({
  props: tabsProps,
  slots: Object as SlotsType<{
    default?: () => VNode[];
    panel?: (item: NavigationItem) => VNode[];
  }>,
  emits: tabsEmits,
  setup(props, { slots, emit }) {
    return () =>
      h(
        TabsAdapter,
        {
          ...props,
          classes: tabsPresentation,
          onValueChange: (v: string) => emit('valueChange', v),
        },
        slots,
      );
  },
});
import { StepsAdapter, stepsProps, stepsEmits } from '@dreadnought/vue/unstyled';
export const DnSteps = defineComponent({
  props: stepsProps,
  emits: stepsEmits,
  setup(props, { slots, emit }) {
    return () =>
      h(
        StepsAdapter,
        {
          ...props,
          classes: stepsPresentation,
          onCurrentChange: (v: number) => emit('currentChange', v),
        },
        {
          complete: () => [
            h('span', { 'aria-hidden': true, 'data-slot': 'complete-indicator' }, [
              h(DnIcon, { name: 'check' }),
            ]),
          ],
          ...slots,
        },
      );
  },
});
import { TreeAdapter, treeProps, treeEmits } from '@dreadnought/vue/unstyled';
export const DnTree = defineComponent({
  props: {
    ...treeProps,
    slotClassNames: Object as PropType<Partial<Record<keyof typeof treePresentation, string>>>,
  },
  emits: treeEmits,
  setup(props, { slots, emit }) {
    return () => {
      const { slotClassNames, ...adapterProps } = props;
      const classes = mergeSlotClasses(treePresentation, slotClassNames);
      return h(
        TreeAdapter,
        {
          ...adapterProps,
          classes,
          onValueChange: (v: string) => emit('valueChange', v),
          onExpandedChange: (v: string[]) => emit('expandedChange', v),
          onSelectedKeysChange: (v: string[]) => emit('selectedKeysChange', v),
          onCheckedChange: (v: string[]) => emit('checkedChange', v),
        },
        {
          indicator: () => [h(DnIcon, { name: 'down' })],
          checkbox: ({ state, blocked }: { state: string; blocked: boolean }) =>
            h('span', { inert: true, style: { display: 'contents' } }, [
              h(
                CheckboxAdapter,
                {
                  class: checkboxPresentation.root,
                  modelValue: state === 'true',
                  indeterminate: state === 'mixed',
                  disabled: blocked,
                },
                { check: () => h(DnIcon, { name: 'check' }) },
              ),
            ]),
          ...slots,
        },
      );
    };
  },
});
