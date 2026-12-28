import { Component, computed, input, ChangeDetectionStrategy } from '@angular/core';
import { DnIconAdapter } from '@dreadnought/angular/unstyled';
import { iconGeometry, iconPresentation, type IconName } from '@dreadnought/ui';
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
