import { NgTemplateOutlet } from '@angular/common';
import { TemplateRef } from '@angular/core';
import type { ChoiceSlotProps } from '@dreadnought/dom';
import { mountSelect, restoreRadio, type SelectSettings } from '@dreadnought/dom';
import { bindField } from '../fieldHost';
import { viewChild, ElementRef } from '@angular/core';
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
  readonly defaultChecked = input(false, { transform: booleanAttribute });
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
  readonly slotProps = input<ChoiceSlotProps>();
  readonly name = input<string>();
  readonly type = 'checkbox';
  readonly indeterminate = input(false, { transform: booleanAttribute });
  readonly value = input('on');
  readonly checked = input<boolean>();
  readonly checkedChange = output<boolean>();
  readonly state = computed(() =>
    getCheckableState({ ...this.flags(), checked: this.checked() ?? this.defaultChecked() }),
  );
  change(checked: boolean) {
    if (!this.disabled()) this.checkedChange.emit(checked);
  }
}
@Directive()
export abstract class DnRadioBinding extends ChoiceBinding {
  readonly slotProps = input<ChoiceSlotProps>();
  readonly type = 'radio';
  readonly name = input.required<string>();
  readonly value = input.required<string>();
  readonly selected = input<string>();
  readonly selectedChange = output<string>();
  readonly state = computed(() =>
    getCheckableState({
      ...this.flags(),
      checked:
        this.selected() === undefined ? this.defaultChecked() : this.selected() === this.value(),
    }),
  );
  change(checked: boolean) {
    if (checked && !this.disabled()) this.selectedChange.emit(this.value());
  }
}

