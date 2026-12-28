import { DnIcon } from './Icon';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { DnCheckView, DnCheckboxBinding } from '@dreadnought/angular/unstyled';
import { checkboxPresentation } from '@dreadnought/ui';
@Component({
  selector: 'dn-checkbox',
  styles: [':host {display:contents}'],
  imports: [DnCheckView, DnIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
    '<ng-template #check><span style="display:inline-flex"><dn-icon name="check" /></span></ng-template><dn-check-view [check]="check" [model]="this" [rootClass]="rootClass"><ng-content /></dn-check-view>',
})
export class DnCheckbox extends DnCheckboxBinding {
  protected readonly rootClass = checkboxPresentation.root;
}
