import { defineComponent, h, ref, watchEffect, onBeforeUnmount, type PropType } from 'vue';
import {
  mountDatePicker,
  mountTimePicker,
  mountUpload,
  mountMarkdownPreview,
  mountMarkdownEditor,
} from '@dreadnought/dom';
type Classes = Readonly<Record<string, string>>;

function useField<T>(
  mount: (root: HTMLElement) => { update: (options: T) => void; destroy(): void },
  options: () => T,
) {
  const host = ref<HTMLElement>();
  let controller: ReturnType<typeof mount> | undefined;
  watchEffect(
    () => {
      if (host.value) {
        controller ??= mount(host.value);
        controller.update(options());
      }
    },
    { flush: 'post' },
  );
  onBeforeUnmount(() => controller?.destroy());
  return () => h('div', { ref: host });
}
export const datePickerProps = {
  label: { type: String, required: true },
  modelValue: String,
  disabled: Boolean,
  range: Boolean,
  minDate: String,
  maxDate: String,
  disabledDate: Function as PropType<(date: string, context: { from?: string }) => boolean>,
} as const;
export const datePickerEmits = { 'update:modelValue': (_v: string) => true };
export const DatePickerAdapter = defineComponent({
  props: {
    ...datePickerProps,
    classes: Object as PropType<Classes>,
  },
  emits: datePickerEmits,
  setup(props, { emit }) {
    return useField(
      (root) => mountDatePicker(root, (v) => emit('update:modelValue', v)),
      () => ({ ...props, classes: props.classes ?? {}, value: props.modelValue }),
    );
  },
});
export const timePickerProps = {
  label: { type: String, required: true },
  modelValue: String,
  disabled: Boolean,
  hourStep: { type: Number, default: 1 },
  minuteStep: { type: Number, default: 1 },
  minTime: String,
  maxTime: String,
  disabledHours: Array as PropType<readonly number[]>,
} as const;
export const timePickerEmits = { 'update:modelValue': (_v: string) => true };
export const TimePickerAdapter = defineComponent({
  props: {
    ...timePickerProps,
    classes: Object as PropType<Classes>,
  },
  emits: timePickerEmits,
  setup(props, { emit }) {
    return useField(
      (root) => mountTimePicker(root, (v) => emit('update:modelValue', v)),
      () => ({ ...props, classes: props.classes ?? {}, value: props.modelValue }),
    );
  },
});
export const uploadProps = {
  label: { type: String, required: true },
  disabled: Boolean,
  accept: String,
  multiple: Boolean,
  maxSize: Number,
  maxCount: Number,
  request: Function as PropType<
    (file: File, signal: AbortSignal, progress: (value: number) => void) => Promise<void>
  >,
} as const;
export const uploadEmits = { filesChange: (_v: File[]) => true };
export const UploadAdapter = defineComponent({
  props: { ...uploadProps, classes: Object as PropType<Classes> },
  emits: uploadEmits,
  setup(props, { emit }) {
    return useField(
      (root) => mountUpload(root, (v) => emit('filesChange', v)),
      () => ({ ...props, classes: props.classes ?? {} }),
    );
  },
});
export const markdownPreviewProps = { source: { type: String, required: true } } as const;
export const MarkdownPreviewAdapter = defineComponent({
  props: {
    ...markdownPreviewProps,
    classes: Object as PropType<Classes>,
  },
  setup(props) {
    return useField(
      (root) => mountMarkdownPreview(root),
      () => ({ ...props, classes: props.classes ?? {} }),
    );
  },
});
export const markdownEditorProps = {
  label: { type: String, required: true },
  modelValue: String,
  disabled: Boolean,
} as const;
export const markdownEditorEmits = { 'update:modelValue': (_v: string) => true };
export const MarkdownEditorAdapter = defineComponent({
  props: {
    ...markdownEditorProps,
    classes: Object as PropType<Classes>,
  },
  emits: markdownEditorEmits,
  setup(props, { emit }) {
    return useField(
      (root) => mountMarkdownEditor(root, (v) => emit('update:modelValue', v)),
      () => ({ ...props, classes: props.classes ?? {}, value: props.modelValue }),
    );
  },
});
