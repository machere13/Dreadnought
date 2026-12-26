import { defineComponent, h } from 'vue';
import { datePickerProps, DatePickerAdapter, datePickerEmits } from '@dreadnought/vue/unstyled';
import { datePickerFieldPresentation } from '@dreadnought/ui';
export const DnDatePicker = defineComponent({
  props: datePickerProps,
  emits: datePickerEmits,
  setup(props, { emit }) {
    return () =>
      h(DatePickerAdapter, {
        ...props,
        onOpenChange: (v: boolean) => emit('openChange', v),
        classes: datePickerFieldPresentation,
        'onUpdate:modelValue': (v: string) => emit('update:modelValue', v),
      });
  },
});
import { timePickerProps, TimePickerAdapter, timePickerEmits } from '@dreadnought/vue/unstyled';
import { timePickerFieldPresentation } from '@dreadnought/ui';
export const DnTimePicker = defineComponent({
  props: timePickerProps,
  emits: timePickerEmits,
  setup(props, { emit }) {
    return () =>
      h(TimePickerAdapter, {
        ...props,
        onOpenChange: (v: boolean) => emit('openChange', v),
        classes: timePickerFieldPresentation,
        'onUpdate:modelValue': (v: string) => emit('update:modelValue', v),
      });
  },
});
import { uploadProps, UploadAdapter, uploadEmits } from '@dreadnought/vue/unstyled';
import { uploadFieldPresentation } from '@dreadnought/ui';
export const DnUpload = defineComponent({
  props: uploadProps,
  emits: uploadEmits,
  setup(props, { emit }) {
    return () =>
      h(UploadAdapter, {
        ...props,
        classes: uploadFieldPresentation,
        onFilesChange: (v: File[]) => emit('filesChange', v),
      });
  },
});
import { markdownPreviewProps, MarkdownPreviewAdapter } from '@dreadnought/vue/unstyled';
import { markdownPreviewFieldPresentation } from '@dreadnought/ui';
export const DnMarkdownPreview = defineComponent({
  props: markdownPreviewProps,
  setup(props) {
    return () => h(MarkdownPreviewAdapter, { ...props, classes: markdownPreviewFieldPresentation });
  },
});
import {
  markdownEditorProps,
  MarkdownEditorAdapter,
  markdownEditorEmits,
} from '@dreadnought/vue/unstyled';
import { markdownEditorFieldPresentation } from '@dreadnought/ui';
export const DnMarkdownEditor = defineComponent({
  props: markdownEditorProps,
  emits: markdownEditorEmits,
  setup(props, { emit }) {
    return () =>
      h(MarkdownEditorAdapter, {
        ...props,
        classes: markdownEditorFieldPresentation,
        onPreviewChange: (v) => emit('previewChange', v),
        'onUpdate:modelValue': (v: string) => emit('update:modelValue', v),
      });
  },
});
