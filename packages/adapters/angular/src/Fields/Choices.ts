import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  booleanAttribute,
  input,
  output,
  computed,
} from '@angular/core';
import { getCheckableState, getSelectState } from '@dreadnought/core';

@Directive()
abstract class ChoiceBinding {
  readonly label = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  protected flags() {
    return { disabled: this.disabled(), required: this.required(), invalid: this.invalid() };
  }
}

@Directive()
export abstract class DnCheckboxBinding extends ChoiceBinding {
  readonly name = input<string>();
  readonly type = 'checkbox';
  readonly indeterminate = input(false, { transform: booleanAttribute });
  readonly value = input('on');
  readonly checked = input.required<boolean>();
  readonly checkedChange = output<boolean>();
  readonly state = computed(() => getCheckableState({ ...this.flags(), checked: this.checked() }));
  change(checked: boolean) {
    if (!this.disabled()) this.checkedChange.emit(checked);
  }
}
@Directive()
export abstract class DnRadioBinding extends ChoiceBinding {
  readonly type = 'radio';
  readonly name = input.required<string>();
  readonly value = input.required<string>();
  readonly selected = input.required<string>();
  readonly selectedChange = output<string>();
  readonly state = computed(() =>
    getCheckableState({ ...this.flags(), checked: this.selected() === this.value() }),
  );
  change(checked: boolean) {
    if (checked && !this.disabled()) this.selectedChange.emit(this.value());
  }
}

@Component({
  selector: 'dn-check-view',
  styles: [':host {display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` @let field = model();
    @let state = field.state();
    <label
      [class]="rootClass()"
      [attr.data-disabled]="state.disabled || null"
      [attr.data-invalid]="state.invalid || null"
    >
      <input
        #control
        data-slot="control"
        [type]="field.type"
        [attr.name]="field.name()"
        [attr.aria-label]="field.label()"
        [attr.aria-invalid]="state.invalid || null"
        [required]="state.required"
        [disabled]="state.disabled"
        [value]="field.value()"
        [checked]="state.checked"
        [indeterminate]="mixed()"
        [attr.aria-checked]="mixed() ? 'mixed' : null"
        (change)="toggle(control)"
      />
      <span data-slot="indicator" aria-hidden="true">
        @if (mixed()) {
          <span data-slot="mixed-mark"></span>
        } @else if (field.type === 'checkbox') {
          <svg
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="M3 8l3 3 7-7" />
          </svg>
        } @else {
          <span data-slot="dot"></span>
        }</span
      ><span data-slot="label"><ng-content /></span>
    </label>`,
})
export class DnCheckView {
  protected readonly mixed = computed(() => {
    const field = this.model();
    return field.type === 'checkbox' && field.indeterminate();
  });
  protected toggle(control: HTMLInputElement) {
    const field = this.model();
    field.change(control.checked);
    if (field.type === 'checkbox') {
      control.checked = field.checked();
      control.indeterminate = field.indeterminate();
    }
  }
  readonly model = input.required<DnCheckboxBinding | DnRadioBinding>();
  readonly rootClass = input('');
}
@Directive()
export abstract class DnSelectBinding extends ChoiceBinding {
  readonly name = input<string>();
  readonly value = input.required<string>();
  readonly valueChange = output<string>();
  readonly options =
    input.required<readonly { value: string; label: string; disabled?: boolean }[]>();
  readonly placeholder = input('');
  readonly state = computed(() =>
    getSelectState({ ...this.flags(), value: this.value() || null, options: this.options() }),
  );
  change(value: string) {
    if (!this.disabled() && this.state().options.some((o) => o.value === value && !o.disabled))
      this.valueChange.emit(value);
  }
}
@Component({
  selector: 'dn-select-view',
  styles: [':host {display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` @let field = model();
    @let state = field.state();
    <select
      #control
      [class]="rootClass()"
      [attr.name]="field.name()"
      [attr.aria-label]="field.label()"
      [attr.aria-invalid]="state.invalid || null"
      [required]="state.required"
      [disabled]="state.disabled"
      (change)="onChange(control)"
    >
      <option disabled value="" [selected]="!field.value()">{{ field.placeholder() }}</option>
      @for (item of state.options; track item.value) {
        <option
          [value]="item.value"
          [selected]="field.value() === item.value"
          [disabled]="!!item.disabled"
        >
          {{ item.label }}
        </option>
      }
    </select>`,
})
export class DnSelectView {
  readonly model = input.required<DnSelectBinding>();
  protected onChange(control: HTMLSelectElement) {
    const next = control.value;
    control.value = this.model().value();
    this.model().change(next);
  }
  readonly rootClass = input('');
}

@Component({
  selector: 'dn-checkbox-adapter',
  imports: [DnCheckView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-check-view [model]="this" ><ng-content /></dn-check-view>',
})
export class DnCheckboxAdapter extends DnCheckboxBinding {}

@Component({
  selector: 'dn-radio-adapter',
  imports: [DnCheckView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-check-view [model]="this" ><ng-content /></dn-check-view>',
})
export class DnRadioAdapter extends DnRadioBinding {}

@Component({
  selector: 'dn-select-adapter',
  imports: [DnSelectView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-select-view [model]="this" ></dn-select-view>',
})
export class DnSelectAdapter extends DnSelectBinding {}
