import { DnIcon } from './Icon';
import { mergeSlotClasses } from '@dreadnought/ui';
import { computed, input, Component, ChangeDetectionStrategy } from '@angular/core';
import {
  layoutPresentation,
  splitterPresentation,
  cardPresentation,
  toolbarPresentation,
  breadcrumbPresentation,
  buttonPresentation,
} from '@dreadnought/ui';
import { DnLayoutBinding, DnLayoutAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-layout',
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnLayoutAdapter, DnIcon],
  template: `<ng-template #glyph><dn-icon name="menu" /></ng-template
    ><dn-layout-adapter
      [indicatorTemplate]="glyph"
      [direction]="direction()"
      [classes]="styles"
      [sidebar]="sidebar()"
      [defaultCollapsed]="defaultCollapsed()"
      [breakpoint]="breakpoint()"
      (collapsedChange)="collapsedChange.emit($event)"
      ><ng-container ngProjectAs="[dnHeader]"><ng-content select="[dnHeader]" /></ng-container
      ><ng-container ngProjectAs="[dnSidebar]"><ng-content select="[dnSidebar]" /></ng-container
      ><ng-content /><ng-container ngProjectAs="[dnFooter]"
        ><ng-content select="[dnFooter]" /></ng-container
    ></dn-layout-adapter>`,
})
export class DnLayout extends DnLayoutBinding {
  protected readonly styles = layoutPresentation;
}
import { DnSplitterBinding, DnSplitterAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-splitter',
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnSplitterAdapter],
  template: `<dn-splitter-adapter
    [slotProps]="slotProps()"
    [classes]="styles"
    [label]="label()"
    [defaultSize]="defaultSize()"
    [size]="size()"
    [minSize]="minSize()"
    [maxSize]="maxSize()"
    [minSecondarySize]="minSecondarySize()"
    [orientation]="orientation()"
    [dir]="dir()"
    [disabled]="disabled()"
    [step]="step()"
    (resizeEnd)="resizeEnd.emit($event)"
    [minFirst]="minFirst()"
    [minSecond]="minSecond()"
    (sizeChange)="sizeChange.emit($event)"
    ><ng-container ngProjectAs="[dnFirst]"><ng-content select="[dnFirst]" /></ng-container
    ><ng-content
  /></dn-splitter-adapter>`,
})
export class DnSplitter extends DnSplitterBinding {
  protected readonly styles = splitterPresentation;
}
import { DnCardBinding, DnCardAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-card',
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnCardAdapter],
  template: `<dn-card-adapter
    [size]="size()"
    [variant]="variant()"
    [classes]="styles()"
    [title]="title()"
    [compact]="compact()"
    ><ng-container ngProjectAs="[dnCover]"><ng-content select="[dnCover]" /></ng-container
    ><ng-container ngProjectAs="[dnExtra]"><ng-content select="[dnExtra]" /></ng-container
    ><ng-content /><ng-container ngProjectAs="[dnFooter]"
      ><ng-content select="[dnFooter]" /></ng-container
    ><ng-container ngProjectAs="[dnActions]"><ng-content select="[dnActions]" /></ng-container
  ></dn-card-adapter>`,
})
export class DnCard extends DnCardBinding {
  readonly slotClassNames = input<Partial<Record<keyof typeof cardPresentation, string>>>();
  protected readonly styles = computed(() =>
    mergeSlotClasses(cardPresentation, this.slotClassNames()),
  );
}
import { DnToolbarBinding, DnToolbarAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-toolbar',
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnToolbarAdapter],
  template: `<dn-toolbar-adapter
    [orientation]="orientation()"
    [navigation]="navigation()"
    [loop]="loop()"
    [classes]="styles"
    [label]="label()"
    [items]="items()"
    [vertical]="vertical()"
    (activate)="activate.emit($event)"
  ></dn-toolbar-adapter>`,
})
export class DnToolbar extends DnToolbarBinding {
  protected readonly styles = {
    root: toolbarPresentation.root,
    ...toolbarPresentation.orientations,
    action: [
      buttonPresentation.root,
      buttonPresentation.variants.ghosted,
      buttonPresentation.sizes.compact,
    ].join(' '),
  };
}
import { DnBreadcrumbBinding, DnBreadcrumbAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-breadcrumb',
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnBreadcrumbAdapter],
  template: `<dn-breadcrumb-adapter
    [itemTemplate]="itemTemplate()"
    [classes]="styles()"
    [label]="label()"
    [items]="items()"
  ></dn-breadcrumb-adapter>`,
})
export class DnBreadcrumb extends DnBreadcrumbBinding {
  readonly slotClassNames = input<Partial<Record<keyof typeof breadcrumbPresentation, string>>>();
  protected readonly styles = computed(() =>
    mergeSlotClasses(breadcrumbPresentation, this.slotClassNames()),
  );
}
