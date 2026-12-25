import {
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  input,
  output,
  booleanAttribute,
  signal,
} from '@angular/core';
import { getInputState, getTextAreaState } from '@dreadnought/core';

@Directive()
abstract class TextFieldBinding {
  readonly value = input<string>();
  readonly defaultValue = input('');
  readonly valueChange = output<string>();
  readonly inputId = input<string>();
  readonly label = input<string>();
  readonly placeholder = input('');
  readonly name = input<string>();
  readonly allowClear = input(false, { transform: booleanAttribute });
  readonly showCount = input(false, { transform: booleanAttribute });
  readonly maxLength = input<number>();
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly readOnly = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  private readonly local = signal<string | undefined>(undefined);
  readonly text = computed(() => this.value() ?? this.local() ?? this.defaultValue());
  protected options() {
    return {
      disabled: this.disabled(),
      invalid: this.invalid(),
      readOnly: this.readOnly(),
      required: this.required(),
    };
  }
  update(text: string) {
    if (this.disabled() || this.readOnly() || text === this.text()) return;
    if (this.value() === undefined) this.local.set(text);
    this.valueChange.emit(text);
  }
}

@Directive()
export abstract class DnInputBinding extends TextFieldBinding {
  readonly type = input<'text' | 'search' | 'email' | 'password' | 'tel' | 'url'>('text');
  readonly state = computed(() => getInputState(this.options()));
}

@Component({
  selector: 'dn-input-view',
  styles: [':host {display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let field = model();
    @let state = field.state();
    <div
      data-ui="input"
      [class]="rootClass()"
      [attr.data-invalid]="state.invalid ? '' : null"
      [attr.data-disabled]="state.disabled ? '' : null"
    >
      <input
        #control
        data-slot="control"
        [type]="field.type()"
        [attr.id]="field.inputId()"
        [attr.name]="field.name()"
        [attr.aria-label]="field.label()"
        [placeholder]="field.placeholder()"
        [attr.maxlength]="field.maxLength()"
        [attr.aria-invalid]="state.invalid || null"
        [readOnly]="state.readOnly"
        [disabled]="state.disabled"
        [required]="state.required"
        [value]="field.text()"
        (input)="onInput($event, control.value)"
        (compositionend)="field.update(control.value)"
      />

      @if (field.allowClear() && field.text() && !state.disabled && !state.readOnly) {
        <button
          type="button"
          data-slot="clear"
          aria-label="Очистить"
          (click)="field.update(''); control.focus()"
        >
          ×
        </button>
      }
      @if (field.showCount()) {
        <span data-slot="count"
          >{{ field.text().length }}
          @if (field.maxLength() !== undefined) {
            / {{ field.maxLength() }}
          }
        </span>
      }
    </div>
  `,
})
export class DnInputView {
  readonly model = input.required<DnInputBinding>();
  readonly rootClass = input('');
  protected onInput(event: Event, value: string) {
    if (!(event as InputEvent).isComposing) this.model().update(value);
  }
}

@Component({
  selector: 'dn-input-adapter',
  imports: [DnInputView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-input-view [model]="this" />',
})
export class DnInputAdapter extends DnInputBinding {}

@Directive()
export abstract class DnTextAreaBinding extends TextFieldBinding {
  readonly minRows = input<number>();
  readonly maxRows = input<number>();
  readonly autoSize = input(false, { transform: booleanAttribute });
  readonly rows = input(2);
  readonly state = computed(() =>
    getTextAreaState({
      ...this.options(),
      rows: this.rows(),
      minRows: this.minRows(),
      maxRows: this.maxRows(),
      autoSize: this.autoSize(),
    }),
  );
}

@Component({
  selector: 'dn-text-area-view',
  styles: [':host {display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let field = model();
    @let state = field.state();

    <div data-ui="text-area-field">
      <textarea
        [attr.data-clearable]="field.allowClear() ? '' : null"
        [attr.data-auto-size]="state.autoSize ? '' : null"
        [attr.data-min-rows]="state.minRows ?? (state.autoSize ? state.rows : null)"
        [attr.data-max-rows]="state.maxRows"
        [style.--dreadnought-text-area-min-rows]="state.minRows ?? state.rows"
        [style.--dreadnought-text-area-max-rows]="state.maxRows"
        #control
        data-ui="text-area"
        [rows]="state.rows"
        [class]="rootClass()"
        [attr.id]="field.inputId()"
        [attr.name]="field.name()"
        [attr.aria-label]="field.label()"
        [placeholder]="field.placeholder()"
        [attr.maxlength]="field.maxLength()"
        [attr.aria-invalid]="state.invalid || null"
        [readOnly]="state.readOnly"
        [disabled]="state.disabled"
        [required]="state.required"
        [value]="field.text()"
        (input)="onInput($event, control.value)"
        (compositionend)="field.update(control.value)"
      ></textarea>
      @if (field.allowClear() && field.text() && !state.disabled && !state.readOnly) {
        <button
          type="button"
          data-slot="clear"
          aria-label="Очистить"
          (click)="field.update(''); control.focus()"
        >
          ×
        </button>
      }
      @if (field.showCount()) {
        <span data-slot="count"
          >{{ field.text().length }}
          @if (field.maxLength() !== undefined) {
            / {{ field.maxLength() }}
          }
        </span>
      }
    </div>
  `,
})
export class DnTextAreaView {
  readonly model = input.required<DnTextAreaBinding>();
  readonly rootClass = input('');
  protected onInput(event: Event, value: string) {
    if (!(event as InputEvent).isComposing) this.model().update(value);
  }
}

@Component({
  selector: 'dn-text-area-adapter',
  imports: [DnTextAreaView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-text-area-view [model]="this" />',
})
export class DnTextAreaAdapter extends DnTextAreaBinding {}
