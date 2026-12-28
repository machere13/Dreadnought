import { NgTemplateOutlet } from '@angular/common';
import { type TreeSource } from '@dreadnought/dom';
import {
  Component,
  TemplateRef,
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
import type { CascaderOption, TooltipPlacement } from '@dreadnought/core';
import {
  bindTrigger,
  treePicker,
  cascadePicker,
  pickerKeys,
  focusColumn,
  type NavigationItem,
} from '@dreadnought/dom';
import { mappedTree, DnTreeAdapter } from './Navigation';
type Classes = Readonly<Record<string, string>>;
let sequence = 0;
@Directive()
abstract class Picker {
  readonly name = input<string>();
  readonly form = input<string>();
  readonly triggerId = input<string>();
  readonly popupClassName = input<string>();
  readonly clearContent = input<string>();
  readonly placement = input<TooltipPlacement>('bottom');
  readonly autoAdjustOverflow = input(true, { transform: booleanAttribute });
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
  readonly items = input<readonly NavigationItem[]>();
  readonly tagRender = input<(item: NavigationItem) => string>();
  readonly renderLabel = input<(item: NavigationItem) => string>();
  readonly records = input<TreeSource['records']>();
  readonly getKey = input<TreeSource['getKey']>();
  readonly getLabel = input<TreeSource['getLabel']>();
  readonly getChildren = input<TreeSource['getChildren']>();
  readonly getDisabled = input<TreeSource['getDisabled']>();
  readonly getSelectable = input<TreeSource['getSelectable']>();
  readonly getCheckDisabled = input<TreeSource['getCheckDisabled']>();
  readonly showSearch = input(true, { transform: booleanAttribute });
  readonly emptyContent = input('Ничего не найдено');
  readonly expandedKeys = input<readonly string[]>();
  readonly defaultExpandedKeys = input<readonly string[]>();
  readonly expandedKeysChange = output<string[]>();
  readonly multiple = input(false, { transform: booleanAttribute });
  readonly checkStrictly = input(false, { transform: booleanAttribute });
}
@Directive()
export abstract class DnCascaderBinding extends Picker {
  readonly options = input.required<readonly CascaderOption[]>();
  readonly emptyContent = input('Нет вариантов');
  readonly nextIndicator = input<string>();
  readonly indicator = input<string>();
  readonly labelledBy = input<string>();
  readonly displayRender = input<(path: readonly CascaderOption[]) => string>();
  readonly optionRender = input<(item: CascaderOption, depth: number) => string>();
  readonly renderSelectionMark = input<(item: CascaderOption) => string>();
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
  protected opened = signal(false);
  protected abstract reset(): void;
  constructor() {
    super();
    inject(DestroyRef).onDestroy(() => this.handler?.destroy());
    afterRenderEffect(() => {
      const placement = this.placement(),
        adjust = this.autoAdjustOverflow(),
        open = this.open(),
        disabled = this.disabled(),
        panel = this.panel().nativeElement,
        trigger = this.trigger().nativeElement;
      untracked(() => {
        const initial = !this.handler;
        this.handler ??= bindTrigger(trigger, panel, {
          anchor: trigger.closest<HTMLElement>('[data-tree-field]'),
          placement,
          autoAdjustOverflow: adjust,
          delay: 0,
          tooltip: false,
          requestOpen: (next) => {
            this.openChange.emit(next);
            return this.open() === undefined;
          },
          onOpen: (next) => {
            this.opened.set(next);
            if (!next) this.reset();
          },
        });
        this.handler.position(placement, adjust);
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
      [class]="c().treeRoot ?? c().field ?? c().root"
      [attr.data-ui]="kind"
      [attr.data-invalid]="invalid() || null"
      [attr.data-disabled]="disabled() || null"
    >
      @if (c().treeRoot) {
        <div data-tree-field [class]="c().field">
          <div [class]="c().selection">
            @if (multiple()) {
              @for (tag of model().tags; track tag.key) {
                <span [class]="c().tag">
                  <span [class]="c().tagLabel">{{ tag.label }}</span>
                  <button
                    type="button"
                    [class]="c().action"
                    [disabled]="disabled() || tag.disabled"
                    [attr.aria-label]="'Удалить ' + tag.label"
                    (click)="set(model().choose(tag.key))"
                  >
                    <span data-slot="icon"
                      ><span data-ui="icon" [class]="c().icon"
                        ><svg aria-hidden="true" fill="currentColor" [attr.viewBox]="c().closeBox">
                          <path [attr.d]="c().closePath" /></svg></span
                    ></span>
                  </button>
                </span>
              }
            }
            <span data-ui="input" [class]="c().text">
              <input
                data-slot="control"
                [readOnly]="!showSearch()"
                role="combobox"
                autocomplete="off"
                [attr.aria-expanded]="opened()"
                [attr.aria-invalid]="invalid() || null"
                (input)="query.set($any($event.target).value)"
                [disabled]="disabled()"
                [attr.aria-label]="label()"
                aria-haspopup="dialog"
                [attr.aria-controls]="id"
                [value]="showSearch() && opened() ? query() : multiple() ? '' : model().title"
                [attr.placeholder]="multiple() && model().tags.length ? null : placeholder()"
              />
            </span>
          </div>
          <span [class]="c().actions">
            @if (allowClear() && current().length) {
              <button
                type="button"
                [class]="c().action"
                data-slot="clear"
                [disabled]="disabled()"
                [attr.aria-label]="clearLabel() ?? 'Очистить выбор'"
                (click)="set([])"
              >
                @if (clearContent() !== undefined) {
                  {{ clearContent() }}
                } @else {
                  <span data-slot="icon"
                    ><span data-ui="icon" [class]="c().icon"
                      ><svg aria-hidden="true" fill="currentColor" [attr.viewBox]="c().closeBox">
                        <path [attr.d]="c().closePath" /></svg></span
                  ></span>
                }
              </button>
            }
            <button
              #trigger
              type="button"
              [class]="c().action"
              [attr.id]="triggerId()"
              [attr.aria-controls]="id"
              data-slot="trigger"
              aria-haspopup="dialog"
              [attr.aria-invalid]="invalid() || null"
              aria-expanded="false"
              [disabled]="disabled()"
              [attr.aria-label]="label() + ': ' + (model().title || placeholder())"
              (keydown.arrowdown)="show($event)"
            >
              <span data-slot="icon"
                ><span data-ui="icon" [class]="c().icon"
                  ><svg aria-hidden="true" fill="currentColor" [attr.viewBox]="c().downBox">
                    <path [attr.d]="c().downPath" /></svg></span
              ></span>
            </button>
          </span>
        </div>
      } @else {
        <button
          #trigger
          [attr.id]="triggerId()"
          [attr.aria-controls]="id"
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
      }
      @if (name()) {
        @for (item of current(); track $index) {
          <input
            type="hidden"
            [attr.name]="name()"
            [attr.form]="form()"
            [disabled]="disabled()"
            [value]="item"
          />
        }
      }
      @if (!c().treeRoot && allowClear() && current().length) {
        <button
          type="button"
          data-slot="clear"
          [disabled]="disabled()"
          [attr.aria-label]="clearLabel() ?? 'Очистить ' + label()"
          (click)="set([])"
        >
          {{ clearContent() ?? '×' }}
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
      [class]="(c().popup ?? '') + ' ' + (popupClassName() ?? '')"
      (keydown)="keys($event)"
    >
      @if (showSearch() && !c().treeRoot) {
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
            selectable
            [renderLabel]="renderLabel()"
            [classes]="c()"
            [items]="model().options"
            [label]="label()"
            [checkable]="multiple()"
            [checkStrictly]="checkStrictly()"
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
  readonly items = input<readonly NavigationItem[]>();
  readonly tagRender = input<(item: NavigationItem) => string>();
  readonly renderLabel = input<(item: NavigationItem) => string>();
  readonly records = input<TreeSource['records']>();
  readonly getKey = input<TreeSource['getKey']>();
  readonly getLabel = input<TreeSource['getLabel']>();
  readonly getChildren = input<TreeSource['getChildren']>();
  readonly getDisabled = input<TreeSource['getDisabled']>();
  readonly getSelectable = input<TreeSource['getSelectable']>();
  readonly getCheckDisabled = input<TreeSource['getCheckDisabled']>();
  readonly showSearch = input(true, { transform: booleanAttribute });
  readonly emptyContent = input('Ничего не найдено');
  readonly expandedKeys = input<readonly string[]>();
  readonly defaultExpandedKeys = input<readonly string[]>();
  readonly expandedKeysChange = output<string[]>();
  readonly multiple = input(false, { transform: booleanAttribute });
  readonly checkStrictly = input(false, { transform: booleanAttribute });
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
  private nodes = mappedTree(this);
  protected model = computed(() =>
    treePicker(
      this.nodes(),
      this.current(),
      this.query(),
      this.multiple(),
      this.checkStrictly(),
      this.tagRender(),
    ),
  );
  protected reset() {
    this.query.set('');
  }
}
@Component({
  selector: 'dn-cascader-adapter',
  imports: [NgTemplateOutlet],
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div
      [class]="c().field ?? c().root"
      [attr.data-ui]="kind"
      [attr.data-invalid]="invalid() || null"
      [attr.data-disabled]="disabled() || null"
    >
      <button
        #trigger
        [attr.id]="triggerId()"
        [attr.aria-labelledby]="labelledBy()"
        [attr.aria-controls]="id"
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
        ><span aria-hidden="true" data-slot="indicator">
          @if (indicator() !== undefined) {
            {{ indicator() }}
          } @else {
            <ng-content select="[dnIndicator]">⌄</ng-content>
          }
        </span>
      </button>
      @if (name()) {
        @for (item of current(); track $index) {
          <input
            type="hidden"
            [attr.name]="name()"
            [attr.form]="form()"
            [disabled]="disabled()"
            [value]="item"
          />
        }
      }
      @if (allowClear() && current().length) {
        <button
          type="button"
          data-slot="clear"
          [disabled]="disabled()"
          [attr.aria-label]="clearLabel() ?? 'Очистить ' + label()"
          (click)="set([])"
        >
          @if (clearContent() !== undefined) {
            {{ clearContent() }}
          } @else {
            <ng-content select="[dnClear]">×</ng-content>
          }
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
      [class]="(c().popup ?? '') + ' ' + (popupClassName() ?? '')"
      (keydown)="keys($event)"
    >
      <div data-slot="columns">
        @if (!options().length) {
          <div role="status">{{ emptyContent() }}</div>
        }
        @for (column of model().columns; track $index; let depth = $index) {
          <div
            role="listbox"
            [attr.aria-label]="model().path[depth - 1]?.label ?? 'Первый уровень'"
          >
            @for (item of column; track item.value) {
              <button
                role="option"
                type="button"
                [disabled]="item.disabled"
                [attr.aria-selected]="model().path[depth]?.value === item.value"
                [attr.aria-label]="item.label"
                [attr.data-parent]="item.children?.length || null"
                (click)="choose(depth, item)"
              >
                <span>{{ optionRender()?.(item, depth) ?? item.label }}</span>
                @if (model().path[depth]?.value === item.value && renderSelectionMark()) {
                  <span aria-hidden="true" data-slot="mark">{{
                    renderSelectionMark()?.(item)
                  }}</span>
                }
                @if (!item.children?.length && checkGlyph() && !renderSelectionMark()) {
                  <span aria-hidden="true" data-slot="option-check" [class]="c().mark">
                    @if (model().path[depth]?.value === item.value) {
                      <ng-container [ngTemplateOutlet]="checkGlyph()!" />
                    }
                  </span>
                }
                @if (item.children?.length) {
                  <span data-slot="next" aria-hidden="true">
                    @if (nextIndicator() !== undefined || !nextGlyph()) {
                      {{ nextIndicator() ?? '›' }}
                    } @else {
                      <ng-container [ngTemplateOutlet]="nextGlyph()!" />
                    }
                  </span>
                }
              </button>
            }
          </div>
        }
      </div>
    </div>`,
})
export class DnCascaderAdapter extends PopupPicker {
  readonly nextGlyph = input<TemplateRef<unknown>>();
  readonly checkGlyph = input<TemplateRef<unknown>>();
  readonly options = input.required<readonly CascaderOption[]>();
  readonly emptyContent = input('Нет вариантов');
  readonly nextIndicator = input<string>();
  readonly indicator = input<string>();
  readonly labelledBy = input<string>();
  readonly displayRender = input<(path: readonly CascaderOption[]) => string>();
  readonly optionRender = input<(item: CascaderOption, depth: number) => string>();
  readonly renderSelectionMark = input<(item: CascaderOption) => string>();
  protected kind = 'cascader';
  private injector = inject(Injector);
  private path = signal<string[] | undefined>(undefined);
  protected model = computed(() =>
    cascadePicker(this.options(), this.current(), this.path(), this.displayRender()),
  );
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
