import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  TemplateRef,
  inject,
  Directive,
  ChangeDetectionStrategy,
  input,
  output,
  viewChild,
  ElementRef,
  afterRenderEffect,
  signal,
  computed,
  booleanAttribute,
} from '@angular/core';
import {
  bindPaletteShortcut,
  mountSlider,
  floatPanel,
  enterDialog,
  drawerSize,
  type PanelPlacement,
} from '@dreadnought/dom';
import {
  getCommandPaletteState,
  type CommandPaletteFilter,
  type CommandPaletteItem,
} from '@dreadnought/core';
type Classes = Readonly<Record<string, string>>;
@Directive()
abstract class WindowBinding {
  readonly trigger =
    input<TemplateRef<{ open: () => void; expanded: boolean; disabled: boolean }>>();
  protected readonly show = () => {
    if (!this.disabled() && !this.windowOpen()) this.request(true);
  };
  readonly title = input.required<string>();
  readonly open = input<boolean | undefined, unknown>(undefined, {
    transform: (v) => (v === undefined ? undefined : booleanAttribute(v)),
  });
  readonly defaultOpen = input(false, { transform: booleanAttribute });
  private internal = signal<boolean | undefined>(undefined);
  protected windowOpen = computed(
    () => !this.disabled() && (this.open() ?? this.internal() ?? this.defaultOpen()),
  );
  protected request(value: boolean) {
    if (this.open() === undefined) this.internal.set(value);
    this.openChange.emit(value);
  }
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly closable = input(true, { transform: booleanAttribute });
  readonly closeLabel = input('Закрыть');
  readonly closeIcon = input<string>();
  readonly openChange = output<boolean>();
  protected close() {
    this.request(false);
  }
}
@Directive()
abstract class DialogBinding extends WindowBinding {
  readonly closeOnEscape = input(true, { transform: booleanAttribute });
  readonly closeOnBackdrop = input(true, { transform: booleanAttribute });
  protected connect(node: HTMLDialogElement) {
    const binding = this;
    return enterDialog(node, () => binding.close(), {
      get closeOnEscape() {
        return binding.closeOnEscape();
      },
      get closeOnBackdrop() {
        return binding.closeOnBackdrop();
      },
    });
  }
}
@Directive()
export abstract class DnModalBinding extends DialogBinding {
  readonly content = input<string>();
  readonly footer = input<string>();
  readonly mountPolicy = input<'eager' | 'lazy' | 'unmount'>();
}
@Component({
  styles: [':host { display: contents; } footer:empty {display:none}'],
  selector: 'dn-modal-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  template: `@if (trigger(); as opener) {
      <ng-container
        [ngTemplateOutlet]="opener"
        [ngTemplateOutletContext]="{ open: show, expanded: windowOpen(), disabled: disabled() }"
      />
    }
    @if (
      !disabled() &&
      (windowOpen() || mountPolicy() === 'eager' || (mountPolicy() === 'lazy' && visited()))
    ) {
      <dialog #panel [attr.aria-label]="title()" [class]="classes()['root']">
        <header
          [class]="classes()['header']"
          data-slot="drawer-header"
          style="display:flex;justify-content:space-between;align-items:center"
        >
          <h2 [class]="classes()['title']" #handle>{{ title() }}</h2>
          @if (closable()) {
            <button
              type="button"
              [attr.aria-label]="closeLabel()"
              [class]="classes()['close'] + ' ' + (classes()['modalClose'] ?? '')"
              (click)="close()"
            >
              <span data-slot="icon">
                @if (closeIcon() !== undefined) {
                  {{ closeIcon() }}
                } @else {
                  <ng-content select="[dnModalClose]">×</ng-content>
                }
              </span>
            </button>
          }
        </header>
        <div [class]="classes()['body']" data-slot="drawer-body">
          <ng-content>{{ content() }}</ng-content>
        </div>
        <footer data-slot="footer" [class]="classes()['footer']">
          <ng-content select="[dnFooter]">{{ footer() }}</ng-content>
        </footer>
      </dialog>
    }`,
})
export class DnModalAdapter extends DnModalBinding {
  protected visited = signal(false);
  readonly classes = input<Classes>({});
  private panel = viewChild<ElementRef<HTMLDialogElement>>('panel');
  private handle = viewChild<ElementRef<HTMLElement>>('handle');
  constructor() {
    super();
    afterRenderEffect((clean) => {
      const node = this.panel()?.nativeElement;
      if (node && this.windowOpen()) {
        this.visited.set(true);
        clean(this.connect(node));
      }
    });
  }
}
@Directive()
export abstract class DnDrawerBinding extends DialogBinding {
  readonly content = input<string>();
  readonly size = input<string | number>();
  readonly placement = input<'left' | 'right' | 'top' | 'bottom'>();
  readonly mountPolicy = input<'eager' | 'lazy' | 'unmount'>();
  readonly side = input<'left' | 'right' | 'top' | 'bottom'>('right');
  protected dimensions = computed(() => drawerSize(this.placement() ?? this.side(), this.size()));
}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-drawer-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  template: `@if (trigger(); as opener) {
      <ng-container
        [ngTemplateOutlet]="opener"
        [ngTemplateOutletContext]="{ open: show, expanded: windowOpen(), disabled: disabled() }"
      />
    }
    @if (
      !disabled() &&
      (windowOpen() || mountPolicy() === 'eager' || (mountPolicy() === 'lazy' && visited()))
    ) {
      <dialog
        #panel
        [attr.aria-label]="title()"
        [class]="classes()['root'] + ' ' + classes()[placement() ?? side()]"
        [style]="dimensions()"
      >
        <header
          [class]="classes()['header']"
          data-slot="drawer-header"
          style="display:flex;justify-content:space-between;align-items:center"
        >
          <h2 [class]="classes()['title']" #handle>{{ title() }}</h2>
          @if (closable()) {
            <button
              type="button"
              [attr.aria-label]="closeLabel()"
              [class]="classes()['close']"
              (click)="close()"
            >
              {{ closeIcon() ?? '×' }}
            </button>
          }
        </header>
        <div [class]="classes()['body']" data-slot="drawer-body">
          <ng-content>{{ content() }}</ng-content>
        </div>
      </dialog>
    }`,
})
export class DnDrawerAdapter extends DnDrawerBinding {
  protected visited = signal(false);
  readonly classes = input<Classes>({});
  private panel = viewChild<ElementRef<HTMLDialogElement>>('panel');
  private handle = viewChild<ElementRef<HTMLElement>>('handle');
  constructor() {
    super();
    afterRenderEffect((clean) => {
      const node = this.panel()?.nativeElement;
      if (node && this.windowOpen()) {
        this.visited.set(true);
        clean(this.connect(node));
      }
    });
  }
}
let paletteSequence = 0;
@Directive()
export abstract class DnCommandPaletteBinding extends DialogBinding {
  protected readonly resultsId = 'dn-command-results-' + ++paletteSequence;
  protected groups = computed(() => [...this.state().groups]);
  private optionIds = computed(
    () =>
      new Map(this.state().items.map((item, index) => [item.value, this.resultsId + '-' + index])),
  );
  protected optionId(item: CommandPaletteItem) {
    return this.optionIds().get(item.value)!;
  }
  protected activeId = computed(() => {
    const item = this.state().activeItem;
    return item ? this.optionId(item) : null;
  });
  readonly className = input<string>();
  readonly shortcut = input(false, { transform: booleanAttribute });
  readonly items = input.required<readonly CommandPaletteItem[]>();
  readonly placeholder = input<string>('Поиск команд');
  readonly query = input<string>();
  readonly defaultQuery = input('');
  readonly loading = input(false, { transform: booleanAttribute });
  readonly loadingContent = input('Загрузка…');
  readonly emptyContent = input('Ничего не найдено');
  readonly inputLabel = input<string>();
  readonly resultsLabel = input('Результаты');
  readonly filter = input<CommandPaletteFilter>();
  readonly queryChange = output<string>();
  readonly commandSelected = output<CommandPaletteItem>();
  readonly selectItem = output<string>();
  private draft = signal<string | undefined>(undefined);
  protected text = computed(() => this.query() ?? this.draft() ?? this.defaultQuery());
  protected searchInput(field: HTMLInputElement) {
    const next = field.value;
    if (this.query() === undefined) this.draft.set(next);
    else field.value = this.text();
    this.active.set('');
    this.queryChange.emit(next);
  }
  protected active = signal('');
  protected state = computed(() =>
    getCommandPaletteState({
      items: this.loading() ? [] : this.items(),
      filter: this.filter(),
      query: this.text(),
      activeValue: this.active(),
    }),
  );
  protected choose(item: CommandPaletteItem) {
    if (item.disabled) return;
    this.close();
    this.selectItem.emit(item.value);
    this.commandSelected.emit(item);
  }
  protected override close() {
    this.active.set('');
    super.close();
  }
  protected key(e: KeyboardEvent) {
    if (
      e.defaultPrevented ||
      e.isComposing ||
      e.keyCode === 229 ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      e.shiftKey
    )
      return;
    const item = this.state().activeItem;
    if (e.key === 'Enter' && item) {
      e.preventDefault();
      if (!e.repeat) this.choose(item);
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      this.active.set(this.state().navigate(e.key === 'ArrowDown' ? 'next' : 'previous') ?? '');
      const id = this.activeId();
      if (id)
        (e.target as HTMLElement).ownerDocument
          .getElementById(id)
          ?.scrollIntoView?.({ block: 'nearest' });
    }
  }
}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-command-palette-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  template: `@if (trigger(); as opener) {
      <ng-container
        [ngTemplateOutlet]="opener"
        [ngTemplateOutletContext]="{ open: show, expanded: windowOpen(), disabled: disabled() }"
      />
    }
    @if (windowOpen()) {
      <dialog
        data-ui="modal"
        #panel
        [attr.aria-label]="title()"
        [class]="(classes()['root'] ?? '') + ' ' + (className() ?? '')"
      >
        <div data-slot="palette">
          <h2 data-slot="title">{{ title() }}</h2>
          <div data-slot="controls">
            <input
              autofocus
              #search
              type="text"
              role="combobox"
              data-slot="query"
              aria-autocomplete="list"
              autocomplete="off"
              [attr.aria-controls]="resultsId"
              [attr.aria-expanded]="state().items.length > 0"
              [attr.aria-activedescendant]="activeId()"
              [placeholder]="placeholder()"
              [attr.aria-label]="inputLabel() ?? title()"
              [value]="text()"
              (input)="searchInput(search)"
              (keydown)="key($event)"
            />
            @if (closable()) {
              <button
                type="button"
                data-slot="close"
                [attr.aria-label]="closeLabel()"
                (click)="close()"
              >
                @if (closeIcon() !== undefined) {
                  {{ closeIcon() }}
                } @else {
                  <ng-content select="[dnPaletteClose]">{{ closeLabel() }}</ng-content>
                }
              </button>
            }
          </div>
          <div data-slot="results">
            @if (!state().items.length) {
              <div data-slot="status" role="status">
                {{ loading() ? loadingContent() : emptyContent() }}
              </div>
            }
            <div
              role="listbox"
              [id]="resultsId"
              [attr.aria-label]="resultsLabel()"
              [attr.aria-busy]="loading()"
              [hidden]="!state().items.length"
            >
              @for (group of groups(); track group[0]) {
                <div
                  [attr.role]="group[0] ? 'group' : 'presentation'"
                  [attr.aria-labelledby]="group[0] ? resultsId + '-group-' + $index : null"
                >
                  @if (group[0]) {
                    <div data-slot="group-label" [id]="resultsId + '-group-' + $index">
                      {{ group[0] }}
                    </div>
                  }
                  @for (item of group[1]; track item.value) {
                    <div
                      role="option"
                      data-slot="option"
                      [id]="optionId(item)"
                      [attr.aria-selected]="state().activeItem?.value === item.value"
                      [attr.aria-disabled]="item.disabled || null"
                      (mousedown)="$event.preventDefault()"
                      (mousemove)="!item.disabled && active.set(item.value)"
                      (click)="!$event.defaultPrevented && choose(item)"
                    >
                      <span data-slot="label">{{ item.label }}</span>
                      @if (item.description) {
                        <span data-slot="description">{{ item.description }}</span>
                      }
                    </div>
                  }
                </div>
              }
            </div>
          </div>
        </div>
      </dialog>
    }`,
})
export class DnCommandPaletteAdapter extends DnCommandPaletteBinding {
  private host = inject(ElementRef<HTMLElement>);
  readonly classes = input<Classes>({});
  private panel = viewChild<ElementRef<HTMLDialogElement>>('panel');

  constructor() {
    super();
    afterRenderEffect((clean) => {
      if (this.shortcut() && !this.disabled() && !this.windowOpen())
        clean(bindPaletteShortcut(this.host.nativeElement.ownerDocument, () => this.request(true)));
    });
    afterRenderEffect((clean) => {
      const node = this.panel()?.nativeElement;
      if (node) clean(this.connect(node));
    });
  }
}
@Directive()
export abstract class DnFloatingPanelBinding extends WindowBinding {
  readonly content = input<string>();
  readonly footer = input<string>();
  readonly placement = input<PanelPlacement>();
  readonly rootStyle = input<Record<string, string | number>>();
  readonly rootClassName = input<string>();
}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-floating-panel-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  template: `<div
    [attr.data-ui]="classes().panel ? 'floating-panel-root' : null"
    [style.display]="classes().panel ? null : 'contents'"
    [class]="
      (classes().root || '') +
      ' ' +
      (classes()[placement() ?? 'bottom-right'] || '') +
      ' ' +
      (rootClassName() ?? '')
    "
    [style]="rootStyle()"
  >
    @if (windowOpen()) {
      <section
        #panel
        [attr.aria-label]="title()"
        data-ui="floating-panel"
        role="region"
        [class]="classes().panel"
        [style]="
          classes().panel
            ? null
            : 'position:fixed;top:20vh;left:10vw;width:min(360px,100vw);max-width:100vw;max-height:100dvh;overflow:auto;resize:both;z-index:999'
        "
      >
        <header
          [class]="classes()['header']"
          data-slot="drawer-header"
          style="display:flex;justify-content:space-between;align-items:center"
        >
          <h2
            [class]="classes()['title']"
            #handle
            tabindex="0"
            style="touch-action:none;cursor:move;flex:1"
          >
            {{ title() }}
          </h2>
          @if (closable()) {
            <button
              type="button"
              [attr.aria-label]="closeLabel()"
              [class]="classes()['close']"
              (click)="close()"
            >
              <span data-slot="icon">
                @if (classes().icon && closeIcon() === undefined) {
                  <span data-ui="icon" aria-hidden="true" [class]="classes().icon"
                    ><svg [attr.viewBox]="classes().closeBox" fill="currentColor">
                      <path [attr.d]="classes().closePath" /></svg
                  ></span>
                } @else {
                  {{ closeIcon() ?? '×' }}
                }
              </span>
            </button>
          }
        </header>
        <div [class]="classes()['body']" data-slot="drawer-body">
          <ng-content>{{ content() }}</ng-content>
        </div>
        <footer data-slot="footer" [class]="classes()['footer']">
          <ng-content select="[dnFooter]">{{ footer() }}</ng-content>
        </footer>
      </section>
    }
    @if (trigger(); as opener) {
      <ng-container
        [ngTemplateOutlet]="opener"
        [ngTemplateOutletContext]="{ open: toggle, expanded: windowOpen(), disabled: disabled() }"
      />
    } @else {
      <span hidden></span>
    }
  </div>`,
})
export class DnFloatingPanelAdapter extends DnFloatingPanelBinding {
  protected readonly toggle = () => {
    if (!this.disabled()) this.request(!this.windowOpen());
  };
  readonly classes = input<Classes>({});
  private panel = viewChild<ElementRef<HTMLDialogElement>>('panel');
  private handle = viewChild<ElementRef<HTMLElement>>('handle');
  constructor() {
    super();
    afterRenderEffect((clean) => {
      const node = this.panel()?.nativeElement;
      if (node)
        clean(floatPanel(node, this.handle()!.nativeElement, () => this.close(), this.placement()));
    });
  }
}
import { bindField } from './fieldHost';
@Directive()
export abstract class DnSliderBinding {
  readonly slotProps =
    input<
      Partial<
        Record<
          'root' | 'rail' | 'track' | 'thumb' | 'mark' | 'field',
          { className?: string; title?: string }
        >
      >
    >();
  readonly tooltip = input<false | { formatter?: (value: number) => string }>();
  readonly renderThumb = input<(value: number, index: 0 | 1) => string>();
  readonly label = input.required<string>();
  readonly value = input<number>();
  readonly defaultValue = input<number>();
  readonly values = input<readonly [number, number]>();
  readonly defaultValues = input<readonly [number, number]>();
  readonly name = input<string>();
  readonly form = input<string>();
  readonly range = input(false, { transform: booleanAttribute });
  readonly marks = input<Readonly<Record<number, string>>>();
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly min = input(0);
  readonly max = input(100);
  readonly step = input<number | null>(1);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly valueChange = output<number>();
  readonly valuesChange = output<[number, number]>();
}
@Component({
  styles: [':host{display:contents}'],
  selector: 'dn-slider-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div #host></div>',
})
export class DnSliderAdapter extends DnSliderBinding {
  readonly classes = input<Classes>({});
  private host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) =>
        mountSlider(root, (v) =>
          Array.isArray(v) ? this.valuesChange.emit(v) : this.valueChange.emit(v),
        ),
      () => ({
        classes: this.classes(),
        label: this.label(),
        value: this.value(),
        defaultValue: this.defaultValue(),
        name: this.name(),
        form: this.form(),
        range: this.range(),
        values: this.values(),
        defaultValues: this.defaultValues(),
        marks: this.marks(),
        tooltip: this.tooltip(),
        renderThumb: this.renderThumb(),
        slotProps: this.slotProps(),
        orientation: this.orientation(),
        min: this.min(),
        max: this.max(),
        step: this.step(),
        disabled: this.disabled(),
      }),
    );
  }
}
