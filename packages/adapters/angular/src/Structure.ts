import { NgTemplateOutlet } from '@angular/common';
import {
  TemplateRef,
  Component,
  Directive,
  ChangeDetectionStrategy,
  input,
  output,
  afterNextRender,
  ElementRef,
  viewChild,
  computed,
  effect,
  untracked,
  inject,
  DestroyRef,
  signal,
  booleanAttribute,
} from '@angular/core';
import { getToolbarState } from '@dreadnought/core';
import {
  watchWidth,
  splitState,
  bindSplitter,
  navigateItems,
  type NavigationItem as Entry,
} from '@dreadnought/dom';
export interface NavigationItem extends Entry {}
type Classes = Readonly<Record<string, string>>;
let sidebarSequence = 0;
@Directive()
export abstract class DnLayoutBinding {
  readonly direction = input<'vertical' | 'horizontal'>();
  readonly sidebar = input(false, { transform: booleanAttribute });
  readonly defaultCollapsed = input(false, { transform: booleanAttribute });
  readonly breakpoint = input<number>(640);
  readonly collapsedChange = output<boolean>();
}
@Component({
  selector: 'dn-layout-adapter',
  imports: [NgTemplateOutlet],
  styles: [':host {display:contents} [data-optional]:empty{display:none}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div
    #root
    [class]="c.root"
    data-ui="layout"
    [attr.data-direction]="direction() ?? 'vertical'"
  >
    <header [class]="c.header" data-optional><ng-content select="[dnHeader]" /></header>
    <div [class]="c.root" data-direction="horizontal">
      @if (sidebar()) {
        <aside
          [class]="c.sidebar"
          [attr.data-mobile]="mobile()"
          [attr.data-collapsed]="collapsed()"
        >
          <button
            type="button"
            [class]="c.trigger"
            [attr.aria-controls]="bodyId"
            [attr.aria-expanded]="!collapsed()"
            [attr.aria-label]="collapsed() ? 'Развернуть меню' : 'Свернуть меню'"
            (click)="toggle()"
          >
            @if (indicatorTemplate(); as icon) {
              <span aria-hidden="true"><ng-container [ngTemplateOutlet]="icon" /></span>
            } @else {
              {{ collapsed() ? '›' : '‹' }}
            }
          </button>
          <div [id]="bodyId" [class]="c.body" [hidden]="collapsed()">
            <ng-content select="[dnSidebar]" />
          </div>
        </aside>
      }
      <div [class]="c.content"><ng-content /></div>
    </div>
    <footer [class]="c.footer" data-optional><ng-content select="[dnFooter]" /></footer>
  </div>`,
})
export class DnLayoutAdapter extends DnLayoutBinding {
  readonly indicatorTemplate = input<TemplateRef<unknown>>();
  protected readonly bodyId = 'dn-sidebar-' + ++sidebarSequence;
  readonly classes = input<Classes>({});
  protected get c() {
    return this.classes();
  }
  protected root = viewChild.required<ElementRef<HTMLElement>>('root');
  protected mobile = signal(false);
  protected collapsed = signal(false);
  ngOnInit() {
    this.collapsed.set(this.defaultCollapsed());
  }
  constructor() {
    super();
    afterNextRender(() => {
      const stop = watchWidth(this.root().nativeElement, (w) => {
        const next = w < this.breakpoint();
        if (this.mobile() !== next) {
          this.mobile.set(next);
          this.collapsed.set(next || this.defaultCollapsed());
          this.collapsedChange.emit(this.collapsed());
        }
      });
      this.destroy.onDestroy(stop);
    });
  }
  private destroy = inject(DestroyRef);
  protected toggle() {
    this.collapsed.update((v) => !v);
    this.collapsedChange.emit(this.collapsed());
  }
}
@Directive()
export abstract class DnSplitterBinding {
  readonly slotProps =
    input<
      Partial<
        Record<'root' | 'first' | 'second' | 'separator', { className?: string; title?: string }>
      >
    >();
  readonly size = input<number>();
  readonly minSize = input<number>();
  readonly maxSize = input<number>();
  readonly minSecondarySize = input<number>();
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly dir = input<'ltr' | 'rtl'>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly step = input<number>(10);
  readonly resizeEnd = output<{ size: number; reason: 'commit' | 'cancel' }>();
  readonly label = input.required<string>();
  readonly defaultSize = input<number>(240);
  readonly minFirst = input<number>(80);
  readonly minSecond = input<number>(80);
  readonly sizeChange = output<number>();
}
@Component({
  selector: 'dn-splitter-adapter',
  styles: [':host {display:contents} [data-optional]:empty{display:none}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div
    #root
    [class]="[c.root, slotProps()?.root?.className].join(' ')"
    [attr.title]="slotProps()?.root?.title"
    style="display:grid"
    data-ui="splitter"
    [attr.data-orientation]="orientation()"
    [attr.dir]="dir()"
    [style.grid-template-columns]="bounds().columns"
    [style.grid-template-rows]="bounds().rows"
  >
    <div
      [class]="[c.panel, slotProps()?.first?.className].join(' ')"
      [attr.title]="slotProps()?.first?.title"
      style="overflow:auto"
    >
      <ng-content select="[dnFirst]" />
    </div>
    <div
      role="separator"
      [hidden]="bounds().stacked"
      [attr.aria-orientation]="bounds().vertical ? 'horizontal' : 'vertical'"
      [style.display]="bounds().stacked ? 'none' : null"
      [class]="[c.separator, slotProps()?.separator?.className].join(' ')"
      [attr.title]="slotProps()?.separator?.title"
      [attr.aria-label]="label()"
      [attr.aria-valuenow]="bounds().size"
      [attr.aria-valuemin]="bounds().min"
      [attr.aria-valuemax]="bounds().max"
      [attr.aria-disabled]="bounds().locked"
      [tabIndex]="bounds().locked ? -1 : 0"
      [style.cursor]="bounds().cursor"
      style="touch-action:none"
    ></div>
    <div
      [class]="[c.panel, slotProps()?.second?.className].join(' ')"
      [attr.title]="slotProps()?.second?.title"
      style="overflow:auto"
    >
      <ng-content />
    </div>
  </div>`,
})
export class DnSplitterAdapter extends DnSplitterBinding {
  readonly classes = input<Classes>({});
  protected get c() {
    return this.classes();
  }
  private root = viewChild.required<ElementRef<HTMLElement>>('root');
  private dimensions = signal({ width: 0, height: 0 });
  private local = signal<number | undefined>(undefined);
  private requested = computed(() => this.size() ?? this.local() ?? this.defaultSize());
  protected bounds = computed(() =>
    splitState(this.requested(), this.dimensions(), {
      minSize: this.minSize() ?? this.minFirst(),
      minSecondarySize: this.minSecondarySize() ?? this.minSecond(),
      maxSize: this.maxSize(),
      orientation: this.orientation(),
      dir: this.dir(),
      disabled: this.disabled(),
      step: this.step(),
    }),
  );
  private update = (value: number) => {
    if (this.size() === undefined) this.local.set(value);
    this.sizeChange.emit(value);
  };
  constructor() {
    super();
    const destroy = inject(DestroyRef);
    let host: ReturnType<typeof bindSplitter> | undefined;
    effect(() => {
      const b = this.bounds();
      untracked(() => {
        host?.check();
        if (!b.stacked && this.requested() !== b.size) this.update(b.size);
      });
    });
    afterNextRender(() => {
      host = bindSplitter(
        this.root().nativeElement,
        (v) => this.dimensions.set(v),
        this.bounds,
        this.update,
        (event) => this.resizeEnd.emit(event),
      );
      destroy.onDestroy(host.destroy);
    });
  }
}
@Directive()
export abstract class DnCardBinding {
  readonly size = input<'default' | 'compact'>();
  readonly variant = input<'outlined' | 'borderless'>();
  readonly title = input<string>();
  readonly compact = input(false, { transform: booleanAttribute });
}
@Component({
  selector: 'dn-card-adapter',
  styles: [
    ':host {display:contents} [data-optional]:empty,header:has(> [data-optional]:only-child:empty){display:none} header:has(> [data-optional]:only-child:empty) + [data-slot=body]{padding-block-start:var(--dreadnought-card-padding)}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<article
    [class]="c.root"
    data-ui="card"
    [attr.data-variant]="variant() ?? 'outlined'"
    [attr.data-size]="size() ?? (compact() ? 'compact' : 'default')"
    data-has-sections="true"
  >
    <div data-optional data-slot="cover" [class]="c.cover"><ng-content select="[dnCover]" /></div>
    <header [class]="c.header" data-optional>
      @if (title()) {
        <div [class]="c.title">{{ title() }}</div>
      }
      <div [class]="c.extra" data-optional><ng-content select="[dnExtra]" /></div>
    </header>
    <div [class]="c.body" data-slot="body"><ng-content /></div>
    <footer [class]="c.footer" data-optional><ng-content select="[dnFooter]" /></footer>
    <div [class]="c.actions" data-optional><ng-content select="[dnActions]" /></div>
  </article>`,
})
export class DnCardAdapter extends DnCardBinding {
  readonly classes = input<Classes>({});
  protected get c() {
    return this.classes();
  }
}
@Directive()
export abstract class DnToolbarBinding {
  readonly orientation = input<'horizontal' | 'vertical'>();
  readonly loop = input(true, { transform: booleanAttribute });
  readonly navigation = input<'native' | 'roving'>('roving');
  readonly label = input.required<string>();
  readonly items = input.required<readonly NavigationItem[]>();
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly activate = output<string>();
}
@Component({
  selector: 'dn-toolbar-adapter',
  styles: [':host {display:contents} [data-optional]:empty{display:none}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div
    [attr.role]="state().role"
    data-navigation
    [class]="[c.root, c[axis()]]"
    [attr.aria-label]="label()"
    [attr.aria-orientation]="state().ariaOrientation"
  >
    @for (i of items(); track i.value) {
      <button
        type="button"
        [class]="c.action"
        [disabled]="!!i.disabled"
        [attr.data-nav-item]="i.value"
        [tabIndex]="navigation() === 'native' ? 0 : state().tabStopValue === i.value ? 0 : -1"
        (focus)="active.set(i.value)"
        (click)="activate.emit(i.value)"
        (keydown)="
          navigation() === 'roving' &&
            navigate($event, items(), i.value, axis() === 'vertical', loop())
        "
      >
        {{ i.label }}
      </button>
    }
  </div>`,
})
export class DnToolbarAdapter extends DnToolbarBinding {
  readonly classes = input<Classes>({});
  protected get c() {
    return this.classes();
  }
  protected active = signal<string | undefined>(undefined);
  protected navigate = navigateItems;
  protected axis = computed(
    () => this.orientation() ?? (this.vertical() ? ('vertical' as const) : ('horizontal' as const)),
  );
  protected state = computed(() =>
    getToolbarState({
      items: this.items(),
      orientation: this.axis(),
      navigation: this.navigation(),
      activeValue: this.active(),
    }),
  );
}
@Directive()
export abstract class DnBreadcrumbBinding {
  readonly label = input.required<string>();
  readonly items = input.required<readonly NavigationItem[]>();
  readonly itemTemplate =
    input<TemplateRef<{ $implicit: NavigationItem; index: number; current: boolean }>>();
}
@Component({
  selector: 'dn-breadcrumb-adapter',
  styles: [':host{display:contents}'],
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@if (items().length) {
    <nav data-ui="breadcrumb" [class]="c.root" [attr.aria-label]="label()">
      <ol [class]="c.list">
        @for (i of items(); track i.value) {
          <li [class]="c.item">
            <ng-template #caption>
              @if (itemTemplate(); as tpl) {
                <ng-container
                  [ngTemplateOutlet]="tpl"
                  [ngTemplateOutletContext]="{ $implicit: i, index: $index, current: $last }"
                />
              } @else {
                {{ i.label }}
              }
            </ng-template>
            @if (i.href != null && !i.disabled) {
              <a
                [class]="$last ? (c.link || '') + ' ' + (c.current || '') : c.link"
                [attr.aria-current]="$last ? 'page' : null"
                [href]="i.href"
                ><ng-container [ngTemplateOutlet]="caption"
              /></a>
            } @else {
              <span [class]="$last ? c.current : ''" [attr.aria-current]="$last ? 'page' : null"
                ><ng-container [ngTemplateOutlet]="caption"
              /></span>
            }
          </li>
        }
      </ol>
    </nav>
  }`,
})
export class DnBreadcrumbAdapter extends DnBreadcrumbBinding {
  readonly classes = input<Classes>({});
  protected get c() {
    return this.classes();
  }
}
