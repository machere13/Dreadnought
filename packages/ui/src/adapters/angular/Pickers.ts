import { Component, ChangeDetectionStrategy } from '@angular/core';
import { treeFieldPresentation } from '@dreadnought/ui';
import { DnTreeSelectAdapter, DnTreeSelectBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-tree-select',
  styles: [':host{display:contents}'],
  imports: [DnTreeSelectAdapter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<dn-tree-select-adapter
    [classes]="styles"
    [label]="label()"
    [value]="value()"
    [defaultValue]="defaultValue()"
    [disabled]="disabled()"
    [open]="open()"
    [defaultOpen]="defaultOpen()"
    [allowClear]="allowClear()"
    [clearLabel]="clearLabel()"
    [name]="name()"
    [form]="form()"
    [triggerId]="triggerId()"
    [popupClassName]="popupClassName()"
    [clearContent]="clearContent()"
    [placement]="placement()"
    [autoAdjustOverflow]="autoAdjustOverflow()"
    [invalid]="invalid()"
    (openChange)="openChange.emit($event)"
    [items]="items()"
    [records]="records()"
    [getKey]="getKey()"
    [getLabel]="getLabel()"
    [getChildren]="getChildren()"
    [getDisabled]="getDisabled()"
    [getSelectable]="getSelectable()"
    [getCheckDisabled]="getCheckDisabled()"
    [showSearch]="showSearch()"
    [emptyContent]="emptyContent()"
    [expandedKeys]="expandedKeys()"
    [defaultExpandedKeys]="defaultExpandedKeys()"
    (expandedKeysChange)="expandedKeysChange.emit($event)"
    [multiple]="multiple()"
    [checkStrictly]="checkStrictly()"
    [placeholder]="placeholder()"
    (valueChange)="valueChange.emit($event)"
  />`,
})
export class DnTreeSelect extends DnTreeSelectBinding {
  protected styles = treeFieldPresentation;
}
import { cascadeFieldPresentation } from '@dreadnought/ui';
import { DnCascaderAdapter, DnCascaderBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-cascader',
  styles: [':host{display:contents}'],
  imports: [DnCascaderAdapter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<dn-cascader-adapter
    [classes]="styles"
    [label]="label()"
    [value]="value()"
    [defaultValue]="defaultValue()"
    [disabled]="disabled()"
    [open]="open()"
    [defaultOpen]="defaultOpen()"
    [allowClear]="allowClear()"
    [clearLabel]="clearLabel()"
    [name]="name()"
    [form]="form()"
    [triggerId]="triggerId()"
    [popupClassName]="popupClassName()"
    [clearContent]="clearContent()"
    [placement]="placement()"
    [autoAdjustOverflow]="autoAdjustOverflow()"
    [invalid]="invalid()"
    (openChange)="openChange.emit($event)"
    [options]="options()"
    [emptyContent]="emptyContent()"
    [nextIndicator]="nextIndicator()"
    [placeholder]="placeholder()"
    (valueChange)="valueChange.emit($event)"
  />`,
})
export class DnCascader extends DnCascaderBinding {
  protected styles = cascadeFieldPresentation;
}
