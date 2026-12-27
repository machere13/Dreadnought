import type { ChoiceSlotProps } from '@dreadnought/dom';
import {
  type VNode,
  type PropType,
  type SlotsType,
  defineComponent,
  h,
  nextTick,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  ref,
} from 'vue';
import { useSwitch } from './useSwitch.ts';

export const switchProps = {
  slotProps: Object as PropType<ChoiceSlotProps>,
  name: String,
  value: [String, Number],
  modelValue: { type: Boolean, default: undefined },
  defaultChecked: Boolean,
  invalid: Boolean,
  disabled: Boolean,
  required: Boolean,
  loading: Boolean,
};

export const SwitchAdapter = defineComponent({
  name: 'SwitchAdapter',
  inheritAttrs: false,
  slots: Object as SlotsType<{ default: () => VNode[]; indicator: () => VNode[] }>,
  props: switchProps,
  emits: { blur: (_event: FocusEvent) => true, 'update:modelValue': (_checked: boolean) => true },
  setup(props, { attrs, slots, emit }) {
    const { state, change, reset } = useSwitch(props, (value) => emit('update:modelValue', value));
    const control = ref<HTMLInputElement>();
    let form: HTMLFormElement | null = null;
    function sync() {
      if (control.value) control.value.checked = state.value.checked;
    }
    function onReset(event: Event) {
      nextTick(() => {
        if (event.defaultPrevented || !control.value) return;
        reset();
        sync();
      });
    }
    function connect() {
      const owner = control.value?.form ?? null;
      if (owner === form) return;
      form?.removeEventListener('reset', onReset);
      form = owner;
      form?.addEventListener('reset', onReset);
    }
    onMounted(connect);
    onUpdated(connect);
    onBeforeUnmount(() => form?.removeEventListener('reset', onReset));
    return () => {
      const { class: classes, style, ...inputAttrs } = attrs;
      const { checked, disabled, required, invalid } = state.value;
      return h(
        'label',
        {
          id: props.slotProps?.label?.id,
          title: props.slotProps?.label?.title,
          class: [classes, props.slotProps?.label?.className],
          style,
          'data-ui': 'switch',
          'data-disabled': disabled ? '' : undefined,
          'data-invalid': invalid ? '' : undefined,
          'data-loading': props.loading ? '' : undefined,
        },
        [
          h('input', {
            ...inputAttrs,
            name: props.name,
            ...(props.value === undefined ? {} : { value: props.value }),
            onBlur: (event: FocusEvent) => emit('blur', event),
            ref: control,
            type: 'checkbox',
            role: 'switch',
            checked,
            disabled,
            required,
            'data-slot': 'control',
            'aria-invalid': invalid || attrs['aria-invalid'],
            'aria-busy': props.loading || attrs['aria-busy'],
            'aria-disabled': props.loading || attrs['aria-disabled'],
            onClickCapture(event: MouseEvent) {
              if (props.loading) {
                event.preventDefault();
                event.stopPropagation();
              }
            },
            onInput(event: Event) {
              change((event.target as HTMLInputElement).checked);
              nextTick(sync);
            },
          }),
          h(
            'span',
            {
              'data-slot': 'indicator',
              class: props.slotProps?.indicator?.className,
              id: props.slotProps?.indicator?.id,
              title: props.slotProps?.indicator?.title,
              'aria-hidden': 'true',
            },
            slots.indicator?.(),
          ),
          slots.default && h('span', { 'data-slot': 'label' }, slots.default()),
        ],
      );
    };
  },
});
