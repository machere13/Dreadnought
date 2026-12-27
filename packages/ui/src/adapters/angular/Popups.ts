import { Component, ChangeDetectionStrategy } from '@angular/core';
import {
  tooltipPresentation,
  popoverPresentation,
  buttonPresentation,
  menuPresentation,
} from '@dreadnought/ui';
const actions = {
  trigger: buttonPresentation.root + ' ' + buttonPresentation.variants.outlined,
  primary: buttonPresentation.root + ' ' + buttonPresentation.variants.primary,
};
const menuClasses = { ...menuPresentation, menu: menuPresentation.root };
import { DnTooltipBinding, DnTooltipAdapter } from '@dreadnought/angular/unstyled';
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-tooltip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnTooltipAdapter],
  template: `<dn-tooltip-adapter
    [describedBy]="describedBy()"
    [open]="open()"
    [defaultOpen]="defaultOpen()"
    [openDelay]="openDelay()"
    [closeDelay]="closeDelay()"
    [classes]="styles"
    [label]="label()"
    [placement]="placement()"
    [autoAdjustOverflow]="autoAdjustOverflow()"
    [disabled]="disabled()"
    [description]="description()"
    [delay]="delay()"
    (openChange)="openChange.emit($event)"
  ></dn-tooltip-adapter>`,
})
export class DnTooltip extends DnTooltipBinding {
  protected readonly styles = { ...actions, ...tooltipPresentation };
}
import { DnPopoverBinding, DnPopoverAdapter } from '@dreadnought/angular/unstyled';
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-popover',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnPopoverAdapter],
  template: `<dn-popover-adapter
    [open]="open()"
    [defaultOpen]="defaultOpen()"
    [classes]="styles"
    [label]="label()"
    [placement]="placement()"
    [autoAdjustOverflow]="autoAdjustOverflow()"
    [disabled]="disabled()"
    (openChange)="openChange.emit($event)"
    ><ng-content
  /></dn-popover-adapter>`,
})
export class DnPopover extends DnPopoverBinding {
  protected readonly styles = { ...actions, ...popoverPresentation };
}
import { DnPopconfirmBinding, DnPopconfirmAdapter } from '@dreadnought/angular/unstyled';
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-popconfirm',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnPopconfirmAdapter],
  template: `<dn-popconfirm-adapter
    [description]="description()"
    [pendingLabel]="pendingLabel()"
    [errorMessage]="errorMessage()"
    [classes]="styles"
    [label]="label()"
    [placement]="placement()"
    [autoAdjustOverflow]="autoAdjustOverflow()"
    [disabled]="disabled()"
    [title]="title()"
    [confirmText]="confirmText()"
    [cancelText]="cancelText()"
    [confirmAction]="confirmAction()"
    (openChange)="openChange.emit($event)"
    (confirm)="confirm.emit()"
    (cancel)="cancel.emit()"
  ></dn-popconfirm-adapter>`,
})
export class DnPopconfirm extends DnPopconfirmBinding {
  protected readonly styles = { ...actions, ...popoverPresentation };
}
import { DnMenuBinding, DnMenuAdapter } from '@dreadnought/angular/unstyled';
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnMenuAdapter],
  template: `<dn-menu-adapter
    [mode]="mode()"
    [openKeys]="openKeys()"
    [defaultOpenKeys]="defaultOpenKeys()"
    (openKeysChange)="openKeysChange.emit($event)"
    [classes]="styles"
    [label]="label()"
    [items]="items()"
    [value]="value()"
    (selectItem)="selectItem.emit($event)"
  ></dn-menu-adapter>`,
})
export class DnMenu extends DnMenuBinding {
  protected readonly styles = menuClasses;
}
import { DnDropdownBinding, DnDropdownAdapter } from '@dreadnought/angular/unstyled';
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-dropdown',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnDropdownAdapter],
  template: `<dn-dropdown-adapter
    [initialFocus]="initialFocus()"
    [open]="open()"
    [defaultOpen]="defaultOpen()"
    [classes]="styles"
    [label]="label()"
    [placement]="placement()"
    [autoAdjustOverflow]="autoAdjustOverflow()"
    [disabled]="disabled()"
    [items]="items()"
    [value]="value()"
    (openChange)="openChange.emit($event)"
    (selectItem)="selectItem.emit($event)"
  ></dn-dropdown-adapter>`,
})
export class DnDropdown extends DnDropdownBinding {
  protected readonly styles = { ...actions, ...menuClasses, root: menuPresentation.popup };
}
