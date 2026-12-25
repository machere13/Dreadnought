import { defineComponent, h, ref, vModelText, withDirectives, type PropType } from 'vue';
import { getInputState, getTextAreaState } from '@dreadnought/core';

const fieldProps = {
  modelValue: String,
  defaultValue: { type: String, default: '' },
  placeholder: String,
  name: String,
  maxLength: Number,
  allowClear: Boolean,
  showCount: Boolean,
  disabled: Boolean,
  invalid: Boolean,
  required: Boolean,
  readOnly: Boolean,
};

export const inputProps = {
  ...fieldProps,
  type: {
    type: String as PropType<'text' | 'search' | 'email' | 'password' | 'tel' | 'url'>,
    default: 'text',
  },
};
export const textAreaProps = {
  ...fieldProps,
  autoSize: Boolean,
  minRows: Number,
  maxRows: Number,
  rows: { type: Number, default: 2 },
};
export const textFieldEmits = { 'update:modelValue': (_value: string) => true };

function useField(
  props: { modelValue?: string; defaultValue: string; disabled: boolean; readOnly: boolean },
  emit: (event: 'update:modelValue', value: string) => void,
) {
  const local = ref(props.defaultValue);
  const control = ref<HTMLInputElement | HTMLTextAreaElement>();
  function update(next: string) {
    if (props.disabled || props.readOnly) return;
    if (props.modelValue === undefined) local.value = next;
    emit('update:modelValue', next);
  }
  function extras(options: { allowClear: boolean; showCount: boolean; maxLength?: number }) {
    const value = props.modelValue ?? local.value;
    return [
      options.allowClear && value && !props.disabled && !props.readOnly
        ? h(
            'button',
            {
              type: 'button',
              'data-slot': 'clear',
              'aria-label': 'Очистить',
              onClick: () => {
                update('');
                control.value?.focus();
              },
            },
            '×',
          )
        : null,
      options.showCount
        ? h(
            'span',
            { 'data-slot': 'count' },
            options.maxLength === undefined
              ? String(value.length)
              : value.length + ' / ' + options.maxLength,
          )
        : null,
    ];
  }
  function render(tag: 'input' | 'textarea', attrs: Record<string, unknown>) {
    const value = props.modelValue ?? local.value;
    return withDirectives(
      h(tag, {
        ...attrs,
        ref: control,
        value,
        'onUpdate:modelValue': update,
      }),
      [[vModelText, value]],
    );
  }
  return { render, extras };
}

function nativeProps(
  props: { name?: string; placeholder?: string; maxLength?: number },
  state: ReturnType<typeof getInputState>,
) {
  return {
    name: props.name,
    placeholder: props.placeholder,
    maxlength: props.maxLength,
    disabled: state.disabled,
    readonly: state.readOnly,
    required: state.required,
    'aria-invalid': state.invalid || undefined,
  };
}

export const InputAdapter = defineComponent({
  name: 'InputAdapter',
  inheritAttrs: false,
  props: inputProps,
  emits: textFieldEmits,
  setup(props, { attrs, emit }) {
    const field = useField(props, emit);
    return () => {
      const state = getInputState(props);
      const { class: className, style, ...rest } = attrs;
      return h(
        'div',
        {
          class: className,
          style,
          'data-ui': 'input',
          'data-disabled': state.disabled ? '' : undefined,
          'data-invalid': state.invalid ? '' : undefined,
        },
        [
          field.render('input', {
            ...rest,
            ...nativeProps(props, state),
            type: props.type,
            'data-slot': 'control',
          }),
          ...field.extras(props),
        ],
      );
    };
  },
});

export const TextAreaAdapter = defineComponent({
  name: 'TextAreaAdapter',
  inheritAttrs: false,
  props: textAreaProps,
  emits: textFieldEmits,
  setup(props, { attrs, emit }) {
    const field = useField(props, emit);
    return () => {
      const state = getTextAreaState(props);
      const area = field.render('textarea', {
        ...attrs,
        ...nativeProps(props, state),
        rows: state.rows,
        'data-clearable': props.allowClear ? '' : undefined,
        'data-auto-size': state.autoSize ? '' : undefined,
        'data-min-rows': state.minRows ?? (state.autoSize ? state.rows : undefined),
        'data-max-rows': state.maxRows,
        style: [
          attrs.style,
          {
            '--dreadnought-text-area-min-rows': state.minRows ?? state.rows,
            '--dreadnought-text-area-max-rows': state.maxRows,
          },
        ],
        'data-ui': 'text-area',
      });
      return props.allowClear || props.showCount
        ? h('div', { 'data-ui': 'text-area-field' }, [area, ...field.extras(props)])
        : area;
    };
  },
});
