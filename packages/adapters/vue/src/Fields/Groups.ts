import { defineComponent, h, ref, computed, useId, type PropType } from 'vue';
import { getSelectionValue } from '@dreadnought/core';
import { CheckboxAdapter, RadioAdapter } from './Choices.ts';

const common = {
  options: {
    type: Array as PropType<readonly { value: string; label: string; disabled?: boolean }[]>,
    required: true,
  },
  name: String,
  label: String,
  disabled: Boolean,
  invalid: Boolean,
} as const;
function checkedOptions(options: readonly { value: string }[]) {
  if (new Set(options.map((o) => o.value)).size !== options.length)
    throw Error('Group values must be unique');
}
export const checkboxGroupProps = {
  ...common,
  modelValue: Array as PropType<readonly string[]>,
  defaultValue: Array as PropType<readonly string[]>,
};
export const radioGroupProps = {
  ...common,
  modelValue: String,
  defaultValue: String,
  required: Boolean,
};
export const checkboxGroupEmits = {
  'update:modelValue': (value: string[]) => Array.isArray(value),
};
export const radioGroupEmits = {
  'update:modelValue': (value: string) => typeof value === 'string',
};

export const CheckboxGroupAdapter = defineComponent({
  props: { ...checkboxGroupProps, itemClass: String },
  emits: checkboxGroupEmits,
  setup(props, { emit, slots }) {
    const local = ref([...(props.defaultValue ?? [])]);
    const selected = computed(() => props.modelValue ?? local.value);
    return () => {
      checkedOptions(props.options);
      return h(
        'fieldset',
        { 'data-ui': 'checkbox-group', disabled: props.disabled, name: props.name },
        [
          props.label ? h('legend', props.label) : null,
          ...props.options.map((o) =>
            h(
              CheckboxAdapter,
              {
                key: o.value,
                class: props.itemClass,
                name: props.name,
                disabled: props.disabled || o.disabled,
                invalid: props.invalid,
                value: o.value,
                modelValue: selected.value.includes(o.value),
                'onUpdate:modelValue': (checked: boolean) => {
                  if (props.disabled || o.disabled) return;
                  const next = [
                    ...getSelectionValue(
                      selected.value,
                      { type: checked ? 'select' : 'deselect', value: o.value },
                      {},
                    ),
                  ];
                  if (props.modelValue === undefined) local.value = next;
                  emit('update:modelValue', next);
                },
              },
              { default: () => [h('span', o.label)], check: slots.check },
            ),
          ),
        ],
      );
    };
  },
});
export const RadioGroupAdapter = defineComponent({
  props: { ...radioGroupProps, itemClass: String },
  emits: radioGroupEmits,
  setup(props, { emit }) {
    const id = useId();
    const local = ref(props.defaultValue ?? '');
    return () => {
      checkedOptions(props.options);
      return h(
        'fieldset',
        {
          'data-ui': 'radio-group',
          role: 'radiogroup',
          disabled: props.disabled,
          name: props.name,
        },
        [
          props.label ? h('legend', props.label) : null,
          ...props.options.map((o) =>
            h(
              RadioAdapter,
              {
                key: o.value,
                class: props.itemClass,
                name: props.name ?? id,
                disabled: props.disabled || o.disabled,
                invalid: props.invalid,
                required: props.required,
                value: o.value,
                modelValue: props.modelValue ?? local.value,
                'onUpdate:modelValue': (next: string) => {
                  if (props.disabled || o.disabled) return;
                  if (props.modelValue === undefined) local.value = next;
                  emit('update:modelValue', next);
                },
              },
              { default: () => [h('span', o.label)] },
            ),
          ),
        ],
      );
    };
  },
});
