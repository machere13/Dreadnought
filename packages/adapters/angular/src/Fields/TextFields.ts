import { observeTextArea } from '@dreadnought/dom';
import {
  afterRenderEffect,
  viewChild,
  ElementRef,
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
  readonly clearContent = input<string>();
  readonly clearLabel = input<string>();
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
  readonly type = input<'text' | 'search' | 'email' | 'password' | 'tel' | 'url' | 'number'>(
    'text',
  );
  readonly min = input<number>();
  readonly max = input<number>();
  readonly step = input<number>();
  readonly prefix = input<string>();
  readonly suffix = input<string>();
  readonly passwordVisibilityLabels = input<{ show: string; hide: string }>();
  readonly passwordVisibilityContent = input<{ show: string; hide: string }>();
  readonly renderStepButton = input<(direction: 'increase' | 'decrease') => string>();
  readonly stepButtonLabels = input<{ increase: string; decrease: string }>();
  readonly passwordToggle = input(true, { transform: booleanAttribute });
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
      @if (field.prefix()) {
        <span data-slot="prefix">{{ field.prefix() }}</span>
      }
      <input
        #control
        data-slot="control"
        [type]="field.type() === 'password' && revealed() ? 'text' : field.type()"
        [attr.min]="field.min()"
        [attr.max]="field.max()"
        [attr.step]="field.step()"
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
          [attr.aria-label]="field.clearLabel() ?? 'Очистить'"
          (click)="field.update(''); control.focus()"
        >
          @if (field.clearContent() !== undefined) {
            {{ field.clearContent() }}
          } @else {
            <ng-content select="[dnClear]">×</ng-content>
          }
        </button>
      }
      @if (field.type() === 'number' && !state.readOnly) {
        <span data-slot="step-controls">
          <button
            type="button"
            data-slot="step-increase"
            [disabled]="state.disabled"
            [attr.aria-label]="field.stepButtonLabels()?.increase ?? 'Увеличить'"
            (click)="stepBy(control, true)"
          >
            @if (field.renderStepButton(); as render) {
              {{ render('increase') }}
            } @else {
              <ng-content select="[dnincrease]">+</ng-content>
            }
          </button>
          <button
            type="button"
            data-slot="step-decrease"
            [disabled]="state.disabled"
            [attr.aria-label]="field.stepButtonLabels()?.decrease ?? 'Уменьшить'"
            (click)="stepBy(control, false)"
          >
            @if (field.renderStepButton(); as render) {
              {{ render('decrease') }}
            } @else {
              <ng-content select="[dndecrease]">−</ng-content>
            }
          </button>
        </span>
      }
      @if (field.type() === 'password' && field.passwordToggle()) {
        <button
          type="button"
          data-slot="visibility-toggle"
          [disabled]="state.disabled"
          [attr.aria-label]="
            revealed()
              ? (field.passwordVisibilityLabels()?.hide ?? 'Скрыть пароль')
              : (field.passwordVisibilityLabels()?.show ?? 'Показать пароль')
          "
          [attr.aria-pressed]="revealed()"
          (click)="revealed.set(!revealed()); control.focus()"
        >
          @if (field.passwordVisibilityContent(); as content) {
            {{ revealed() ? content.hide : content.show }}
          } @else if (revealed()) {
            <ng-content select="[dnHide]">Скрыть</ng-content>
          } @else {
            <ng-content select="[dnShow]">Показать</ng-content>
          }
        </button>
      }
      @if (field.suffix()) {
        <span data-slot="suffix">{{ field.suffix() }}</span>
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
  protected readonly revealed = signal(false);
  protected stepBy(control: HTMLInputElement, up: boolean) {
    if (control.step === 'any') return;
    if (up) control.stepUp();
    else control.stepDown();
    this.model().update(control.value);
    control.focus();
  }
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
        [rows]="state.autoSize ? 1 : state.rows"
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
          [attr.aria-label]="field.clearLabel() ?? 'Очистить'"
          (click)="field.update(''); control.focus()"
        >
          @if (field.clearContent() !== undefined) {
            {{ field.clearContent() }}
          } @else {
            <ng-content select="[dnClear]">×</ng-content>
          }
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
  private readonly area = viewChild.required<ElementRef<HTMLTextAreaElement>>('control');
  constructor() {
    afterRenderEffect((cleanup) => {
      const field = this.model();
      const state = field.state();
      if (!state.autoSize) return;
      field.text();
      cleanup(observeTextArea(this.area().nativeElement, state));
    });
  }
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
