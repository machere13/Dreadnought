import { DnIcon } from './Icon.ts';
export { DnIcon };
import { mergeSlotClasses } from '@dreadnought/ui';
import { defineComponent, h, type PropType, type VNode, type SlotsType } from 'vue';
import {
  emptyPresentation,
  skeletonPresentation,
  progressPresentation,
  alertPresentation,
  toastPresentation,
  checkboxPresentation,
  radioPresentation,
  selectPresentation,
  inputPresentation,
  textAreaPresentation,
  buttonPresentation,
  loaderPresentation,
  paginationPresentation,
  switchPresentation,
} from '@dreadnought/ui';
import type { PaginationChange } from '@dreadnought/vue/logic';
import {
  LoaderAdapter,
  loaderProps,
  CheckboxGroupAdapter,
  RadioGroupAdapter,
  checkboxGroupProps,
  radioGroupProps,
  checkboxGroupEmits,
  radioGroupEmits,
  EmptyAdapter,
  SkeletonAdapter,
  ProgressAdapter,
  emptyProps,
  skeletonProps,
  progressProps,
  AlertAdapter,
  ToastAdapter,
  ToastViewportAdapter,
  alertProps,
  alertEmits,
  toastProps,
  toastEmits,
  viewportProps,
  CheckboxAdapter,
  RadioAdapter,
  SelectAdapter,
  checkboxProps,
  radioProps,
  selectProps,
  selectEmits,
  InputAdapter,
  TextAreaAdapter,
  inputProps,
  textAreaProps,
  textFieldEmits,
  ButtonAdapter,
  buttonProps,
  PaginationAdapter,
  paginationProps,
  paginationEmits,
  SwitchAdapter,
  switchProps,
  type PaginationSummary,
} from '@dreadnought/vue/unstyled';

export const DnButton = defineComponent({
  methods: {
    getControl(): HTMLButtonElement | HTMLAnchorElement | null {
      return this.$el ?? null;
    },
  },
  name: 'DnButton',
  slots: Object as SlotsType<{ default: () => VNode[]; icon: () => VNode[] }>,
  props: {
    ...buttonProps,
    variant: {
      type: String as PropType<keyof typeof buttonPresentation.variants>,
      default: 'primary',
    },
    size: { type: String as PropType<keyof typeof buttonPresentation.sizes>, default: 'default' },
  },
  emits: { click: (_event: MouseEvent) => true },
  setup(props, { slots, emit }) {
    return () => {
      const { variant, size, ...button } = props;
      return h(
        ButtonAdapter,
        {
          ...button,
          class: [
            buttonPresentation.root,
            buttonPresentation.variants[variant],
            buttonPresentation.sizes[size],
          ],
          'data-variant': variant,
          'data-size': size,
          onClick: (event: MouseEvent) => emit('click', event),
        },
        slots,
      );
    };
  },
});

export const DnSwitch = defineComponent({
  name: 'DnSwitch',
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  props: switchProps,
  emits: { blur: (_event: FocusEvent) => true, 'update:modelValue': (_value: boolean) => true },
  setup(props, { slots, emit }) {
    return () =>
      h(
        SwitchAdapter,
        {
          ...props,
          class: switchPresentation.root,
          onBlur: (event: FocusEvent) => emit('blur', event),
          'onUpdate:modelValue': (value: boolean) => emit('update:modelValue', value),
        },
        {
          ...slots,
          indicator: () =>
            props.loading &&
            h(
              'span',
              { 'data-ui': 'loader', 'data-size': 'small', class: loaderPresentation.root },
              [h('span', { class: loaderPresentation.graphic })],
            ),
        },
      );
  },
});

export const DnPagination = defineComponent({
  name: 'DnPagination',
  props: {
    ...paginationProps,
    slotClassNames: Object as PropType<
      Partial<Record<keyof typeof paginationPresentation, string>>
    >,
  },
  emits: paginationEmits,
  slots: Object as SlotsType<{ summary: PaginationSummary }>,
  setup(props, { slots, emit }) {
    return () => {
      const { slotClassNames, ...adapterProps } = props;
      const classes = mergeSlotClasses(paginationPresentation, slotClassNames);
      return h(
        PaginationAdapter,
        {
          ...adapterProps,
          class: classes.root,
          slotClassNames: classes,
          'onUpdate:current': (value: number) => emit('update:current', value),
          'onUpdate:pageSize': (value: number) => emit('update:pageSize', value),
          onChange: (value: PaginationChange) => emit('change', value),
        },
        {
          ...slots,
          sizeChanger: ({
            value,
            disabled,
            options,
            change,
          }: {
            value: number;
            disabled: boolean;
            options: readonly number[];
            change: (size: number) => void;
          }) => [
            h(DnSelect, {
              label: 'Строк на странице',
              placement: 'bottomLeft',
              controlSize: 'compact',
              disabled,
              modelValue: String(value),
              options: options.map((n) => ({ value: String(n), label: n + ' / стр.' })),
              'onUpdate:modelValue': (v: string) => change(Number(v)),
            }),
          ],
        },
      );
    };
  },
});

