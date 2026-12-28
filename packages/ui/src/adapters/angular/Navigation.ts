import { DnCheckbox } from './Checkbox';
import { DnIcon } from './Icon';
import { mergeSlotClasses } from '@dreadnought/ui';
import { computed, input, Component, ChangeDetectionStrategy } from '@angular/core';
import {
  accordionPresentation,
  tabsPresentation,
  stepsPresentation,
  treePresentation,
} from '@dreadnought/ui';
import { DnAccordionBinding, DnAccordionAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-accordion',
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnAccordionAdapter, DnIcon],
  template: `<ng-template #glyph><dn-icon name="down" /></ng-template
    ><dn-accordion-adapter
      [indicatorTemplate]="glyph"
      [panel]="panel()"
      [defaultExpanded]="defaultExpanded()"
      [classes]="styles"
      [items]="items()"
      [multiple]="multiple()"
      [expanded]="expanded()"
      (expandedChange)="expandedChange.emit($event)"
    ></dn-accordion-adapter>`,
})
export class DnAccordion extends DnAccordionBinding {
  protected readonly styles = accordionPresentation;
}
import { DnTabsBinding, DnTabsAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-tabs',
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnTabsAdapter],
  template: `<dn-tabs-adapter
    [panel]="panel()"
    [orientation]="orientation()"
    [defaultValue]="defaultValue()"
    [classes]="styles"
    [label]="label()"
    [items]="items()"
    [value]="value()"
    (valueChange)="valueChange.emit($event)"
    ><ng-content
  /></dn-tabs-adapter>`,
})
export class DnTabs extends DnTabsBinding {
  protected readonly styles = tabsPresentation;
}
import { DnStepsBinding, DnStepsAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-steps',
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnStepsAdapter, DnIcon],
  template: `<ng-template #glyph
      ><span data-slot="complete-indicator" aria-hidden="true"
        ><dn-icon name="check" /></span></ng-template
    ><dn-steps-adapter
      [indicatorTemplate]="glyph"
      [orientation]="orientation()"
      [completeIndicator]="completeIndicator()"
      [classes]="styles"
      [label]="label()"
      [items]="items()"
      [current]="current()"
      [vertical]="vertical()"
      (currentChange)="currentChange.emit($event)"
    ></dn-steps-adapter>`,
})
export class DnSteps extends DnStepsBinding {
  protected readonly styles = stepsPresentation;
}
import { DnTreeBinding, DnTreeAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-tree',
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnTreeAdapter, DnIcon, DnCheckbox],
  template: `<ng-template #check let-state let-blocked="blocked"
      ><dn-checkbox
        [disabled]="blocked"
        [checked]="state === 'true'"
        [indeterminate]="state === 'mixed'" /></ng-template
    ><ng-template #glyph
      ><span style="display:inline-flex"><dn-icon name="down" /></span></ng-template
    ><dn-tree-adapter
      [checkboxTemplate]="check"
      [indicatorTemplate]="glyph"
      (selectedKeysChange)="selectedKeysChange.emit($event)"
      [disabled]="disabled()"
      [selectable]="selectable()"
      [multiple]="multiple()"
      [checkStrictly]="checkStrictly()"
      [defaultExpandedKeys]="defaultExpandedKeys()"
      [defaultCheckedKeys]="defaultCheckedKeys()"
      [defaultSelectedKeys]="defaultSelectedKeys()"
      [selectedKeys]="selectedKeys()"
      [classes]="styles()"
      [label]="label()"
      [items]="items()"
      [records]="records()"
      [getKey]="getKey()"
      [getLabel]="getLabel()"
      [renderSelectionMark]="renderSelectionMark()"
      [renderIndicator]="renderIndicator()"
      [renderCheckbox]="renderCheckbox()"
      [renderLabel]="renderLabel()"
      [getChildren]="getChildren()"
      [getDisabled]="getDisabled()"
      [getSelectable]="getSelectable()"
      [getCheckDisabled]="getCheckDisabled()"
      [value]="value()"
      [checkable]="checkable()"
      [expanded]="expanded()"
      [checked]="checked()"
      (valueChange)="valueChange.emit($event)"
      (expandedChange)="expandedChange.emit($event)"
      (checkedChange)="checkedChange.emit($event)"
    ></dn-tree-adapter>`,
})
export class DnTree extends DnTreeBinding {
  readonly slotClassNames = input<Partial<Record<keyof typeof treePresentation, string>>>();
  protected readonly styles = computed(() =>
    mergeSlotClasses(treePresentation, this.slotClassNames()),
  );
}
