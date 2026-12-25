import {
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  forwardRef,
  input,
} from '@angular/core';
import {
  DnButtonAdapter,
  DnPaginationBinding,
  DnPaginationView,
  DnSwitchBinding,
  DnSwitchView,
} from '@dreadnought/angular/unstyled';
import {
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
