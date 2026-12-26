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
): Field<
  Styles & {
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
): Field<
  Styles & {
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
export function mountMarkdownEditor(
  root: HTMLElement,
  change: (value: string) => void,
): Field<Styles & { label: string; value?: string | undefined; disabled: boolean }>;
