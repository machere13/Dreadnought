import { NgTemplateOutlet } from '@angular/common';
import { TemplateRef } from '@angular/core';
import {
  Component,
  Directive,
  ChangeDetectionStrategy,
  input,
  output,
  computed,
  booleanAttribute,
  signal,
} from '@angular/core';
import { getSelectionValue } from '@dreadnought/core';

@Directive()
abstract class Group {
  readonly options =
    input.required<readonly { label: string; value: string; disabled?: boolean }[]>();
  readonly label = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly items = computed(() => {
    const items = this.options();
    if (new Set(items.map((o) => o.value)).size !== items.length)
      throw Error('Group values must be unique');
    return items;
  });
}
@Directive()
export abstract class DnCheckboxGroupBinding extends Group {
  readonly name = input<string>();
  readonly value = input<readonly string[]>();
  readonly defaultValue = input<readonly string[]>();
  readonly valueChange = output<string[]>();
  private readonly local = signal<string[] | undefined>(undefined);
  readonly selected = computed(() => this.value() ?? this.local() ?? this.defaultValue() ?? []);
  change(value: string, checked: boolean) {
    if (this.disabled() || this.items().find((o) => o.value === value)?.disabled) return;
    const next = [
      ...getSelectionValue(this.selected(), { type: checked ? 'select' : 'deselect', value }, {}),
    ];
    if (this.value() === undefined) this.local.set(next);
    this.valueChange.emit(next);
  }
}
@Directive()
export abstract class DnRadioGroupBinding extends Group {
  readonly name = input.required<string>();
  readonly value = input<string>();
  readonly defaultValue = input('');
  readonly required = input(false, { transform: booleanAttribute });
  readonly valueChange = output<string>();
  private readonly local = signal<string | undefined>(undefined);
  readonly selected = computed(() => this.value() ?? this.local() ?? this.defaultValue());
  change(value: string) {
    if (this.disabled() || this.items().find((o) => o.value === value)?.disabled) return;
    if (this.value() === undefined) this.local.set(value);
    this.valueChange.emit(value);
  }
}
@Component({
  selector: 'dn-checkbox-group-view',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` @let field = model();
    <fieldset
      [class]="rootClass()"
      data-ui="checkbox-group"
      [attr.name]="field.name()"
      [disabled]="field.disabled()"
    >
      @if (field.label()) {
        <legend>{{ field.label() }}</legend>
      }
      @for (item of field.items(); track item.value) {
        <label
          [class]="itemClass()"
          [attr.data-disabled]="field.disabled() || item.disabled || null"
          [attr.data-invalid]="field.invalid() || null"
        >
          <input
            #control
            type="checkbox"
            data-slot="control"
            [attr.name]="field.name()"
            [value]="item.value"
            [attr.aria-invalid]="field.invalid() || null"
            [disabled]="field.disabled() || !!item.disabled"
            [checked]="field.selected().includes(item.value)"
            (change)="field.change(item.value, control.checked)"
          />
          <span data-slot="indicator" aria-hidden="true">
            @if (check(); as icon) {
              <ng-container [ngTemplateOutlet]="icon" />
            } @else {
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
            }
          </span>
          <span data-slot="label">{{ item.label }}</span></label
        >
      }
    </fieldset>`,
})
export class DnCheckboxGroupView {
  readonly check = input<TemplateRef<unknown>>();
  readonly model = input.required<DnCheckboxGroupBinding>();
  readonly rootClass = input('');
  readonly itemClass = input('');
}
@Component({
  selector: 'dn-checkbox-group-adapter',
  imports: [DnCheckboxGroupView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-checkbox-group-view [model]="this"/>',
})
export class DnCheckboxGroupAdapter extends DnCheckboxGroupBinding {}
@Component({
  selector: 'dn-radio-group-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` @let field = model();
    <fieldset
      [class]="rootClass()"
      data-ui="radio-group"
      role="radiogroup"
      [attr.name]="field.name()"
      [disabled]="field.disabled()"
    >
      @if (field.label()) {
        <legend>{{ field.label() }}</legend>
      }
      @for (item of field.items(); track item.value) {
        <label
          [class]="itemClass()"
          [attr.data-disabled]="field.disabled() || item.disabled || null"
          [attr.data-invalid]="field.invalid() || null"
        >
          <input
            #control
            type="radio"
            data-slot="control"
            [attr.name]="field.name()"
            [value]="item.value"
            [attr.aria-invalid]="field.invalid() || null"
            [disabled]="field.disabled() || !!item.disabled"
            [required]="field.required()"
            [checked]="field.selected() === item.value"
            (change)="field.change(item.value)"
          />
          <span data-slot="indicator" aria-hidden="true"><span data-slot="dot"></span></span>
          <span data-slot="label">{{ item.label }}</span></label
        >
      }
    </fieldset>`,
})
export class DnRadioGroupView {
  readonly model = input.required<DnRadioGroupBinding>();
  readonly rootClass = input('');
  readonly itemClass = input('');
}
@Component({
  selector: 'dn-radio-group-adapter',
  imports: [DnRadioGroupView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-radio-group-view [model]="this"/>',
})
export class DnRadioGroupAdapter extends DnRadioGroupBinding {}
