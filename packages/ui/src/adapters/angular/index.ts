import { ElementRef, inject } from '@angular/core';
import { mergeSlotClasses } from '@dreadnought/ui';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  forwardRef,
  input,
} from '@angular/core';
import {
  DnIconAdapter,
  DnLoaderBinding,
  DnLoaderView,
  DnCheckboxGroupBinding,
  DnRadioGroupBinding,
  DnCheckboxGroupView,
  DnRadioGroupView,
  DnEmptyBinding,
  DnProgressBinding,
  DnSkeletonBinding,
  DnEmptyView,
  DnProgressView,
  DnSkeletonView,
  DnAlertBinding,
  DnToastBinding,
  DnViewportBinding,
  DnAlertView,
  DnToastView,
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
  emptyPresentation,
  skeletonPresentation,
  progressPresentation,
  alertPresentation,
  toastPresentation,
  iconGeometry,
  iconPresentation,
  type IconName,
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
  exportAs: 'dnButton',
  hostDirectives: [
    {
      directive: DnButtonAdapter,
      inputs: ['disabled', 'loading', 'type', 'href', 'tabindex', 'iconPosition'],
      outputs: ['dnActivate'],
    },
  ],
  host: {
    '[class]': 'classes()',
    '[attr.data-size]': 'size()',
    '[attr.data-variant]': 'variant()',
  },
})
export class DnButton {
  private readonly controlHost =
    inject<ElementRef<HTMLButtonElement | HTMLAnchorElement>>(ElementRef);
  getControl(): HTMLButtonElement | HTMLAnchorElement | null {
    return this.controlHost.nativeElement;
  }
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
  template: '<dn-pagination-view [model]="this" [classes]="appearance()" />',
})
export class DnPagination extends DnPaginationBinding {
  readonly slotClassNames = input<Partial<Record<keyof typeof paginationPresentation, string>>>();
  protected readonly appearance = computed(() =>
    mergeSlotClasses(paginationPresentation, this.slotClassNames()),
  );
}

