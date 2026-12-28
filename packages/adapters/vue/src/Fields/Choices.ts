import type { ChoiceSlotProps } from '@dreadnought/dom';
import { mountSelect, restoreRadio, type SelectSettings } from '@dreadnought/dom';
import { useField } from '../fieldHost.ts';
import { defineComponent, h, type PropType, type SlotsType, type VNode, nextTick } from 'vue';
import { getCheckableState, getSelectState } from '@dreadnought/core';

const common = {
  name: String,
  disabled: Boolean,
  invalid: Boolean,
  required: Boolean,
  label: String,
} as const;
export const checkboxProps = {
  slotProps: Object as PropType<ChoiceSlotProps>,
  indeterminate: Boolean,
  ...common,
  modelValue: { type: Boolean, default: undefined },
  defaultChecked: Boolean,
  value: String,
} as const;
export const radioProps = {
  slotProps: Object as PropType<ChoiceSlotProps>,
  ...common,
  modelValue: String,
  defaultChecked: Boolean,
  value: { type: String, required: true },
  name: { type: String, required: true },
} as const;
export const selectProps = {
  slotProps: Object as PropType<
    Partial<
      Record<
        'root' | 'popup' | 'control' | 'selection' | 'indicator' | 'clear' | 'option',
        { className?: string; title?: string }
      >
    >
  >,
  ...common,
  modelValue: String,
  multiple: Boolean,
  values: Array as PropType<readonly string[]>,
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  defaultValue: [String, Array] as PropType<SelectSettings['defaultValue']>,
  virtual: [Boolean, Object] as PropType<SelectSettings['virtual']>,
  maxTagCount: Number,
  placement: String as PropType<SelectSettings['placement']>,
  autoAdjustOverflow: { type: Boolean, default: true },
  emptyContent: String,
  loadingContent: String,
  clearLabel: String,
  clearContent: String,
  removeContent: String,
  indicator: String,
  optionRender: Function as PropType<SelectSettings['optionRender']>,
  tagRender: Function as PropType<SelectSettings['tagRender']>,
  removeLabel: Function as PropType<SelectSettings['removeLabel']>,
  showSearch: Boolean,
  allowClear: Boolean,
  loading: Boolean,
  maxCount: Number,
  filterOption: {
    type: [Boolean, Function] as PropType<SelectSettings['filterOption']>,
    default: true,
  },
  optionFilterProp: [String, Array] as PropType<SelectSettings['optionFilterProp']>,
  filterSort: Function as PropType<SelectSettings['filterSort']>,
  placeholder: String,
  options: {
    type: Array as PropType<SelectSettings['options']>,
    required: true,
  },
} as const;
function attributes(props: {
  name?: string;
  disabled: boolean;
  required: boolean;
  invalid: boolean;
  label?: string;
}) {
  return {
    name: props.name,
    disabled: props.disabled,
    required: props.required,
    'aria-label': props.label,
    'aria-invalid': props.invalid || undefined,
  };
}
function choice(
  type: 'checkbox' | 'radio',
  props: Parameters<typeof attributes>[0] & {
    value?: string;
    indeterminate?: boolean;
    slotProps?: ChoiceSlotProps;
    modelValue?: boolean | string;
    defaultChecked?: boolean;
  },
  checked: boolean,
  change: (checked: boolean) => void,
  children: VNode[] | undefined,
  mark: VNode,
) {
  const state = getCheckableState({ ...props, checked });
  return h(
    'label',
    {
      'data-ui': type,
      id: props.slotProps?.label?.id,
      title: props.slotProps?.label?.title,
      class: props.slotProps?.label?.className,
      'data-disabled': state.disabled ? '' : undefined,
      'data-invalid': state.invalid ? '' : undefined,
    },
    [
      h('input', {
        ...attributes(props),
        type,
        'data-slot': 'control',
        checked: state.checked,
        defaultChecked: state.checked,
        indeterminate: props.indeterminate ?? false,
        'aria-checked': props.indeterminate ? 'mixed' : undefined,
        value: props.value ?? 'on',
        onChange(event: Event) {
          const el = event.target as HTMLInputElement;
          if (!state.disabled) change(el.checked);
          void nextTick(() => {
            if (type === 'radio') {
              restoreRadio(el, props.modelValue as string | undefined);
            } else {
              if (props.modelValue !== undefined) el.checked = Boolean(props.modelValue);
              el.indeterminate = props.indeterminate ?? false;
            }
          });
        },
      }),
      h(
        'span',
        {
          'aria-hidden': 'true',
          'data-slot': 'indicator',
          class: props.slotProps?.indicator?.className,
          id: props.slotProps?.indicator?.id,
          title: props.slotProps?.indicator?.title,
        },
        [props.indeterminate ? h('span', { 'data-slot': 'mixed-mark' }) : mark],
      ),
      h('span', { 'data-slot': 'label' }, children),
    ],
  );
}
export const CheckboxAdapter = defineComponent({
  props: checkboxProps,
  slots: Object as SlotsType<{ default: () => VNode[]; check?: () => VNode }>,
  emits: { 'update:modelValue': (v: boolean) => typeof v === 'boolean' },
  setup(props, { emit, slots }) {
    return () =>
      choice(
        'checkbox',
        props,
        props.modelValue ?? props.defaultChecked,
        (v) => emit('update:modelValue', v),
        slots.default?.(),
        slots.check?.() ??
          h(
            'svg',
            {
              viewBox: '0 0 16 16',
              width: 14,
              height: 14,
              fill: 'none',
              stroke: 'currentColor',
              'stroke-width': 2,
            },
            [h('path', { d: 'M3 8l3 3 7-7' })],
          ),
      );
  },
});
export const RadioAdapter = defineComponent({
  props: radioProps,
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  emits: { 'update:modelValue': (v: string) => typeof v === 'string' },
  setup(props, { emit, slots }) {
    return () =>
      choice(
        'radio',
        props,
        props.modelValue === undefined ? props.defaultChecked : props.modelValue === props.value,
        () => emit('update:modelValue', props.value),
        slots.default?.(),
        h('span', { 'data-slot': 'dot' }),
      );
  },
});
export const selectEmits = {
  'update:modelValue': (v: string) => typeof v === 'string',
  'update:values': (v: string[]) => Array.isArray(v),
  search: (v: string) => typeof v === 'string',
  openChange: (v: boolean) => typeof v === 'boolean',
};
const selectBindingProps = {
  ...selectProps,
  classes: Object as PropType<SelectSettings['classes']>,
};
const SelectField = defineComponent({
  props: selectBindingProps,
  emits: selectEmits,
  setup(props, { emit }) {
    return useField(
      (root) =>
        mountSelect(root, {
          change: (v) =>
            Array.isArray(v) ? emit('update:values', v) : emit('update:modelValue', v),
          open: (v) => emit('openChange', v),
          search: (v) => emit('search', v),
        }),
      () => ({ ...props, value: props.multiple ? props.values : props.modelValue }),
    );
  },
});
export const SelectAdapter = defineComponent({
  props: selectBindingProps,
  emits: selectEmits,
  setup(props, { emit, attrs }) {
    return () => {
      if (
        props.multiple ||
        props.showSearch ||
        props.allowClear ||
        props.loading ||
        props.open !== undefined ||
        props.defaultValue !== undefined ||
        props.maxTagCount !== undefined ||
        !props.autoAdjustOverflow ||
        props.defaultOpen ||
        props.virtual ||
        props.placement ||
        props.emptyContent ||
        props.loadingContent ||
        props.clearLabel ||
        props.clearContent !== undefined ||
        props.removeContent !== undefined ||
        props.indicator !== undefined ||
        props.removeLabel ||
        props.tagRender ||
        props.optionRender ||
        props.slotProps ||
        props.options.some((o) => 'options' in o)
      )
        return h(SelectField, {
          ...props,
          label: props.label ?? (attrs['aria-label'] as string | undefined),
          'onUpdate:modelValue': (v: string) => emit('update:modelValue', v),
          'onUpdate:values': (v: string[]) => emit('update:values', v),
          onSearch: (v: string) => emit('search', v),
          onOpenChange: (v: boolean) => emit('openChange', v),
        });
      const state = getSelectState({ ...props, value: props.modelValue || null });
      return h(
        'select',
        {
          ...attributes(props),
          class: props.classes?.root,
          value: props.modelValue ?? '',
          onChange(event: Event) {
            const el = event.target as HTMLSelectElement;
            if (!state.disabled && state.options.some((o) => o.value === el.value && !o.disabled))
              emit('update:modelValue', el.value);
            void nextTick(() => {
              el.value = props.modelValue ?? '';
            });
          },
        },
        [
          h('option', { disabled: true, value: '' }, props.placeholder ?? ''),
          ...state.options.map((o) =>
            h('option', { key: o.value, value: o.value, disabled: o.disabled }, o.label),
          ),
        ],
      );
    };
  },
});
