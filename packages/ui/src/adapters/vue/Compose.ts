import { mergeSlotClasses } from '@dreadnought/ui';
import { type PropType, defineComponent, h } from 'vue';
import { datePickerProps, DatePickerAdapter, datePickerEmits } from '@dreadnought/vue/unstyled';
import { datePickerFieldPresentation } from '@dreadnought/ui';
export const DnDatePicker = defineComponent({
  methods: {
    getControl(): HTMLInputElement | null {
      return this.$el?.querySelector('input') ?? null;
    },
  },
  props: {
    ...datePickerProps,
    slotClassNames: Object as PropType<
      Partial<Record<keyof typeof datePickerFieldPresentation, string>>
    >,
  },
  emits: datePickerEmits,
  setup(props, { emit }) {
    return () => {
      const { slotClassNames, ...adapterProps } = props;
      const classes = mergeSlotClasses(datePickerFieldPresentation, slotClassNames);
      return h(DatePickerAdapter, {
        ...adapterProps,
        onOpenChange: (v: boolean) => emit('openChange', v),
        classes,
        'onUpdate:modelValue': (v: string) => emit('update:modelValue', v),
      });
    };
  },
});
import { timePickerProps, TimePickerAdapter, timePickerEmits } from '@dreadnought/vue/unstyled';
import { timePickerFieldPresentation } from '@dreadnought/ui';
export const DnTimePicker = defineComponent({
  methods: {
    getControl(): HTMLInputElement | null {
      return this.$el?.querySelector('input') ?? null;
    },
  },
  props: {
    ...timePickerProps,
    slotClassNames: Object as PropType<
      Partial<Record<keyof typeof timePickerFieldPresentation, string>>
    >,
  },
  emits: timePickerEmits,
  setup(props, { emit }) {
    return () => {
      const { slotClassNames, ...adapterProps } = props;
      const classes = mergeSlotClasses(timePickerFieldPresentation, slotClassNames);
      return h(TimePickerAdapter, {
        ...adapterProps,
        onOpenChange: (v: boolean) => emit('openChange', v),
        classes,
        'onUpdate:modelValue': (v: string) => emit('update:modelValue', v),
      });
    };
  },
});
import { uploadProps, UploadAdapter, uploadEmits } from '@dreadnought/vue/unstyled';
import { uploadFieldPresentation } from '@dreadnought/ui';
export const DnUpload = defineComponent({
  props: {
    ...uploadProps,
    slotClassNames: Object as PropType<
      Partial<Record<keyof typeof uploadFieldPresentation, string>>
    >,
  },
  emits: uploadEmits,
  setup(props, { emit }) {
    return () => {
      const { slotClassNames, ...adapterProps } = props;
      const classes = mergeSlotClasses(uploadFieldPresentation, slotClassNames);
      return h(UploadAdapter, {
        ...adapterProps,
        classes,
        onFilesChange: (v: File[]) => emit('filesChange', v),
      });
    };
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
