import { type VNode, type SlotsType, defineComponent, h, type PropType } from 'vue';
import { useButton } from './useButton.ts';

export const buttonProps = {
  disabled: Boolean,
  loading: Boolean,
  href: String,
  name: String,
  value: [String, Number],
  target: String,
  tabindex: [Number, String],
  type: { type: String as PropType<'button' | 'submit' | 'reset'>, default: 'button' },
  iconPosition: String as PropType<'start' | 'end'>,
};

export const ButtonAdapter = defineComponent({
  name: 'ButtonAdapter',
  inheritAttrs: false,
  slots: Object as SlotsType<{ default: () => VNode[]; icon: () => VNode[] }>,
  props: buttonProps,
  emits: { click: (_event: MouseEvent) => true },
  setup(props, { attrs, emit, slots }) {
    const { state, activate } = useButton(props);
    return () => {
      const { actionBlocked, busy, ariaDisabled, disabled } = state.value;
      const link = props.href !== undefined;
      const icon =
        slots.icon && h('span', { 'data-slot': 'icon', 'aria-hidden': 'true' }, slots.icon());
      const label = slots.default && h('span', { 'data-slot': 'label' }, slots.default());
      return h(
        link ? 'a' : 'button',
        {
          ...attrs,
          name: props.name,
          tabindex: props.tabindex,
          ...(link ? { target: props.target } : { value: props.value }),
          ...(link
            ? {
                href: actionBlocked ? undefined : props.href,
                ...(actionBlocked && { role: 'link', tabindex: busy ? 0 : -1 }),
              }
            : { disabled, type: props.type ?? 'button' }),
          'data-ui': 'button',
          'data-loading': busy ? '' : undefined,
          'aria-busy': busy || undefined,
          'aria-disabled': (link ? actionBlocked : ariaDisabled) || undefined,
          onClick(event: MouseEvent) {
            if (activate(event)) emit('click', event);
          },
        },
        props.iconPosition === 'end' ? [label, icon] : [icon, label],
      );
    };
  },
});
