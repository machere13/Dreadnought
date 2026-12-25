import {
  Component,
  Directive,
  ChangeDetectionStrategy,
  booleanAttribute,
  input,
  signal,
  effect,
  computed,
  TemplateRef,
} from '@angular/core';
import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { getLoaderState } from '@dreadnought/core';

@Component({
  selector: 'dn-icon-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [':host{display:contents}'],
  template: `<span
    data-ui="icon"
    [class]="rootClass()"
    [attr.role]="label() ? 'img' : null"
    [attr.aria-label]="label()"
    [attr.aria-hidden]="label() ? null : true"
    ><ng-content
  /></span>`,
})
export class DnIconAdapter {
  readonly label = input<string>();
  readonly rootClass = input('');
}

@Directive()
export abstract class DnLoaderBinding {
  readonly loading = input(true, { transform: booleanAttribute });
  readonly showLabel = input(false, { transform: booleanAttribute });
  readonly delay = input(0);
  readonly label = input('Loading');
  readonly overlay = input(false, { transform: booleanAttribute });
  readonly indicator = input<TemplateRef<unknown>>();
  readonly slotClassNames =
    input<Partial<Record<'content' | 'indicator' | 'graphic' | 'label', string>>>();
  readonly state = computed(() => getLoaderState({ loading: this.loading() }));
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly elapsed = signal(false);
  private readonly wait = computed(() =>
    Number.isFinite(this.delay()) ? Math.min(Math.max(0, this.delay()), 2147483647) : 0,
  );
  readonly visible = computed(() => this.loading() && (!this.wait() || this.elapsed()));
  constructor() {
    effect((cleanup) => {
      this.elapsed.set(false);
      if (!this.browser || !this.loading() || !this.wait()) return;
      const timer = setTimeout(() => this.elapsed.set(true), this.wait());
      cleanup(() => clearTimeout(timer));
    });
  }
}

@Component({
  selector: 'dn-loader-view',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [':host{display:contents}'],
  template: ` @let field = model();
    @let state = field.state();
    <div
      data-ui="loader"
      [class]="classes()?.root"
      [attr.aria-busy]="state.rootProps['aria-busy']"
      [attr.data-size]="size()"
      [attr.data-loading]="field.loading() || null"
      [attr.data-overlay]="field.overlay() || null"
      [attr.data-custom-indicator]="field.indicator() ? true : null"
    >
      <div
        data-slot="content"
        [hidden]="!field.overlay()"
        [class]="slot('content')"
        [attr.inert]="field.loading() ? '' : null"
      >
        <ng-content />
      </div>
      @if (field.visible()) {
        <div
          data-slot="indicator"
          [class]="slot('indicator')"
          [attr.role]="state.indicatorProps.role"
          [attr.aria-live]="state.indicatorProps['aria-live']"
          [attr.aria-label]="field.label()"
        >
          <span data-slot="graphic" aria-hidden="true" [class]="slot('graphic')"
            ><ng-container [ngTemplateOutlet]="field.indicator() ?? null"
          /></span>
          @if (field.showLabel()) {
            <span data-slot="label" [class]="slot('label')">{{ field.label() }}</span>
          }
        </div>
      }
    </div>`,
})
export class DnLoaderView {
  readonly model = input.required<DnLoaderBinding>();
  readonly size = input<string>();
  readonly classes =
    input<Record<'root' | 'content' | 'label' | 'graphic' | 'indicator', string>>();
  protected slot(name: 'content' | 'indicator' | 'graphic' | 'label') {
    return [this.classes()?.[name], this.model().slotClassNames()?.[name]]
      .filter(Boolean)
      .join(' ');
  }
}

@Component({
  selector: 'dn-loader-adapter',
  imports: [DnLoaderView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-loader-view [model]="this"><ng-content /></dn-loader-view>',
})
export class DnLoaderAdapter extends DnLoaderBinding {}