@Component({
  selector: 'dn-input',
  styles: [':host {display:contents}'],
  imports: [DnInputView, forwardRef(() => DnIcon)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
    '<dn-input-view [model]="this" [rootClass]="classes()"><dn-icon dnClear name="close"/><dn-icon dnincrease name="down" data-step-arrow/><dn-icon dndecrease name="down" data-step-arrow/><dn-icon dnShow name="eye"/><dn-icon dnHide name="eye-off"/></dn-input-view>',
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
  styles: [':host {display:contents}'],
  imports: [DnTextAreaView, forwardRef(() => DnIcon)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
    '<dn-text-area-view [model]="this" [rootClass]="classes()"><dn-icon dnClear name="close"/></dn-text-area-view>',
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
  styles: [':host {display:contents}'],
  imports: [DnCheckView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-check-view [model]="this" [rootClass]="rootClass"><ng-content /></dn-check-view>',
})
export class DnCheckbox extends DnCheckboxBinding {
  protected readonly rootClass = checkboxPresentation.root;
}

@Component({
  selector: 'dn-radio',
  styles: [':host {display:contents}'],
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
  template:
    '<dn-select-view [model]="this" [rootClass]="appearance().root" [classes]="appearance()"></dn-select-view>',
})
export class DnSelect extends DnSelectBinding {
  readonly variant = input<keyof typeof selectPresentation.variants>('filled');
  readonly controlSize = input<keyof typeof selectPresentation.sizes>('default');
  protected readonly appearance = computed(() => ({
    ...selectPresentation,
    root: [
      selectPresentation.root,
      selectPresentation.variants[this.variant()],
      selectPresentation.sizes[this.controlSize()],
    ]
      .filter(Boolean)
      .join(' '),
  }));
}

@Component({
  selector: 'dn-icon',
  imports: [DnIconAdapter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [':host{display:contents}'],
  template: ` <dn-icon-adapter [label]="label()" [rootClass]="rootClass">
    <svg [attr.viewBox]="icon().viewBox" fill="currentColor" focusable="false" aria-hidden="true">
      @for (d of icon().paths; track $index) {
        <path [attr.d]="d" />
      }
    </svg>
  </dn-icon-adapter>`,
})
export class DnIcon {
  readonly name = input.required<IconName>();
  readonly label = input<string>();
  protected readonly rootClass = iconPresentation.root;
  protected readonly icon = computed(() => iconGeometry(this.name()));
}
@Component({
  selector: 'dn-loader',
  imports: [DnLoaderView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
    '<dn-loader-view [model]="this" [classes]="classes" [size]="size()"><ng-content /></dn-loader-view>',
})
export class DnLoader extends DnLoaderBinding {
  readonly size = input<'small' | 'default' | 'large'>('default');
  protected readonly classes = loaderPresentation;
}

@Component({
  selector: 'dn-checkbox-group',
  imports: [DnCheckboxGroupView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
    '<dn-checkbox-group-view [model]="this" [rootClass]="classes.group" [itemClass]="classes.root" />',
})
export class DnCheckboxGroup extends DnCheckboxGroupBinding {
  protected readonly classes = checkboxPresentation;
}
@Component({
  selector: 'dn-radio-group',
  imports: [DnRadioGroupView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
    '<dn-radio-group-view [model]="this" [rootClass]="classes.group" [itemClass]="classes.root" />',
})
export class DnRadioGroup extends DnRadioGroupBinding {
  protected readonly classes = radioPresentation;
}

@Component({
  selector: 'dn-empty',
  imports: [DnEmptyView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
    '<dn-empty-view [model]="this" [rootClass]="classes.root"><ng-content select="[dnEmptyIcon]"/><ng-content/></dn-empty-view>',
})
export class DnEmpty extends DnEmptyBinding {
  protected readonly classes = emptyPresentation;
}
@Component({
  selector: 'dn-skeleton',
  imports: [DnSkeletonView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-skeleton-view [model]="this" [rootClass]="classes.root"></dn-skeleton-view>',
})
export class DnSkeleton extends DnSkeletonBinding {
  protected readonly classes = skeletonPresentation;
}
@Component({
  selector: 'dn-progress',
  imports: [DnProgressView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
    '<dn-progress-view [model]="this" [classes]="classes" [status]="status()"></dn-progress-view>',
})
export class DnProgress extends DnProgressBinding {
  protected readonly classes = progressPresentation;
  readonly status = input<'normal' | 'success' | 'error'>('normal');
}

const noticeIcons = {
  info: 'info-circle',
  success: 'check-circle',
  error: 'close-circle',
  warning: 'warning',
} as const;
@Component({
  selector: 'dn-alert',
  styles: [':host, [dnNoticeIcon], [dnNoticeClose] { display: contents; }'],
  imports: [DnAlertView, DnIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <dn-alert-view [model]="this" [classes]="classes" [variant]="variant()">
    <span dnNoticeIcon
      ><ng-content select="[dnNoticeIcon]"><dn-icon [name]="icons[type()]" /></ng-content></span
    ><span dnNoticeClose
      ><ng-content select="[dnNoticeClose]"><dn-icon name="close" /></ng-content
    ></span>
    <ng-content
  /></dn-alert-view>`,
})
export class DnAlert extends DnAlertBinding {
  protected readonly classes = alertPresentation;
  protected readonly icons = noticeIcons;
  readonly variant = input<'outlined' | 'filled'>('outlined');
}
@Component({
  selector: 'dn-toast',
  styles: [':host, [dnNoticeIcon], [dnNoticeClose] { display: contents; }'],
  imports: [DnToastView, DnIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <dn-toast-view [model]="this" [classes]="classes">
    <span dnNoticeIcon
      ><ng-content select="[dnNoticeIcon]"><dn-icon [name]="icons[type()]" /></ng-content></span
    ><span dnNoticeClose
      ><ng-content select="[dnNoticeClose]"><dn-icon name="close" /></ng-content
    ></span>
    <ng-content
  /></dn-toast-view>`,
})
export class DnToast extends DnToastBinding {
  protected readonly classes = toastPresentation;
  protected readonly icons = noticeIcons;
}
@Component({
  selector: 'dn-toast-viewport',
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div
    role="region"
    data-ui="toast-viewport"
    [attr.aria-label]="label()"
    [attr.data-placement]="placement()"
    [class]="viewport"
  >
    <ng-content />
  </div>`,
})
export class DnToastViewport extends DnViewportBinding {
  protected readonly viewport = toastPresentation.viewport;
}

export * from './Popups';
export * from './Windows';
export * from './Structure';
export * from './Navigation';

export * from './Display';

export * from './Collections';

export * from './Pickers';

export * from './Transfer';

export * from './Compose';

export * from './Records';

export * from './Charts';
