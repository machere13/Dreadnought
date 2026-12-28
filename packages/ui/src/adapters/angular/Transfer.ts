import { Component, ChangeDetectionStrategy } from '@angular/core';
import { transferPresentation } from '@dreadnought/ui';
import { DnTransferAdapter, DnTransferBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-transfer',
  styles: [':host{display:contents}'],
  imports: [DnTransferAdapter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<dn-transfer-adapter
    [controls]="controls()"
    [classes]="styles"
    [label]="label()"
    [value]="value()"
    [defaultValue]="defaultValue()"
    [disabled]="disabled()"
    [items]="items()"
    [sourceTitle]="sourceTitle()"
    [labels]="labels()"
    [targetTitle]="targetTitle()"
    (valueChange)="valueChange.emit($event)"
  />`,
})
export class DnTransfer extends DnTransferBinding {
  protected styles = transferPresentation;
}
