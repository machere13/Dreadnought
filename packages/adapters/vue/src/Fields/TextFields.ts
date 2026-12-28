import { observeTextArea } from '@dreadnought/dom';
import {
  watchPostEffect,
  defineComponent,
  h,
  ref,
  vModelText,
  withDirectives,
  nextTick,
  type PropType,
} from 'vue';
import { getInputState, getTextAreaState } from '@dreadnought/core';

const fieldProps = {
  modelValue: String,
  defaultValue: { type: String, default: '' },
  placeholder: String,
  name: String,
  maxLength: Number,
  allowClear: Boolean,
  clearLabel: String,
  clearContent: String,
  showCount: Boolean,
  disabled: Boolean,
  invalid: Boolean,
  required: Boolean,
  readOnly: Boolean,
};

export const inputProps = {
  ...fieldProps,
  min: Number,
  max: Number,
  step: Number,
  prefix: String,
  suffix: String,
  passwordToggle: { type: Boolean, default: true },
  passwordVisibilityContent: Object as PropType<{ show: string; hide: string }>,
  renderStepButton: Function as PropType<(direction: 'increase' | 'decrease') => string>,
  passwordVisibilityLabels: Object as PropType<{ show: string; hide: string }>,
  stepButtonLabels: Object as PropType<{ increase: string; decrease: string }>,
  type: {
    type: String as PropType<'text' | 'search' | 'email' | 'password' | 'tel' | 'url' | 'number'>,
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
    next = String(next);
    if (props.disabled || props.readOnly) return;
    if (props.modelValue === undefined) local.value = next;
    emit('update:modelValue', next);
    if (props.modelValue !== undefined)
      void nextTick(() => {
        if (
          control.value &&
          props.modelValue !== undefined &&
          control.value.value !== props.modelValue
        )
          control.value.value = props.modelValue;
      });
  }
  function extras(
    options: {
      allowClear: boolean;
      clearLabel?: string;
      clearContent?: string;
      showCount: boolean;
      maxLength?: number;
    },
    clear?: () => import('vue').VNode[],
  ) {
    const value = props.modelValue ?? local.value;
    return [
      options.allowClear && value && !props.disabled && !props.readOnly
        ? h(
            'button',
            {
              type: 'button',
              'data-slot': 'clear',
              'aria-label': options.clearLabel ?? 'Очистить',
              onClick: () => {
                update('');
                control.value?.focus();
              },
            },
            options.clearContent ?? clear?.() ?? '×',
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
  return { render, extras, control, local };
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
  setup(props, { attrs, emit, slots }) {
    const field = useField(props, emit);
    const revealed = ref(false);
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
          props.prefix ? h('span', { 'data-slot': 'prefix' }, props.prefix) : null,
          field.render('input', {
            ...rest,
            ...nativeProps(props, state),
            type: props.type === 'password' && revealed.value ? 'text' : props.type,
            min: props.min,
            max: props.max,
            step: props.step,
            'data-slot': 'control',
          }),
          ...field.extras(props, slots.clear),
          props.type === 'number' && !props.readOnly
            ? h(
                'span',
                { 'data-slot': 'step-controls' },
                [true, false].map((up) =>
                  h(
                    'button',
                    {
                      type: 'button',
                      disabled: state.disabled,
                      'aria-label': up
                        ? (props.stepButtonLabels?.increase ?? 'Увеличить')
                        : (props.stepButtonLabels?.decrease ?? 'Уменьшить'),
                      'data-slot': up ? 'step-increase' : 'step-decrease',
                      onClick: () => {
                        const input = field.control.value as HTMLInputElement;
                        if (input.step === 'any') return;
                        const old = input.value;
                        if (up) input.stepUp();
                        else input.stepDown();
                        if (input.value !== old)
                          input.dispatchEvent(new Event('input', { bubbles: true }));
                        input.focus();
                      },
                    },
                    props.renderStepButton?.(up ? 'increase' : 'decrease') ??
                      slots.step?.() ??
                      (up ? '+' : '−'),
                  ),
                ),
              )
            : null,
          props.type === 'password' && props.passwordToggle
            ? h(
                'button',
                {
                  type: 'button',
                  'data-slot': 'visibility-toggle',
                  disabled: props.disabled,
                  'aria-pressed': revealed.value,
                  'aria-label': revealed.value
                    ? (props.passwordVisibilityLabels?.hide ?? 'Скрыть пароль')
                    : (props.passwordVisibilityLabels?.show ?? 'Показать пароль'),
                  onClick: () => {
                    revealed.value = !revealed.value;
                    field.control.value?.focus();
                  },
                },
                revealed.value
                  ? (props.passwordVisibilityContent?.hide ?? slots.hide?.() ?? 'Скрыть')
                  : (props.passwordVisibilityContent?.show ?? slots.show?.() ?? 'Показать'),
              )
            : null,
          props.suffix ? h('span', { 'data-slot': 'suffix' }, props.suffix) : null,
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
  setup(props, { attrs, emit, slots }) {
    const field = useField(props, emit);
    watchPostEffect((cleanup) => {
      const area = field.control.value;
      if (area?.tagName !== 'TEXTAREA' || !props.autoSize) return;
      void (props.modelValue ?? field.local.value);
      const state = getTextAreaState(props);
      cleanup(observeTextArea(area as HTMLTextAreaElement, state));
    });
    return () => {
      const state = getTextAreaState(props);
      const area = field.render('textarea', {
        ...attrs,
        ...nativeProps(props, state),
        rows: state.autoSize ? 1 : state.rows,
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
      return h('div', { 'data-ui': 'text-area-field' }, [
        area,
        ...field.extras(props, slots.clear),
      ]);
    };
  },
});
