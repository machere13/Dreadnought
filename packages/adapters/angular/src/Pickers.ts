import {
  Component,
  Directive,
  input,
  output,
  signal,
  computed,
  booleanAttribute,
  afterRenderEffect,
  DestroyRef,
  untracked,
  viewChild,
  ElementRef,
  ChangeDetectionStrategy,
  afterNextRender,
  Injector,
  inject,
} from '@angular/core';
import type { CascaderOption } from '@dreadnought/core';
import {
  bindTrigger,
  treePicker,
  cascadePicker,
  pickerKeys,
  focusColumn,
  type NavigationItem,
} from '@dreadnought/dom';
import { DnTreeAdapter } from './Navigation';
type Classes = Readonly<Record<string, string>>;
let sequence = 0;
@Directive()
abstract class Picker {
  readonly open = input<boolean>();
  readonly defaultOpen = input(false, { transform: booleanAttribute });
  readonly openChange = output<boolean>();
  readonly allowClear = input(true, { transform: booleanAttribute });
  readonly clearLabel = input<string>();
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly label = input.required<string>();
  readonly value = input<readonly string[]>();
  readonly defaultValue = input<readonly string[]>();
  readonly valueChange = output<string[]>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly placeholder = input('Выберите значение');
}
@Directive()
export abstract class DnTreeSelectBinding extends Picker {
  readonly items = input.required<readonly NavigationItem[]>();
  readonly showSearch = input(true, { transform: booleanAttribute });
  readonly emptyContent = input('Ничего не найдено');
  readonly expandedKeys = input<readonly string[]>();
  readonly defaultExpandedKeys = input<readonly string[]>();
  readonly expandedKeysChange = output<string[]>();
  readonly multiple = input(false, { transform: booleanAttribute });
}
@Directive()
export abstract class DnCascaderBinding extends Picker {
  readonly options = input.required<readonly CascaderOption[]>();
}
@Directive()
abstract class PopupPicker extends Picker {
  readonly classes = input<Classes>({});
  protected c = this.classes;
  protected id = 'dn-picker-' + ++sequence;
  protected keys = pickerKeys;
  private trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  protected panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  private local = signal<string[] | undefined>(undefined);
  protected current = computed(() => this.value() ?? this.local() ?? this.defaultValue() ?? []);
  private handler?: ReturnType<typeof bindTrigger>;
  protected abstract reset(): void;
  constructor() {
    super();
    inject(DestroyRef).onDestroy(() => this.handler?.destroy());
    afterRenderEffect(() => {
      const open = this.open(),
        disabled = this.disabled(),
        panel = this.panel().nativeElement,
        trigger = this.trigger().nativeElement;
      untracked(() => {
        const initial = !this.handler;
        this.handler ??= bindTrigger(trigger, panel, {
          placement: 'bottom',
          delay: 0,
          tooltip: false,
          requestOpen: (next) => {
            this.openChange.emit(next);
            return this.open() === undefined;
          },
          onOpen: (next) => {
            if (!next) this.reset();
          },
        });
        if (initial || disabled || open !== undefined)
          this.handler.sync(
            !disabled && (open ?? this.defaultOpen()),
            panel.contains(panel.ownerDocument.activeElement),
          );
      });
    });
  }
  protected show(e: Event) {
    e.preventDefault();
    if (this.panel().nativeElement.hidden) this.trigger().nativeElement.click();
  }
  protected set(next: string[], close = true) {
    if (this.disabled()) return;
    if (this.value() === undefined) this.local.set(next);
    this.valueChange.emit(next);
    if (close) {
      this.handler?.close();
      if (this.panel().nativeElement.hidden) this.trigger().nativeElement.focus();
    }
  }
}
@Component({
  selector: 'dn-tree-select-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnTreeAdapter],
  template: `<div
      [class]="c().field ?? c().root"
      [attr.data-ui]="kind"
      [attr.data-disabled]="disabled() || null"
    >
      <button
        #trigger
        type="button"
        data-slot="trigger"
        aria-haspopup="dialog"
        [attr.aria-invalid]="invalid() || null"
        aria-expanded="false"
        [disabled]="disabled()"
        [attr.aria-label]="label() + ': ' + (model().title || placeholder())"
        (keydown.arrowdown)="show($event)"
      >
        <span data-slot="value" [attr.data-empty]="!model().title || null">{{
          model().title || placeholder()
        }}</span
        ><span aria-hidden="true" data-slot="indicator">⌄</span>
      </button>
      @if (allowClear() && current().length) {
        <button
          type="button"
          data-slot="clear"
          [disabled]="disabled()"
          [attr.aria-label]="clearLabel() ?? 'Очистить ' + label()"
          (click)="set([])"
        >
          ×
        </button>
      }
    </div>
    <div
      #panel
      hidden
      [id]="id"
      role="dialog"
      [attr.aria-label]="label()"
      tabindex="-1"
      [class]="c().popup"
      (keydown)="keys($event)"
    >
      @if (showSearch()) {
        <div data-ui="input" [class]="c().input">
          <input
            data-slot="control"
            placeholder="Поиск"
            [attr.aria-label]="'Поиск: ' + label()"
            [value]="query()"
            (input)="query.set($any($event.target).value)"
          />
        </div>
      }
      <div [class]="c().viewport">
        @if (model().options.length) {
          <dn-tree-adapter
            [classes]="c()"
            [items]="model().options"
            [label]="label()"
            [checkable]="multiple()"
            [expanded]="expanded()"
            (expandedChange)="expand($event)"
            [checked]="model().checked"
            [value]="multiple() ? '' : (current()[0] ?? '')"
            (valueChange)="set(model().choose($event), !multiple())"
            (checkedChange)="set(model().check($event), false)"
          />
        } @else {
          <div role="status" [class]="c().empty">{{ emptyContent() }}</div>
        }
      </div>
    </div>`,
})
export class DnTreeSelectAdapter extends PopupPicker {
  readonly items = input.required<readonly NavigationItem[]>();
  readonly showSearch = input(true, { transform: booleanAttribute });
  readonly emptyContent = input('Ничего не найдено');
  readonly expandedKeys = input<readonly string[]>();
  readonly defaultExpandedKeys = input<readonly string[]>();
  readonly expandedKeysChange = output<string[]>();
  readonly multiple = input(false, { transform: booleanAttribute });
  protected kind = 'tree-select';
  protected query = signal('');
  private localExpanded = signal<string[] | undefined>(undefined);
  protected expanded = computed(
    () => this.expandedKeys() ?? this.localExpanded() ?? this.defaultExpandedKeys() ?? [],
  );
  protected expand(keys: string[]) {
    if (this.expandedKeys() === undefined) this.localExpanded.set(keys);
    this.expandedKeysChange.emit(keys);
  }
  protected model = computed(() =>
    treePicker(this.items(), this.current(), this.query(), this.multiple()),
  );
  protected reset() {
    this.query.set('');
  }
}
@Component({
  selector: 'dn-cascader-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div
      [class]="c().field ?? c().root"
      [attr.data-ui]="kind"
      [attr.data-disabled]="disabled() || null"
    >
      <button
        #trigger
        type="button"
        data-slot="trigger"
        aria-haspopup="dialog"
        [attr.aria-invalid]="invalid() || null"
        aria-expanded="false"
        [disabled]="disabled()"
        [attr.aria-label]="label() + ': ' + (model().title || placeholder())"
        (keydown.arrowdown)="show($event)"
      >
        <span data-slot="value" [attr.data-empty]="!model().title || null">{{
          model().title || placeholder()
        }}</span
        ><span aria-hidden="true" data-slot="indicator">⌄</span>
      </button>
      @if (allowClear() && current().length) {
        <button
          type="button"
          data-slot="clear"
          [disabled]="disabled()"
          [attr.aria-label]="clearLabel() ?? 'Очистить ' + label()"
          (click)="set([])"
        >
          ×
        </button>
      }
    </div>
    <div
      #panel
      hidden
      [id]="id"
      role="dialog"
      [attr.aria-label]="label()"
      tabindex="-1"
      [class]="c().popup"
      (keydown)="keys($event)"
    >
      <div data-slot="columns">
        @for (column of model().columns; track $index; let depth = $index) {
          <div role="listbox" [attr.aria-label]="'Уровень ' + (depth + 1)">
            @for (item of column; track item.value) {
              <button
                role="option"
                type="button"
                [disabled]="item.disabled"
                [attr.aria-selected]="model().path[depth]?.value === item.value"
                [attr.data-parent]="item.children?.length || null"
                (click)="choose(depth, item)"
              >
                <span>{{ item.label }}</span>
                @if (item.children?.length) {
                  <span data-slot="next" aria-hidden="true">›</span>
                }
              </button>
            }
          </div>
        }
      </div>
    </div>`,
})
export class DnCascaderAdapter extends PopupPicker {
  readonly options = input.required<readonly CascaderOption[]>();
  protected kind = 'cascader';
  private injector = inject(Injector);
  private path = signal<string[] | undefined>(undefined);
  protected model = computed(() => cascadePicker(this.options(), this.current(), this.path()));
  protected reset() {
    this.path.set(undefined);
  }
  protected choose(depth: number, item: CascaderOption) {
    const { next, complete } = this.model().choose(depth, item);
    if (complete) this.set(next);
    else {
      this.path.set(next);
      afterNextRender(() => focusColumn(this.panel().nativeElement, depth + 1), {
        injector: this.injector,
      });
    }
  }
}
