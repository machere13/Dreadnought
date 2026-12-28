import type { DisabledTime, TooltipPlacement } from '@dreadnought/core';
import { bindField } from './fieldHost';
import {
  Component,
  Directive,
  ChangeDetectionStrategy,
  viewChild,
  ElementRef,
  input,
  output,
  booleanAttribute,
} from '@angular/core';
import {
  mountDatePicker,
  mountTimePicker,
  mountUpload,
  mountMarkdownPreview,
  mountMarkdownEditor,
} from '@dreadnought/dom';
type Classes = Readonly<Record<string, string>>;

@Directive()
export abstract class DnDatePickerBinding {
  readonly openChange = output<boolean>();
  readonly defaultValue = input<string>();
  readonly open = input<boolean>();
  readonly defaultOpen = input(false, { transform: booleanAttribute });
  readonly allowClear = input(true, { transform: booleanAttribute });
  readonly readOnly = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly placement = input<TooltipPlacement>();
  readonly locale = input<string>();
  readonly weekStartsOn = input(1);
  readonly mode = input<'single' | 'range'>();
  readonly placeholder = input<string | readonly [string, string]>();
  readonly label = input.required<string>();
  readonly value = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly range = input(false, { transform: booleanAttribute });
  readonly minDate = input<string>();
  readonly maxDate = input<string>();
  readonly disabledDate = input<(date: string, context: { from?: string }) => boolean>();
  readonly valueChange = output<string>();
}
@Component({
  selector: 'dn-date-picker-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #host></div>',
})
export class DnDatePickerAdapter extends DnDatePickerBinding {
  readonly classes = input<Classes>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) =>
        mountDatePicker(
          root,
          (v) => this.valueChange.emit(v),
          (v) => this.openChange.emit(v),
        ),
      () => ({
        defaultValue: this.defaultValue(),
        open: this.open(),
        defaultOpen: this.defaultOpen(),
        allowClear: this.allowClear(),
        readOnly: this.readOnly(),
        required: this.required(),
        invalid: this.invalid(),
        placement: this.placement(),
        locale: this.locale(),
        weekStartsOn: this.weekStartsOn(),
        mode: this.mode(),
        placeholder: this.placeholder(),
        classes: this.classes(),
        label: this.label(),
        value: this.value(),
        disabled: this.disabled(),
        range: this.range(),
        minDate: this.minDate(),
        maxDate: this.maxDate(),
        disabledDate: this.disabledDate(),
      }),
    );
  }
}
@Directive()
export abstract class DnTimePickerBinding {
  readonly openChange = output<boolean>();
  readonly defaultValue = input<string>();
  readonly open = input<boolean>();
  readonly defaultOpen = input(false, { transform: booleanAttribute });
  readonly allowClear = input(true, { transform: booleanAttribute });
  readonly readOnly = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly placement = input<TooltipPlacement>();
  readonly showSeconds = input(false, { transform: booleanAttribute });
  readonly secondStep = input(1);
  readonly disabledTime = input<DisabledTime>();
  readonly placeholder = input<string>();
  readonly label = input.required<string>();
  readonly value = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly hourStep = input(1);
  readonly minuteStep = input(1);
  readonly minTime = input<string>();
  readonly maxTime = input<string>();
  readonly disabledHours = input<readonly number[]>();
  readonly valueChange = output<string>();
}
@Component({
  selector: 'dn-time-picker-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #host></div>',
})
export class DnTimePickerAdapter extends DnTimePickerBinding {
  readonly classes = input<Classes>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) =>
        mountTimePicker(
          root,
          (v) => this.valueChange.emit(v),
          (v) => this.openChange.emit(v),
        ),
      () => ({
        defaultValue: this.defaultValue(),
        open: this.open(),
        defaultOpen: this.defaultOpen(),
        allowClear: this.allowClear(),
        readOnly: this.readOnly(),
        required: this.required(),
        invalid: this.invalid(),
        placement: this.placement(),
        showSeconds: this.showSeconds(),
        secondStep: this.secondStep(),
        disabledTime: this.disabledTime(),
        placeholder: this.placeholder(),
        classes: this.classes(),
        label: this.label(),
        value: this.value(),
        disabled: this.disabled(),
        hourStep: this.hourStep(),
        minuteStep: this.minuteStep(),
        minTime: this.minTime(),
        maxTime: this.maxTime(),
        disabledHours: this.disabledHours(),
      }),
    );
  }
}
@Directive()
export abstract class DnUploadBinding {
  readonly upload = input<{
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
  }>();
  readonly label = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly accept = input<string>();
  readonly dropzone = input(true, { transform: booleanAttribute });
  readonly multiple = input(false, { transform: booleanAttribute });
  readonly maxSize = input<number>();
  readonly maxCount = input<number>();
  readonly request =
    input<(file: File, signal: AbortSignal, progress: (value: number) => void) => Promise<void>>();
  readonly filesChange = output<File[]>();
}
@Component({
  selector: 'dn-upload-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #host></div>',
})
export class DnUploadAdapter extends DnUploadBinding {
  readonly classes = input<Classes>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) => mountUpload(root, (v) => this.filesChange.emit(v)),
      () => ({
        classes: this.classes(),
        label: this.label(),
        disabled: this.disabled(),
        accept: this.accept(),
        dropzone: this.dropzone(),
        upload: this.upload(),
        multiple: this.multiple(),
        maxSize: this.maxSize(),
        maxCount: this.maxCount(),
        request: this.request(),
      }),
    );
  }
}
@Directive()
export abstract class DnMarkdownPreviewBinding {
  readonly source = input.required<string>();
}
@Component({
  selector: 'dn-markdown-preview-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #host></div>',
})
export class DnMarkdownPreviewAdapter extends DnMarkdownPreviewBinding {
  readonly classes = input<Classes>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) => mountMarkdownPreview(root),
      () => ({ classes: this.classes(), source: this.source() }),
    );
  }
}
@Directive()
export abstract class DnMarkdownEditorBinding {
  readonly renderToolbar =
    input<(controls: Readonly<Record<string, HTMLButtonElement>>) => readonly Node[]>();
  readonly renderPreview = input<(value: string) => string | Node>();
  readonly toolbar = input(true, { transform: booleanAttribute });
  readonly allowClear = input(false, { transform: booleanAttribute });
  readonly clearLabel = input<string>();
  readonly showCount = input(false, { transform: booleanAttribute });
  readonly autoSize = input(false, { transform: booleanAttribute });
  readonly minRows = input<number>();
  readonly maxRows = input<number>();
  readonly labels =
    input<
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
    >();
  readonly uploadImage = input<(file: File, context: { signal: AbortSignal }) => Promise<string>>();
  readonly defaultValue = input<string>();
  readonly preview = input<'edit' | 'live' | 'preview'>();
  readonly defaultPreview = input<'edit' | 'live' | 'preview'>('edit');
  readonly historyLimit = input(100);
  readonly readOnly = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly previewChange = output<'edit' | 'live' | 'preview'>();
  readonly label = input.required<string>();
  readonly value = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly valueChange = output<string>();
}
@Component({
  selector: 'dn-markdown-editor-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #host></div>',
})
export class DnMarkdownEditorAdapter extends DnMarkdownEditorBinding {
  readonly classes = input<Classes>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) =>
        mountMarkdownEditor(
          root,
          (v) => this.valueChange.emit(v),
          (v) => this.previewChange.emit(v),
        ),
      () => ({
        defaultValue: this.defaultValue(),
        preview: this.preview(),
        defaultPreview: this.defaultPreview(),
        historyLimit: this.historyLimit(),
        toolbar: this.toolbar(),
        renderToolbar: this.renderToolbar(),
        renderPreview: this.renderPreview(),
        allowClear: this.allowClear(),
        clearLabel: this.clearLabel(),
        showCount: this.showCount(),
        autoSize: this.autoSize(),
        minRows: this.minRows(),
        maxRows: this.maxRows(),
        labels: this.labels(),
        uploadImage: this.uploadImage(),
        invalid: this.invalid(),
        readOnly: this.readOnly(),
        classes: this.classes(),
        label: this.label(),
        value: this.value(),
        disabled: this.disabled(),
      }),
    );
  }
}
