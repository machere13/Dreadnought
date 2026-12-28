import type { DisabledTime, TooltipPlacement } from '@dreadnought/core';
interface Styles {
  classes: Readonly<Record<string, string>>;
}
interface Field<T> {
  update(options: T): void;
  destroy(): void;
}
export function mountDatePicker(
  root: HTMLElement,
  change: (value: string) => void,
  openChange?: (open: boolean) => void,
): Field<
  Styles & {
    defaultValue?: string | undefined;
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    allowClear?: boolean | undefined;
    readOnly?: boolean | undefined;
    required?: boolean | undefined;
    invalid?: boolean | undefined;
    placement?: TooltipPlacement | undefined;
    locale?: string | undefined;
    weekStartsOn?: number | undefined;
    mode?: 'single' | 'range' | undefined;
    placeholder?: string | readonly [string, string] | undefined;
    label: string;
    value?: string | undefined;
    disabled: boolean;
    range: boolean;
    minDate?: string | undefined;
    maxDate?: string | undefined;
    disabledDate?: (date: string, context: { from?: string }) => boolean | undefined;
  }
>;
export function mountTimePicker(
  root: HTMLElement,
  change: (value: string) => void,
  openChange?: (open: boolean) => void,
): Field<
  Styles & {
    defaultValue?: string | undefined;
    open?: boolean | undefined;
    defaultOpen?: boolean | undefined;
    allowClear?: boolean | undefined;
    readOnly?: boolean | undefined;
    required?: boolean | undefined;
    invalid?: boolean | undefined;
    placement?: TooltipPlacement | undefined;
    showSeconds?: boolean | undefined;
    secondStep?: number | undefined;
    disabledTime?: DisabledTime | undefined;
    placeholder?: string | undefined;
    label: string;
    value?: string | undefined;
    disabled: boolean;
    hourStep: number;
    minuteStep: number;
    minTime?: string | undefined;
    maxTime?: string | undefined;
    disabledHours?: readonly number[] | undefined;
  }
>;
export function mountUpload(
  root: HTMLElement,
  change: (value: File[]) => void,
): Field<
  Styles & {
    label: string;
    disabled: boolean;
    accept?: string | undefined;
    dropzone?: boolean;
    upload?:
      | {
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
        }
      | undefined;
    multiple: boolean;
    maxSize?: number | undefined;
    maxCount?: number | undefined;
    request?: (
      file: File,
      signal: AbortSignal,
      progress: (value: number) => void,
    ) => Promise<void> | undefined;
  }
>;
export function mountMarkdownPreview(root: HTMLElement): Field<Styles & { source: string }>;
type ViewMode = 'edit' | 'live' | 'preview';
export function mountMarkdownEditor(
  root: HTMLElement,
  change: (value: string) => void,
  previewChange?: (value: ViewMode) => void,
): Field<
  Styles & {
    label: string;
    value?: string | undefined;
    disabled: boolean;
    defaultValue?: string | undefined;
    preview?: ViewMode | undefined;
    defaultPreview?: ViewMode | undefined;
    historyLimit?: number;
    toolbar?: boolean | undefined;
    renderToolbar?:
      ((controls: Readonly<Record<string, HTMLButtonElement>>) => readonly Node[]) | undefined;
    renderPreview?: ((value: string) => string | Node) | undefined;
    allowClear?: boolean | undefined;
    clearLabel?: string | undefined;
    showCount?: boolean | undefined;
    autoSize?: boolean | undefined;
    minRows?: number | undefined;
    maxRows?: number | undefined;
    labels?:
      | Partial<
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
      | undefined;
    uploadImage?: ((file: File, context: { signal: AbortSignal }) => Promise<string>) | undefined;
    readOnly?: boolean;
    invalid?: boolean;
  }
>;
