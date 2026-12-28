import { DnIcon } from './Icon';
import { ElementRef, inject } from '@angular/core';
import { mergeSlotClasses } from '@dreadnought/ui';
import { computed, input, Component, ChangeDetectionStrategy } from '@angular/core';
import { treeFieldPresentation } from '@dreadnought/ui';
import { DnTreeSelectAdapter, DnTreeSelectBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-tree-select',
  styles: [':host{display:contents}'],
  imports: [DnTreeSelectAdapter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<dn-tree-select-adapter
    [classes]="styles()"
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
    [tagRender]="tagRender()"
    [renderLabel]="renderLabel()"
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
  private readonly controlHost = inject<ElementRef<HTMLElement>>(ElementRef);
  getControl(): HTMLButtonElement | null {
    return (
      this.controlHost.nativeElement.querySelector?.<HTMLButtonElement>(
        'button[data-slot="trigger"]',
      ) ?? null
    );
  }
  readonly slotClassNames = input<Partial<Record<keyof typeof treeFieldPresentation, string>>>();
  protected readonly styles = computed(() =>
    mergeSlotClasses(treeFieldPresentation, this.slotClassNames()),
  );
}
import { cascadeFieldPresentation } from '@dreadnought/ui';
import { DnCascaderAdapter, DnCascaderBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-cascader',
  styles: [':host{display:contents}'],
  imports: [DnCascaderAdapter, DnIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-template #next><dn-icon name="right" /></ng-template
    ><ng-template #check><dn-icon name="check" /></ng-template
    ><dn-cascader-adapter
      [nextGlyph]="next"
      [checkGlyph]="check"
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
      [renderSelectionMark]="renderSelectionMark()"
      [optionRender]="optionRender()"
      [displayRender]="displayRender()"
      [labelledBy]="labelledBy()"
      [indicator]="indicator()"
      [placeholder]="placeholder()"
      (valueChange)="valueChange.emit($event)"
      ><dn-icon dnIndicator name="down" /><dn-icon dnClear name="close"
    /></dn-cascader-adapter>`,
})
export class DnCascader extends DnCascaderBinding {
  protected styles = cascadeFieldPresentation;
}
