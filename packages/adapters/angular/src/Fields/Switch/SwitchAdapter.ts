import type { ChoiceSlotProps } from '@dreadnought/dom';
import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  Directive,
  ElementRef,
  forwardRef,
  inject,
  input,
  isDevMode,
  output,
  signal,
  viewChild,
} from '@angular/core';
import type { AfterViewChecked } from '@angular/core';
import { getCheckableState } from '@dreadnought/core';

function optionalBoolean(value: unknown) {
  return value === undefined ? undefined : booleanAttribute(value);
}

@Directive()
export abstract class DnSwitchBinding {
  readonly slotProps = input<ChoiceSlotProps>();
  readonly checked = input(undefined, { transform: optionalBoolean });
  readonly defaultChecked = input(undefined, { transform: optionalBoolean });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly name = input<string>();
  readonly value = input('on');
  readonly inputId = input<string>();
  readonly label = input<string>();
  readonly checkedChange = output<boolean>();
  readonly controlBlur = output<void>();
  readonly formValue = signal<boolean | undefined>(undefined);
  readonly formDisabled = signal(false);
  private readonly local = signal<boolean | undefined>(undefined);
  readonly state = computed(() => {
    if (
      isDevMode() &&
      this.formValue() !== undefined &&
      (this.checked() !== undefined || this.defaultChecked() !== undefined)
    ) {
      throw new Error('DnSwitch: use either Angular Forms or checked/defaultChecked.');
    }
    return getCheckableState({
      checked: this.formValue() ?? this.checked() ?? this.local() ?? this.defaultChecked() ?? false,
      invalid: this.invalid(),
      required: this.required(),
      disabled: this.formDisabled() || this.disabled(),
    });
  });

  reset() {
    this.local.set(undefined);
  }

  request(checked: boolean) {
    if (this.state().disabled || this.loading()) return;
    if (this.formValue() !== undefined) this.formValue.set(checked);
    else if (this.checked() === undefined) this.local.set(checked);
    this.checkedChange.emit(checked);
  }
}

@Component({
  selector: 'dn-switch-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let field = model();
    @let state = field.state();
    <label
      data-ui="switch"
      [class]="[rootClass(), field.slotProps()?.label?.className].join(' ')"
      [attr.id]="field.slotProps()?.label?.id"
      [attr.title]="field.slotProps()?.label?.title"
      [attr.data-disabled]="state.disabled ? '' : null"
      [attr.data-invalid]="state.invalid ? '' : null"
      [attr.data-loading]="field.loading() ? '' : null"
    >
      <input
        #control
        type="checkbox"
        role="switch"
        data-slot="control"
        [attr.id]="field.inputId()"
        [attr.name]="field.name()"
        [value]="field.value()"
        [attr.aria-label]="field.label()"
        [attr.aria-invalid]="state.invalid || null"
        [attr.aria-busy]="field.loading() || null"
        [attr.aria-disabled]="field.loading() || null"
        [required]="state.required"
        [disabled]="state.disabled"
        [checked]="state.checked"
        (click)="blockLoading($event)"
        (change)="change(control)"
        (blur)="field.controlBlur.emit()"
      />
      <span
        data-slot="indicator"
        [class]="field.slotProps()?.indicator?.className"
        [attr.id]="field.slotProps()?.indicator?.id"
        [attr.title]="field.slotProps()?.indicator?.title"
        aria-hidden="true"
        ><ng-content select="[data-ui=loader]"
      /></span>
      <span data-slot="label"><ng-content /></span>
    </label>
  `,
})
export class DnSwitchView implements AfterViewChecked {
  readonly model = input.required<DnSwitchBinding>();
  readonly rootClass = input('');
  private readonly control = viewChild.required<ElementRef<HTMLInputElement>>('control');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const input = this.control().nativeElement;
      const form = input.form;
      if (!form) return;
      const reset = (event: Event) =>
        queueMicrotask(() => {
          if (this.destroyRef.destroyed || event.defaultPrevented) return;
          this.model().reset();
          input.checked = this.model().state().checked;
        });
      form.addEventListener('reset', reset);
      this.destroyRef.onDestroy(() => form.removeEventListener('reset', reset));
    });
  }

  protected blockLoading(event: Event) {
    if (!this.model().loading()) return;
    event.preventDefault();
    event.stopPropagation();
  }

  ngAfterViewChecked() {
    const input = this.control().nativeElement;
    const checked = this.model().state().checked;
    if (input.checked !== checked) input.checked = checked;
  }

  protected change(input: HTMLInputElement) {
    this.model().request(input.checked);
    input.checked = this.model().state().checked;
  }
}

@Component({
  selector: 'dn-switch-adapter',
  imports: [DnSwitchView],
  providers: [{ provide: DnSwitchBinding, useExisting: forwardRef(() => DnSwitchAdapter) }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-switch-view [model]="this"><ng-content /></dn-switch-view>',
})
export class DnSwitchAdapter extends DnSwitchBinding {}
