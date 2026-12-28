import { Component, ChangeDetectionStrategy } from '@angular/core';
import {
  tooltipPresentation,
  popoverPresentation,
  buttonPresentation,
  menuPresentation,
  dropdownPresentation,
} from '@dreadnought/ui';
const actions = {
  trigger: buttonPresentation.root + ' ' + buttonPresentation.variants.outlined,
  primary: buttonPresentation.root + ' ' + buttonPresentation.variants.primary,
};
const confirmationClasses = {
  ...actions,
  root: [popoverPresentation.root, popoverPresentation.confirmation].join(' '),
  cancel: [
    buttonPresentation.root,
    buttonPresentation.variants.secondary,
    buttonPresentation.sizes.compact,
  ].join(' '),
  primary: [
    buttonPresentation.root,
    buttonPresentation.variants.primary,
    buttonPresentation.sizes.compact,
  ].join(' '),
};
const menuClasses = { ...menuPresentation, menu: menuPresentation.root };
import { DnTooltipBinding, DnTooltipAdapter } from '@dreadnought/angular/unstyled';
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-tooltip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnTooltipAdapter],
  template: `<dn-tooltip-adapter
    [arrow]="arrow()"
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
    ><ng-container ngProjectAs="[dnTrigger]"
      ><ng-content select="[dnTrigger]">{{ label() }}</ng-content></ng-container
    ></dn-tooltip-adapter
  >`,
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
    [arrow]="arrow()"
    [open]="open()"
    [defaultOpen]="defaultOpen()"
    [classes]="styles"
    [label]="label()"
    [placement]="placement()"
    [autoAdjustOverflow]="autoAdjustOverflow()"
    [disabled]="disabled()"
    (openChange)="openChange.emit($event)"
    ><ng-container ngProjectAs="[dnTrigger]"
      ><ng-content select="[dnTrigger]">{{ label() }}</ng-content></ng-container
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
    [arrow]="arrow()"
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
    ><ng-container ngProjectAs="[dnTrigger]"
      ><ng-content select="[dnTrigger]">{{ label() }}</ng-content></ng-container
    ></dn-popconfirm-adapter
  >`,
})
export class DnPopconfirm extends DnPopconfirmBinding {
  protected readonly styles = confirmationClasses;
}
import { DnMenuBinding, DnMenuAdapter } from '@dreadnought/angular/unstyled';
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnMenuAdapter],
  template: `<dn-menu-adapter
    [slotProps]="slotProps()"
    [renderIndicator]="renderIndicator()"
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
    [menuProps]="menuProps()"
    [arrow]="arrow()"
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
    ><ng-container ngProjectAs="[dnTrigger]"
      ><ng-content select="[dnTrigger]">{{ label() }}</ng-content></ng-container
    ></dn-dropdown-adapter
  >`,
})
export class DnDropdown extends DnDropdownBinding {
  protected readonly styles = { ...actions, ...menuClasses, ...dropdownPresentation };
}
