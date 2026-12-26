import {
  Component,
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
import { rangeFill, floatPanel, enterDialog, type MenuEntry } from '@dreadnought/dom';
import { getCommandPaletteState } from '@dreadnought/core';
type Classes = Readonly<Record<string, string>>;
@Directive()
abstract class WindowBinding {
  readonly title = input.required<string>();
  readonly open = input(false, { transform: booleanAttribute });
  readonly openChange = output<boolean>();
  protected close() {
    this.openChange.emit(false);
  }
}
@Directive()
export abstract class DnModalBinding extends WindowBinding {}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-modal-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@if (open()) {
    <dialog #panel [attr.aria-label]="title()" [class]="classes()['root']">
      <header
        [class]="classes()['header']"
        data-slot="drawer-header"
        style="display:flex;justify-content:space-between;align-items:center"
      >
        <h2 [class]="classes()['title']" #handle>{{ title() }}</h2>
        <button type="button" aria-label="Закрыть" [class]="classes()['close']" (click)="close()">
          ×
        </button>
      </header>
      <div [class]="classes()['body']" data-slot="drawer-body"><ng-content /></div>
    </dialog>
  }`,
})
export class DnModalAdapter extends DnModalBinding {
  readonly classes = input<Classes>({});
  private panel = viewChild<ElementRef<HTMLDialogElement>>('panel');
  private handle = viewChild<ElementRef<HTMLElement>>('handle');
  constructor() {
    super();
    afterRenderEffect((clean) => {
      const node = this.panel()?.nativeElement;
      if (node) clean(enterDialog(node, () => this.close()));
    });
  }
}
@Directive()
export abstract class DnDrawerBinding extends WindowBinding {
  readonly side = input<'left' | 'right' | 'top' | 'bottom'>('right');
}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-drawer-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@if (open()) {
    <dialog
      #panel
      [attr.aria-label]="title()"
      [class]="classes()['root'] + ' ' + classes()[side()]"
    >
      <header
        [class]="classes()['header']"
        data-slot="drawer-header"
        style="display:flex;justify-content:space-between;align-items:center"
      >
        <h2 [class]="classes()['title']" #handle>{{ title() }}</h2>
        <button type="button" aria-label="Закрыть" [class]="classes()['close']" (click)="close()">
          ×
        </button>
      </header>
      <div [class]="classes()['body']" data-slot="drawer-body"><ng-content /></div>
    </dialog>
  }`,
})
export class DnDrawerAdapter extends DnDrawerBinding {
  readonly classes = input<Classes>({});
  private panel = viewChild<ElementRef<HTMLDialogElement>>('panel');
  private handle = viewChild<ElementRef<HTMLElement>>('handle');
  constructor() {
    super();
    afterRenderEffect((clean) => {
      const node = this.panel()?.nativeElement;
      if (node) clean(enterDialog(node, () => this.close()));
    });
  }
}
@Directive()
export abstract class DnCommandPaletteBinding extends WindowBinding {
  readonly items = input.required<readonly MenuEntry[]>();
  readonly placeholder = input<string>('Поиск команд');
  readonly selectItem = output<string>();
  protected query = signal('');
  protected active = signal('');
  protected state = computed(() =>
    getCommandPaletteState({
      items: this.items(),
      query: this.query(),
      activeValue: this.active(),
    }),
  );
  protected choose(v: string) {
    this.close();
    this.selectItem.emit(v);
  }
  protected override close() {
    this.query.set('');
    this.active.set('');
    super.close();
  }
  protected key(e: KeyboardEvent) {
    if (e.isComposing) return;
    const item = this.state().activeItem;
    if (e.key === 'Enter' && item) {
      e.preventDefault();
      this.choose(item.value);
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      this.active.set(this.state().navigate(e.key === 'ArrowDown' ? 'next' : 'previous') ?? '');
    }
  }
}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-command-palette-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@if (open()) {
    <dialog #panel [attr.aria-label]="title()" [class]="classes()['root']">
      <header
        [class]="classes()['header']"
        data-slot="drawer-header"
        style="display:flex;justify-content:space-between;align-items:center"
      >
        <h2 [class]="classes()['title']" #handle>{{ title() }}</h2>
        <button type="button" aria-label="Закрыть" [class]="classes()['close']" (click)="close()">
          ×
        </button>
      </header>
      <div [class]="classes()['body']" data-slot="drawer-body">
        <input
          autofocus
          #search
          style="width:100%"
          [class]="classes()['field']"
          [placeholder]="placeholder()"
          [attr.aria-label]="placeholder()"
          [value]="query()"
          (input)="query.set(search.value); active.set('')"
          (keydown)="key($event)"
        />
        @for (item of state().items; track item.value) {
          <button
            type="button"
            style="display:block;width:100%"
            [class]="classes()['item']"
            [attr.aria-current]="state().activeItem === item ? 'page' : null"
            [disabled]="!!item.disabled"
            (click)="choose(item.value)"
          >
            {{ item.label }}
          </button>
        } @empty {
          <p role="status">Ничего не найдено</p>
        }
      </div>
    </dialog>
  }`,
})
export class DnCommandPaletteAdapter extends DnCommandPaletteBinding {
  readonly classes = input<Classes>({});
  private panel = viewChild<ElementRef<HTMLDialogElement>>('panel');
  private handle = viewChild<ElementRef<HTMLElement>>('handle');
  constructor() {
    super();
    afterRenderEffect((clean) => {
      const node = this.panel()?.nativeElement;
      if (node) clean(enterDialog(node, () => this.close()));
    });
  }
}
@Directive()
export abstract class DnFloatingPanelBinding extends WindowBinding {}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-floating-panel-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@if (open()) {
    <section
      #panel
      [attr.aria-label]="title()"
      [class]="classes()['root']"
      style="position:fixed;top:20vh;left:10vw;width:min(360px,100vw);max-width:100vw;max-height:100dvh;overflow:auto;resize:both;z-index:999"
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
        <button type="button" aria-label="Закрыть" [class]="classes()['close']" (click)="close()">
          ×
        </button>
      </header>
      <div [class]="classes()['body']" data-slot="drawer-body"><ng-content /></div>
    </section>
  }`,
})
export class DnFloatingPanelAdapter extends DnFloatingPanelBinding {
  readonly classes = input<Classes>({});
  private panel = viewChild<ElementRef<HTMLDialogElement>>('panel');
  private handle = viewChild<ElementRef<HTMLElement>>('handle');
  constructor() {
    super();
    afterRenderEffect((clean) => {
      const node = this.panel()?.nativeElement;
      if (node) clean(floatPanel(node, this.handle()!.nativeElement, () => this.close()));
    });
  }
}
@Directive()
export abstract class DnSliderBinding {
  readonly label = input.required<string>();
  readonly value = input<number>(0);
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly valueChange = output<number>();
  protected fill = computed(() => rangeFill(this.value(), this.min(), this.max()));
}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-slider-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<input
    #slider
    [style.--fill]="fill()"
    type="range"
    [class]="classes()['root']"
    [attr.aria-label]="label()"
    [title]="value()"
    [min]="min()"
    [max]="max()"
    [step]="step()"
    [value]="value()"
    [disabled]="disabled()"
    (input)="valueChange.emit(slider.valueAsNumber)"
  />`,
})
export class DnSliderAdapter extends DnSliderBinding {
  readonly classes = input<Classes>({});
}