const appearance = {
  controlSize: {
    type: String as PropType<keyof typeof inputPresentation.sizes>,
    default: 'default',
  },
  variant: { type: String as PropType<keyof typeof inputPresentation.variants>, default: 'filled' },
} as const;

export const DnInput = defineComponent({
  name: 'DnInput',
  props: { ...inputProps, ...appearance },
  emits: textFieldEmits,
  setup(props, { emit }) {
    return () => {
      const { variant, controlSize, ...field } = props;
      const classes = inputPresentation;
      return h(
        InputAdapter,
        {
          ...field,
          class: [classes.root, classes.sizes[controlSize], classes.variants[variant]],
          'onUpdate:modelValue': (value: string) => emit('update:modelValue', value),
        },
        {
          clear: () => h(DnIcon, { name: 'close' }),
          step: () => h(DnIcon, { name: 'down', 'data-step-arrow': '' }),
          show: () => h(DnIcon, { name: 'eye' }),
          hide: () => h(DnIcon, { name: 'eye-off' }),
        },
      );
    };
  },
});

export const DnTextArea = defineComponent({
  name: 'DnTextArea',
  props: { ...textAreaProps, ...appearance },
  emits: textFieldEmits,
  setup(props, { emit }) {
    return () => {
      const { variant, controlSize, ...field } = props;
      const classes = textAreaPresentation;
      return h(
        TextAreaAdapter,
        {
          ...field,
          class: [classes.root, classes.sizes[controlSize], classes.variants[variant]],
          'onUpdate:modelValue': (value: string) => emit('update:modelValue', value),
        },
        { clear: () => h(DnIcon, { name: 'close' }) },
      );
    };
  },
});

export const DnCheckbox = defineComponent({
  name: 'DnCheckbox',
  props: checkboxProps,
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  emits: { 'update:modelValue': (v: boolean) => typeof v === 'boolean' },
  setup(props, { emit, slots }) {
    return () =>
      h(
        CheckboxAdapter,
        {
          ...props,
          class: checkboxPresentation.root,
          'onUpdate:modelValue': (v) => emit('update:modelValue', v),
        },
        { ...slots, check: () => h(DnIcon, { name: 'check' }) },
      );
  },
});
export const DnRadio = defineComponent({
  name: 'DnRadio',
  props: radioProps,
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  emits: { 'update:modelValue': (v: string) => typeof v === 'string' },
  setup(props, { emit, slots }) {
    return () =>
      h(
        RadioAdapter,
        {
          ...props,
          class: radioPresentation.root,
          'onUpdate:modelValue': (v) => emit('update:modelValue', v),
        },
        slots,
      );
  },
});
export const DnSelect = defineComponent({
  name: 'DnSelect',
  props: {
    ...selectProps,
    variant: {
      type: String as PropType<keyof typeof selectPresentation.variants>,
      default: 'filled',
    },
    controlSize: {
      type: String as PropType<keyof typeof selectPresentation.sizes>,
      default: 'default',
    },
  },
  emits: selectEmits,
  setup(props, { emit, slots }) {
    return () =>
      h(
        SelectAdapter,
        {
          ...props,
          classes: {
            ...selectPresentation,
            root: [
              selectPresentation.root,
              selectPresentation.variants[props.variant],
              selectPresentation.sizes[props.controlSize],
            ]
              .filter(Boolean)
              .join(' '),
          },
          'onUpdate:values': (v: string[]) => emit('update:values', v),
          onSearch: (v: string) => emit('search', v),
          onOpenChange: (v: boolean) => emit('openChange', v),
          'onUpdate:modelValue': (v) => emit('update:modelValue', v),
        },
        slots,
      );
  },
});

export const DnLoader = defineComponent({
  name: 'DnLoader',
  props: {
    ...loaderProps,
    size: { type: String as PropType<'small' | 'default' | 'large'>, default: 'default' },
  },
  slots: Object as SlotsType<{ default?: () => VNode[]; indicator?: () => VNode[] }>,
  setup(props, { slots }) {
    return () => {
      const { size, slotClassNames, ...rest } = props;
      const classes: Record<keyof typeof loaderPresentation, string> = { ...loaderPresentation };
      for (const key of ['content', 'indicator', 'graphic', 'label'] as const)
        classes[key] = [classes[key], slotClassNames?.[key]].filter(Boolean).join(' ');
      return h(
        LoaderAdapter,
        { ...rest, 'data-size': size, class: classes.root, slotClassNames: classes },
        slots,
      );
    };
  },
});

