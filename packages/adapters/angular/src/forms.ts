import { Directive, forwardRef, inject } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import type { ControlValueAccessor } from '@angular/forms';
import { DnSwitchBinding } from '@dreadnought/angular/unstyled';

@Directive({
  selector:
    'dn-switch[formControl],dn-switch[formControlName],dn-switch[ngModel],dn-switch-adapter[formControl],dn-switch-adapter[formControlName],dn-switch-adapter[ngModel]',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DnSwitchValueAccessor),
      multi: true,
    },
  ],
})
export class DnSwitchValueAccessor implements ControlValueAccessor {
  private readonly field = inject(DnSwitchBinding, { self: true });
  private change: (value: boolean) => void = () => {};
  private touched: () => void = () => {};

  constructor() {
    this.field.checkedChange.subscribe((value) => this.change(value));
    this.field.controlBlur.subscribe(() => this.touched());
  }
  writeValue(value: boolean | null) {
    this.field.formValue.set(value ?? false);
  }
  registerOnChange(fn: (value: boolean) => void) {
    this.change = fn;
  }
  registerOnTouched(fn: () => void) {
    this.touched = fn;
  }
  setDisabledState(disabled: boolean) {
    this.field.formDisabled.set(disabled);
  }
}