@Component({
  selector: 'dn-check-view',
  imports: [NgTemplateOutlet],
  styles: [':host {display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` @let field = model();
    @let state = field.state();
    <label
      [class]="[rootClass(), field.slotProps()?.label?.className].join(' ')"
      [attr.data-ui]="field.type"
      [attr.id]="field.slotProps()?.label?.id"
      [attr.title]="field.slotProps()?.label?.title"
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
        [defaultChecked]="state.checked"
        [indeterminate]="mixed()"
        [attr.aria-checked]="mixed() ? 'mixed' : null"
        (change)="toggle(control)"
      />
      <span
        data-slot="indicator"
        [class]="field.slotProps()?.indicator?.className"
        [attr.id]="field.slotProps()?.indicator?.id"
        [attr.title]="field.slotProps()?.indicator?.title"
        aria-hidden="true"
      >
        @if (mixed()) {
          <span data-slot="mixed-mark"></span>
        } @else if (field.type === 'checkbox') {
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
        } @else {
          <span data-slot="dot"></span>
        }</span
      ><span data-slot="label"><ng-content /></span>
    </label>`,
})
export class DnCheckView {
  readonly check = input<TemplateRef<unknown>>();
  protected readonly mixed = computed(() => {
    const field = this.model();
    return field.type === 'checkbox' && field.indeterminate();
  });
  protected toggle(control: HTMLInputElement) {
    const field = this.model();
    field.change(control.checked);
    if (field.type === 'checkbox') {
      control.checked = field.checked() ?? control.checked;
      control.indeterminate = field.indeterminate();
    } else restoreRadio(control, field.selected());
  }
  readonly model = input.required<DnCheckboxBinding | DnRadioBinding>();
  readonly rootClass = input('');
}
@Directive()
export abstract class DnSelectBinding extends ChoiceBinding {
  readonly slotProps =
    input<
      Partial<
        Record<
          'root' | 'popup' | 'control' | 'selection' | 'indicator' | 'clear' | 'option',
          { className?: string; title?: string }
        >
      >
    >();
  readonly name = input<string>();
  readonly value = input<string>();
  readonly values = input<readonly string[]>();
  readonly open = input<boolean>();
  readonly defaultOpen = input(false, { transform: booleanAttribute });
  readonly autoAdjustOverflow = input(true, { transform: booleanAttribute });
  readonly virtual = input<SelectSettings['virtual']>();
  readonly defaultValue = input<SelectSettings['defaultValue']>();
  readonly placement = input<SelectSettings['placement']>();
  readonly maxTagCount = input<number>();
  readonly emptyContent = input<string>();
  readonly loadingContent = input<string>();
  readonly clearLabel = input<string>();
  readonly clearContent = input<string>();
  readonly removeContent = input<string>();
  readonly indicator = input<string>();
  readonly removeLabel = input<SelectSettings['removeLabel']>();
  readonly tagRender = input<SelectSettings['tagRender']>();
  readonly optionRender = input<SelectSettings['optionRender']>();
  readonly custom = computed(
    () =>
      this.open() !== undefined ||
      this.defaultOpen() ||
      this.defaultValue() !== undefined ||
      !!this.virtual() ||
      this.maxTagCount() !== undefined ||
      !!this.placement() ||
      !this.autoAdjustOverflow() ||
      !!this.emptyContent() ||
      !!this.loadingContent() ||
      !!this.clearLabel() ||
      this.clearContent() !== undefined ||
      this.removeContent() !== undefined ||
      this.indicator() !== undefined ||
      !!this.removeLabel() ||
      !!this.tagRender() ||
      !!this.optionRender() ||
      !!this.slotProps() ||
      this.options().some((o) => 'options' in o),
  );
  readonly valuesChange = output<string[]>();
  readonly multiple = input(false, { transform: booleanAttribute });
  readonly showSearch = input(false, { transform: booleanAttribute });
  readonly allowClear = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly maxCount = input<number>();
  readonly filterOption = input<SelectSettings['filterOption']>(true);
  readonly optionFilterProp = input<SelectSettings['optionFilterProp']>();
  readonly filterSort = input<SelectSettings['filterSort']>();
  readonly openChange = output<boolean>();
  readonly search = output<string>();
  readonly valueChange = output<string>();
  readonly options = input.required<SelectSettings['options']>();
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
  selector: 'dn-select-field',
  template: '<div #host></div>',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DnSelectField {
  readonly model = input.required<DnSelectBinding>();
  readonly classes = input<SelectSettings['classes']>();
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    bindField(
      this.host,
      (root) =>
        mountSelect(root, {
          change: (v) =>
            Array.isArray(v) ? this.model().valuesChange.emit(v) : this.model().valueChange.emit(v),
          open: (v) => this.model().openChange.emit(v),
          search: (v) => this.model().search.emit(v),
        }),
      () => {
        const f = this.model();
        return {
          classes: this.classes(),
          value: f.multiple() ? f.values() : f.value(),
          open: f.open(),
          defaultOpen: f.defaultOpen(),
          defaultValue: f.defaultValue(),
          virtual: f.virtual(),
          maxTagCount: f.maxTagCount(),
          placement: f.placement(),
          autoAdjustOverflow: f.autoAdjustOverflow(),
          emptyContent: f.emptyContent(),
          loadingContent: f.loadingContent(),
          clearLabel: f.clearLabel(),
          clearContent: f.clearContent(),
          removeContent: f.removeContent(),
          indicator: f.indicator(),
          removeLabel: f.removeLabel(),
          tagRender: f.tagRender(),
          optionRender: f.optionRender(),
          slotProps: f.slotProps(),
          options: f.options(),
          label: f.label(),
          name: f.name(),
          placeholder: f.placeholder(),
          multiple: f.multiple(),
          showSearch: f.showSearch(),
          allowClear: f.allowClear(),
          loading: f.loading(),
          maxCount: f.maxCount(),
          disabled: f.disabled(),
          invalid: f.invalid(),
          required: f.required(),
          filterOption: f.filterOption(),
          filterSort: f.filterSort(),
          optionFilterProp: f.optionFilterProp(),
        };
      },
    );
  }
}
@Component({
  selector: 'dn-select-view',
  imports: [DnSelectField],
  styles: [':host {display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` @let field = model();
    @let state = field.state();
    @if (
      field.custom() ||
      field.multiple() ||
      field.showSearch() ||
      field.allowClear() ||
      field.loading()
    ) {
      <dn-select-field [model]="field" [classes]="classes()" />
    } @else {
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
      </select>
    }`,
})
export class DnSelectView {
  readonly classes = input<SelectSettings['classes']>();
  readonly model = input.required<DnSelectBinding>();
  protected onChange(control: HTMLSelectElement) {
    const next = control.value;
    control.value = this.model().value() ?? '';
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
