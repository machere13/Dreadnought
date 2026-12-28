import { DnIcon } from './Icon';
import { ElementRef, inject } from '@angular/core';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import {
  modalPresentation,
  buttonPresentation,
  drawerPresentation,
  floatingPanelPresentation,
  sliderPresentation,
  commandPalettePresentation,
} from '@dreadnought/ui';
const closeButton = [
  buttonPresentation.root,
  buttonPresentation.variants.ghosted,
  buttonPresentation.sizes.compact,
].join(' ');
const windowStyles = {
  ...modalPresentation,
  close: closeButton,
  modalClose: modalPresentation.close,
};
import { DnModalBinding, DnModalAdapter } from '@dreadnought/angular/unstyled';
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnModalAdapter, DnIcon],
  template: `<dn-modal-adapter
    [content]="content()"
    [footer]="footer()"
    [mountPolicy]="mountPolicy()"
    [classes]="styles"
    [open]="open()"
    [defaultOpen]="defaultOpen()"
    [closeLabel]="closeLabel()"
    [closeIcon]="closeIcon()"
    [closable]="closable()"
    [disabled]="disabled()"
    [closeOnBackdrop]="closeOnBackdrop()"
    [closeOnEscape]="closeOnEscape()"
    [title]="title()"
    [trigger]="trigger()"
    (openChange)="openChange.emit($event)"
    ><dn-icon dnModalClose name="close" /><ng-content
      ngProjectAs="[dnFooter]"
      select="[dnFooter]" /><ng-content
  /></dn-modal-adapter>`,
})
export class DnModal extends DnModalBinding {
  protected readonly styles = windowStyles;
}
import { DnDrawerBinding, DnDrawerAdapter } from '@dreadnought/angular/unstyled';
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-drawer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnDrawerAdapter],
  template: `<dn-drawer-adapter
    [content]="content()"
    [size]="size()"
    [placement]="placement()"
    [mountPolicy]="mountPolicy()"
    [classes]="styles"
    [open]="open()"
    [defaultOpen]="defaultOpen()"
    [closeLabel]="closeLabel()"
    [closeIcon]="closeIcon()"
    [closable]="closable()"
    [disabled]="disabled()"
    [closeOnBackdrop]="closeOnBackdrop()"
    [closeOnEscape]="closeOnEscape()"
    [title]="title()"
    [trigger]="trigger()"
    [side]="side()"
    (openChange)="openChange.emit($event)"
    ><ng-content
  /></dn-drawer-adapter>`,
})
export class DnDrawer extends DnDrawerBinding {
  protected readonly styles = { ...windowStyles, ...drawerPresentation };
}
import { DnCommandPaletteBinding, DnCommandPaletteAdapter } from '@dreadnought/angular/unstyled';
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-command-palette',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnCommandPaletteAdapter, DnIcon],
  template: `<dn-command-palette-adapter
    [className]="className()"
    [shortcut]="shortcut()"
    [classes]="styles"
    [open]="open()"
    [defaultOpen]="defaultOpen()"
    [closeLabel]="closeLabel()"
    [closeIcon]="closeIcon()"
    [closable]="closable()"
    [disabled]="disabled()"
    [closeOnBackdrop]="closeOnBackdrop()"
    [closeOnEscape]="closeOnEscape()"
    [title]="title()"
    [trigger]="trigger()"
    [items]="items()"
    [placeholder]="placeholder()"
    (openChange)="openChange.emit($event)"
    [query]="query()"
    [defaultQuery]="defaultQuery()"
    [loading]="loading()"
    [loadingContent]="loadingContent()"
    [emptyContent]="emptyContent()"
    [inputLabel]="inputLabel()"
    [resultsLabel]="resultsLabel()"
    [filter]="filter()"
    (queryChange)="queryChange.emit($event)"
    (commandSelected)="commandSelected.emit($event)"
    (selectItem)="selectItem.emit($event)"
    ><span dnPaletteClose [class]="styles.closeHint" aria-hidden="true"
      ><kbd>Esc</kbd><span><dn-icon name="close" /></span></span
  ></dn-command-palette-adapter>`,
})
export class DnCommandPalette extends DnCommandPaletteBinding {
  protected readonly styles = {
    root: modalPresentation.root + ' ' + commandPalettePresentation.root,
    closeHint: commandPalettePresentation.closeHint,
  };
}
import { DnFloatingPanelBinding, DnFloatingPanelAdapter } from '@dreadnought/angular/unstyled';
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-floating-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnFloatingPanelAdapter],
  template: `<dn-floating-panel-adapter
    [content]="content()"
    [footer]="footer()"
    [placement]="placement()"
    [rootStyle]="rootStyle()"
    [rootClassName]="rootClassName()"
    [classes]="styles"
    [open]="open()"
    [defaultOpen]="defaultOpen()"
    [closeLabel]="closeLabel()"
    [closeIcon]="closeIcon()"
    [closable]="closable()"
    [disabled]="disabled()"
    [title]="title()"
    [trigger]="trigger()"
    (openChange)="openChange.emit($event)"
    ><ng-content select="[dnFooter]" /><ng-content>{{
      content()
    }}</ng-content></dn-floating-panel-adapter
  >`,
})
export class DnFloatingPanel extends DnFloatingPanelBinding {
  protected readonly styles = {
    ...floatingPanelPresentation,
    close: closeButton + ' ' + floatingPanelPresentation.close,
  };
}
import { DnSliderBinding, DnSliderAdapter } from '@dreadnought/angular/unstyled';
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-slider',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnSliderAdapter],
  template: `<dn-slider-adapter
    [slotProps]="slotProps()"
    (valuesChange)="valuesChange.emit($event)"
    [defaultValue]="defaultValue()"
    [name]="name()"
    [form]="form()"
    [range]="range()"
    [values]="values()"
    [defaultValues]="defaultValues()"
    [marks]="marks()"
    [tooltip]="tooltip()"
    [renderThumb]="renderThumb()"
    [orientation]="orientation()"
    [classes]="styles"
    [label]="label()"
    [value]="value()"
    [min]="min()"
    [max]="max()"
    [step]="step()"
    [disabled]="disabled()"
    (valueChange)="valueChange.emit($event)"
  ></dn-slider-adapter>`,
})
export class DnSlider extends DnSliderBinding {
  private readonly controlHost = inject<ElementRef<HTMLElement>>(ElementRef);
  getControl(): HTMLDivElement | null {
    return (
      this.controlHost.nativeElement.querySelector?.<HTMLDivElement>('dn-slider-adapter > div') ??
      null
    );
  }
  protected readonly styles = { root: sliderPresentation.root };
}