export const DnCheckboxGroup = defineComponent({
  name: 'DnCheckboxGroup',
  props: checkboxGroupProps,
  emits: checkboxGroupEmits,
  setup(props, { emit }) {
    return () =>
      h(
        CheckboxGroupAdapter,
        {
          ...props,
          class: checkboxPresentation.group,
          itemClass: checkboxPresentation.root,
          'onUpdate:modelValue': (value: string[]) => emit('update:modelValue', value),
        },
        { check: () => h(DnIcon, { name: 'check' }) },
      );
  },
});
export const DnRadioGroup = defineComponent({
  name: 'DnRadioGroup',
  props: radioGroupProps,
  emits: radioGroupEmits,
  setup(props, { emit }) {
    return () =>
      h(RadioGroupAdapter, {
        ...props,
        class: radioPresentation.group,
        itemClass: radioPresentation.root,
        'onUpdate:modelValue': (value: string) => emit('update:modelValue', value),
      });
  },
});

export const DnEmpty = defineComponent({
  props: emptyProps,
  slots: Object as SlotsType<{ icon?: () => VNode[]; action?: () => VNode[] }>,
  setup(props, { slots }) {
    return () => h(EmptyAdapter, { ...props, class: emptyPresentation.root }, slots);
  },
});
export const DnSkeleton = defineComponent({
  props: skeletonProps,
  setup(props) {
    return () => h(SkeletonAdapter, { ...props, class: skeletonPresentation.root });
  },
});
export const DnProgress = defineComponent({
  props: {
    ...progressProps,
    status: { type: String as PropType<'normal' | 'success' | 'error'>, default: 'normal' },
  },
  setup(props) {
    return () => {
      const { status, slotClassNames, ...rest } = props;
      const classes: Record<keyof typeof progressPresentation, string> = {
        ...progressPresentation,
      };
      for (const key of ['track', 'fill', 'label'] as const)
        classes[key] = [classes[key], slotClassNames?.[key]].filter(Boolean).join(' ');
      return h(ProgressAdapter, {
        ...rest,
        'data-status': status,
        class: classes.root,
        slotClassNames: classes,
      });
    };
  },
});

type NoticeSlots = { icon?: () => VNode[]; action?: () => VNode[]; closeIcon?: () => VNode[] };
const noticeIcons = {
  info: 'info-circle',
  success: 'check-circle',
  error: 'close-circle',
  warning: 'warning',
} as const;
function graphicSlots(slots: NoticeSlots, type: keyof typeof noticeIcons) {
  return {
    ...slots,
    icon: slots.icon ?? (() => [h(DnIcon, { name: noticeIcons[type] })]),
    closeIcon: slots.closeIcon ?? (() => [h(DnIcon, { name: 'close' })]),
  };
}
function mergeNoticeClasses(
  classes: Record<string, string>,
  custom?: Record<string, string | undefined>,
) {
  return Object.fromEntries(
    Object.entries(classes).map(([k, v]) => [k, [v, custom?.[k]].filter(Boolean).join(' ')]),
  );
}
export const DnAlert = defineComponent({
  props: {
    ...alertProps,
    variant: { type: String as PropType<'outlined' | 'filled'>, default: 'outlined' },
  },
  slots: Object as SlotsType<NoticeSlots>,
  emits: alertEmits,
  setup(props, { emit, slots }) {
    return () => {
      const { variant, slotClassNames, ...rest } = props;
      return h(
        AlertAdapter,
        {
          ...rest,
          'data-variant': variant,
          class: alertPresentation.root,
          slotClassNames: mergeNoticeClasses(alertPresentation, slotClassNames),
          onClose: () => emit('close'),
        },
        graphicSlots(slots, props.type),
      );
    };
  },
});
export const DnToast = defineComponent({
  props: toastProps,
  slots: Object as SlotsType<NoticeSlots>,
  emits: toastEmits,
  setup(props, { emit, slots }) {
    return () =>
      h(
        ToastAdapter,
        {
          ...props,
          class: toastPresentation.root,
          slotClassNames: mergeNoticeClasses(toastPresentation, props.slotClassNames),
          'onUpdate:open': (value: boolean) => emit('update:open', value),
        },
        graphicSlots(slots, props.type),
      );
  },
});
export const DnToastViewport = defineComponent({
  props: viewportProps,
  slots: Object as SlotsType<{ default: () => VNode[] }>,
  setup(props, { slots }) {
    return () => h(ToastViewportAdapter, { ...props, class: toastPresentation.viewport }, slots);
  },
});

export * from './Popups.ts';
export * from './Windows.ts';
export * from './Structure.ts';
export * from './Navigation.ts';

export * from './Display.ts';

export * from './Collections.ts';

export * from './Pickers.ts';

export * from './Transfer.ts';

export * from './Compose.ts';

export * from './Records.ts';

export * from './Charts.ts';
