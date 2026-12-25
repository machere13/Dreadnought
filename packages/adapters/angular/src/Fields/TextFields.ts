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
  readonly rows = input(2);
  readonly state = computed(() => getTextAreaState({ ...this.options(), rows: this.rows() }));
}

@Component({
  selector: 'dn-text-area-view',
  styles: [':host {display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let field = model();
    @let state = field.state();

    <textarea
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
