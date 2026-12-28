import { ElementRef, inject } from '@angular/core';
import { mergeSlotClasses } from '@dreadnought/ui';
import { computed, input, Component, ChangeDetectionStrategy } from '@angular/core';
import { DnDatePickerAdapter, DnDatePickerBinding } from '@dreadnought/angular/unstyled';
import { datePickerFieldPresentation } from '@dreadnought/ui';
@Component({
  selector: 'dn-date-picker',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnDatePickerAdapter],
  template: `<dn-date-picker-adapter
    (openChange)="openChange.emit($event)"
    [defaultValue]="defaultValue()"
    [open]="open()"
    [defaultOpen]="defaultOpen()"
    [allowClear]="allowClear()"
    [readOnly]="readOnly()"
    [required]="required()"
    [invalid]="invalid()"
    [placement]="placement()"
    [locale]="locale()"
    [weekStartsOn]="weekStartsOn()"
    [mode]="mode()"
    [placeholder]="placeholder()"
    [classes]="styles()"
    [label]="label()"
    [value]="value()"
    [disabled]="disabled()"
    [range]="range()"
    [minDate]="minDate()"
    [maxDate]="maxDate()"
    [disabledDate]="disabledDate()"
    (valueChange)="valueChange.emit($event)"
  />`,
})
export class DnDatePicker extends DnDatePickerBinding {
  private readonly controlHost = inject<ElementRef<HTMLElement>>(ElementRef);
  getControl(): HTMLInputElement | null {
    return this.controlHost.nativeElement.querySelector?.<HTMLInputElement>('input') ?? null;
  }
  readonly slotClassNames =
    input<Partial<Record<keyof typeof datePickerFieldPresentation, string>>>();
  protected readonly styles = computed(() =>
    mergeSlotClasses(datePickerFieldPresentation, this.slotClassNames()),
  );
}
import { DnTimePickerAdapter, DnTimePickerBinding } from '@dreadnought/angular/unstyled';
import { timePickerFieldPresentation } from '@dreadnought/ui';
@Component({
  selector: 'dn-time-picker',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnTimePickerAdapter],
  template: `<dn-time-picker-adapter
    (openChange)="openChange.emit($event)"
    [defaultValue]="defaultValue()"
    [open]="open()"
    [defaultOpen]="defaultOpen()"
    [allowClear]="allowClear()"
    [readOnly]="readOnly()"
    [required]="required()"
    [invalid]="invalid()"
    [placement]="placement()"
    [showSeconds]="showSeconds()"
    [secondStep]="secondStep()"
    [disabledTime]="disabledTime()"
    [placeholder]="placeholder()"
    [classes]="styles()"
    [label]="label()"
    [value]="value()"
    [disabled]="disabled()"
    [hourStep]="hourStep()"
    [minuteStep]="minuteStep()"
    [minTime]="minTime()"
    [maxTime]="maxTime()"
    [disabledHours]="disabledHours()"
    (valueChange)="valueChange.emit($event)"
  />`,
})
export class DnTimePicker extends DnTimePickerBinding {
  private readonly controlHost = inject<ElementRef<HTMLElement>>(ElementRef);
  getControl(): HTMLInputElement | null {
    return this.controlHost.nativeElement.querySelector?.<HTMLInputElement>('input') ?? null;
  }
  readonly slotClassNames =
    input<Partial<Record<keyof typeof timePickerFieldPresentation, string>>>();
  protected readonly styles = computed(() =>
    mergeSlotClasses(timePickerFieldPresentation, this.slotClassNames()),
  );
}
import { DnUploadAdapter, DnUploadBinding } from '@dreadnought/angular/unstyled';
import { uploadFieldPresentation } from '@dreadnought/ui';
@Component({
  selector: 'dn-upload',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnUploadAdapter],
  template: `<dn-upload-adapter
    [upload]="upload()"
    [classes]="styles()"
    [label]="label()"
    [disabled]="disabled()"
    [accept]="accept()"
    [dropzone]="dropzone()"
    [multiple]="multiple()"
    [maxSize]="maxSize()"
    [maxCount]="maxCount()"
    [request]="request()"
    (filesChange)="filesChange.emit($event)"
  />`,
})
export class DnUpload extends DnUploadBinding {
  readonly slotClassNames = input<Partial<Record<keyof typeof uploadFieldPresentation, string>>>();
  protected readonly styles = computed(() =>
    mergeSlotClasses(uploadFieldPresentation, this.slotClassNames()),
  );
}
import { DnMarkdownPreviewAdapter, DnMarkdownPreviewBinding } from '@dreadnought/angular/unstyled';
import { markdownPreviewFieldPresentation } from '@dreadnought/ui';
@Component({
  selector: 'dn-markdown-preview',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnMarkdownPreviewAdapter],
  template: `<dn-markdown-preview-adapter [classes]="styles" [source]="source()" />`,
})
export class DnMarkdownPreview extends DnMarkdownPreviewBinding {
  protected styles = markdownPreviewFieldPresentation;
}
import { DnMarkdownEditorAdapter, DnMarkdownEditorBinding } from '@dreadnought/angular/unstyled';
import { markdownEditorFieldPresentation } from '@dreadnought/ui';
@Component({
  selector: 'dn-markdown-editor',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnMarkdownEditorAdapter],
  template: `<dn-markdown-editor-adapter
    [toolbar]="toolbar()"
    [renderToolbar]="renderToolbar()"
    [renderPreview]="renderPreview()"
    [allowClear]="allowClear()"
    [clearLabel]="clearLabel()"
    [showCount]="showCount()"
    [autoSize]="autoSize()"
    [minRows]="minRows()"
    [maxRows]="maxRows()"
    [labels]="labels()"
    [uploadImage]="uploadImage()"
    [defaultValue]="defaultValue()"
    [preview]="preview()"
    [defaultPreview]="defaultPreview()"
    [historyLimit]="historyLimit()"
    [invalid]="invalid()"
    [readOnly]="readOnly()"
    (previewChange)="previewChange.emit($event)"
    [classes]="styles"
    [label]="label()"
    [value]="value()"
    [disabled]="disabled()"
    (valueChange)="valueChange.emit($event)"
  />`,
})
export class DnMarkdownEditor extends DnMarkdownEditorBinding {
  protected styles = markdownEditorFieldPresentation;
}
