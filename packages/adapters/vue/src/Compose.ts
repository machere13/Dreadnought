import type { DisabledTime, TooltipPlacement } from '@dreadnought/core';
import { useField } from './fieldHost.ts';
import { defineComponent, type PropType } from 'vue';
import {
  mountDatePicker,
  mountTimePicker,
  mountUpload,
  mountMarkdownPreview,
  mountMarkdownEditor,
} from '@dreadnought/dom';
type Classes = Readonly<Record<string, string>>;

export const datePickerProps = {
  defaultValue: String,
  open: { type: Boolean, default: undefined },
  defaultOpen: { type: Boolean, default: false },
  allowClear: { type: Boolean, default: true },
  readOnly: { type: Boolean, default: false },
  required: { type: Boolean, default: false },
  invalid: { type: Boolean, default: false },
  placement: String as PropType<TooltipPlacement>,
  locale: String,
  weekStartsOn: { type: Number, default: 1 },
  mode: String as PropType<'single' | 'range'>,
  placeholder: [String, Array] as PropType<string | readonly [string, string]>,
  label: { type: String, required: true },
  modelValue: String,
  disabled: Boolean,
  range: Boolean,
  minDate: String,
  maxDate: String,
  disabledDate: Function as PropType<(date: string, context: { from?: string }) => boolean>,
} as const;
export const datePickerEmits = {
  openChange: (_v: boolean) => true,
  'update:modelValue': (_v: string) => true,
};
export const DatePickerAdapter = defineComponent({
  props: {
    ...datePickerProps,
    classes: Object as PropType<Classes>,
  },
  emits: datePickerEmits,
  setup(props, { emit }) {
    return useField(
      (root) =>
        mountDatePicker(
          root,
          (v) => emit('update:modelValue', v),
          (v) => emit('openChange', v),
        ),
      () => ({ ...props, classes: props.classes ?? {}, value: props.modelValue }),
    );
  },
});
export const timePickerProps = {
  defaultValue: String,
  open: { type: Boolean, default: undefined },
  defaultOpen: { type: Boolean, default: false },
  allowClear: { type: Boolean, default: true },
  readOnly: { type: Boolean, default: false },
  required: { type: Boolean, default: false },
  invalid: { type: Boolean, default: false },
  placement: String as PropType<TooltipPlacement>,
  showSeconds: { type: Boolean, default: false },
  secondStep: { type: Number, default: 1 },
  disabledTime: Object as PropType<DisabledTime>,
  placeholder: String,
  label: { type: String, required: true },
  modelValue: String,
  disabled: Boolean,
  hourStep: { type: Number, default: 1 },
  minuteStep: { type: Number, default: 1 },
  minTime: String,
  maxTime: String,
  disabledHours: Array as PropType<readonly number[]>,
} as const;
export const timePickerEmits = {
  openChange: (_v: boolean) => true,
  'update:modelValue': (_v: string) => true,
};
export const TimePickerAdapter = defineComponent({
  props: {
    ...timePickerProps,
    classes: Object as PropType<Classes>,
  },
  emits: timePickerEmits,
  setup(props, { emit }) {
    return useField(
      (root) =>
        mountTimePicker(
          root,
          (v) => emit('update:modelValue', v),
          (v) => emit('openChange', v),
        ),
      () => ({ ...props, classes: props.classes ?? {}, value: props.modelValue }),
    );
  },
});
export const uploadProps = {
  upload: Object as PropType<{
    items: readonly {
      id: string;
      file: File;
      status: 'ready' | 'uploading' | 'success' | 'canceled' | 'error';
      progress?: number;
      error?: string;
    }[];
    disabled?: boolean;
    rejections?: readonly { file: File; reason: 'type' | 'size' | 'count' }[];
    add: (files: readonly File[]) => void;
    start: (id: string) => void;
    cancel: (id: string) => void;
    retry: (id: string) => void;
    remove: (id: string) => void;
  }>,
  label: { type: String, required: true },
  disabled: Boolean,
  accept: String,
  dropzone: { type: Boolean, default: true },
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
  renderToolbar: Function as PropType<
    (controls: Readonly<Record<string, HTMLButtonElement>>) => readonly Node[]
  >,
  renderPreview: Function as PropType<(value: string) => string | Node>,
  toolbar: { type: Boolean, default: true },
  allowClear: Boolean,
  clearLabel: String,
  showCount: Boolean,
  autoSize: Boolean,
  minRows: Number,
  maxRows: Number,
  labels: Object as PropType<
    Partial<
      Record<
        | 'toolbar'
        | 'bold'
        | 'italic'
        | 'strikethrough'
        | 'heading'
        | 'quote'
        | 'orderedList'
        | 'unorderedList'
        | 'inlineCode'
        | 'codeBlock'
        | 'link'
        | 'image'
        | 'table'
        | 'undo'
        | 'redo'
        | 'edit'
        | 'live'
        | 'preview'
        | 'cancelUpload'
        | 'uploadError',
        string
      >
    >
  >,
  uploadImage: Function as PropType<
    (file: File, context: { signal: AbortSignal }) => Promise<string>
  >,
  defaultValue: String,
  readOnly: Boolean,
  invalid: Boolean,
  historyLimit: { type: Number, default: 100 },
  preview: String as PropType<'edit' | 'live' | 'preview'>,
  defaultPreview: { type: String as PropType<'edit' | 'live' | 'preview'>, default: 'edit' },
  label: { type: String, required: true },
  modelValue: String,
  disabled: Boolean,
} as const;
export const markdownEditorEmits = {
  previewChange: (_mode: 'edit' | 'live' | 'preview') => true,
  'update:modelValue': (_v: string) => true,
};
export const MarkdownEditorAdapter = defineComponent({
  props: {
    ...markdownEditorProps,
    classes: Object as PropType<Classes>,
  },
  emits: markdownEditorEmits,
  setup(props, { emit }) {
    return useField(
      (root) =>
        mountMarkdownEditor(
          root,
          (v) => emit('update:modelValue', v),
          (v) => emit('previewChange', v),
        ),
      () => ({ ...props, classes: props.classes ?? {}, value: props.modelValue }),
    );
  },
});
