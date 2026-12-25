import {
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  forwardRef,
  input,
} from '@angular/core';
import {
  DnCheckboxBinding,
  DnRadioBinding,
  DnSelectBinding,
  DnCheckView,
  DnSelectView,
  DnInputBinding,
  DnInputView,
  DnTextAreaBinding,
  DnTextAreaView,
  DnButtonAdapter,
  DnPaginationBinding,
  DnPaginationView,
  DnSwitchBinding,
  DnSwitchView,
} from '@dreadnought/angular/unstyled';
import {
  checkboxPresentation,
  radioPresentation,
  selectPresentation,
  inputPresentation,
  textAreaPresentation,
  buttonPresentation,
  loaderPresentation,
  paginationPresentation,
  switchPresentation,
} from '@dreadnought/ui';

@Directive({
  selector: 'button[dnButton],a[dnButton]',
  hostDirectives: [
    {
      directive: DnButtonAdapter,
      inputs: ['disabled', 'loading', 'type', 'href', 'tabindex'],
      outputs: ['dnActivate'],
    },
  ],
  host: { '[class]': 'classes()' },
})
export class DnButton {
  readonly variant = input<keyof typeof buttonPresentation.variants>('primary');
  readonly size = input<keyof typeof buttonPresentation.sizes>('default');
  protected readonly classes = computed(() =>
    [
      buttonPresentation.root,
      buttonPresentation.variants[this.variant()],
      buttonPresentation.sizes[this.size()],
    ]
      .filter(Boolean)
      .join(' '),
  );
}

@Component({
  selector: 'dn-switch',
  styles: [':host, dn-switch-view { display: inline-flex; }'],
  imports: [DnSwitchView],
  providers: [{ provide: DnSwitchBinding, useExisting: forwardRef(() => DnSwitch) }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dn-switch-view [model]="this" [rootClass]="appearance.root">
      @if (loading()) {
        <span data-ui="loader" data-size="small" [class]="loader.root">
          <span [class]="loader.graphic"></span>
        </span>
      }
      <ng-content />
    </dn-switch-view>
  `,
})
export class DnSwitch extends DnSwitchBinding {
  protected readonly appearance = switchPresentation;
  protected readonly loader = loaderPresentation;
}

@Component({
  selector: 'dn-pagination',
  styles: [':host, dn-pagination-view { display: block; }'],
  imports: [DnPaginationView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-pagination-view [model]="this" [classes]="appearance" />',
})
export class DnPagination extends DnPaginationBinding {
  protected readonly appearance = paginationPresentation;
}

@Component({
  selector: 'dn-input',
  imports: [DnInputView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-input-view [model]="this" [rootClass]="classes()" />',
})
export class DnInput extends DnInputBinding {
  readonly variant = input<keyof typeof inputPresentation.variants>('filled');
  readonly controlSize = input<keyof typeof inputPresentation.sizes>('default');
  protected readonly classes = computed(() =>
    [
      inputPresentation.root,
      inputPresentation.variants[this.variant()],
      inputPresentation.sizes[this.controlSize()],
    ]
      .filter(Boolean)
      .join(' '),
  );
}

@Component({
  selector: 'dn-text-area',
  imports: [DnTextAreaView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-text-area-view [model]="this" [rootClass]="classes()" />',
})
export class DnTextArea extends DnTextAreaBinding {
  readonly variant = input<keyof typeof textAreaPresentation.variants>('filled');
  readonly controlSize = input<keyof typeof textAreaPresentation.sizes>('default');
  protected readonly classes = computed(() =>
    [
      textAreaPresentation.root,
      textAreaPresentation.variants[this.variant()],
      textAreaPresentation.sizes[this.controlSize()],
    ]
      .filter(Boolean)
      .join(' '),
  );
}

@Component({
  selector: 'dn-checkbox',
  imports: [DnCheckView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-check-view [model]="this" [rootClass]="rootClass"><ng-content /></dn-check-view>',
})
export class DnCheckbox extends DnCheckboxBinding {
  protected readonly rootClass = checkboxPresentation.root;
}

@Component({
  selector: 'dn-radio',
  imports: [DnCheckView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-check-view [model]="this" [rootClass]="rootClass"><ng-content /></dn-check-view>',
})
export class DnRadio extends DnRadioBinding {
  protected readonly rootClass = radioPresentation.root;
}

@Component({
  selector: 'dn-select',
  imports: [DnSelectView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-select-view [model]="this" [rootClass]="rootClass"></dn-select-view>',
})
export class DnSelect extends DnSelectBinding {
  protected readonly rootClass = selectPresentation.root + ' ' + selectPresentation.variants.filled;
}
