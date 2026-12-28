import { NgTemplateOutlet } from '@angular/common';
import { treeItems, type TreeSource } from '@dreadnought/dom';
import {
  Component,
  TemplateRef,
  Directive,
  ChangeDetectionStrategy,
  input,
  output,
  ElementRef,
  viewChild,
  computed,
  signal,
  booleanAttribute,
} from '@angular/core';
import { getStepsState, toggleAccordionValue } from '@dreadnought/core';
import { navigateItems, treeModel } from '@dreadnought/dom';
import type { NavigationItem } from './Structure';
let instance = 0;
type Classes = Readonly<Record<string, string>>;
@Directive()
export abstract class DnAccordionBinding {
  readonly panel = input<TemplateRef<{ $implicit: NavigationItem }>>();
  readonly defaultExpanded = input<readonly string[]>();
  readonly items = input.required<readonly NavigationItem[]>();
  readonly multiple = input(false, { transform: booleanAttribute });
  readonly expanded = input<readonly string[]>();
  readonly expandedChange = output<string[]>();
}
@Component({
  selector: 'dn-accordion-adapter',
  imports: [NgTemplateOutlet],
  styles: [':host {display:contents} [data-optional]:empty{display:none}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div [class]="c.root" data-navigation>
    @for (i of items(); track i.value) {
      @let key = id + '-' + $index;
      @let open = opened().includes(i.value);
      <div [class]="c.item">
        <h3>
          <button
            type="button"
            [id]="key"
            [class]="c.trigger"
            [disabled]="!!i.disabled"
            [attr.data-nav-item]="i.value"
            [attr.data-state]="open ? 'open' : 'closed'"
            [attr.aria-expanded]="open"
            [attr.aria-controls]="key + '-panel'"
            (click)="toggle(i.value)"
            (keydown)="navigate($event, items(), i.value, true)"
          >
            {{ i.label
            }}<span aria-hidden="true" [class]="c.indicator">
              @if (indicatorTemplate(); as tpl) {
                <ng-container [ngTemplateOutlet]="tpl" />
              } @else {
                ⌄
              }
            </span>
          </button>
        </h3>
        <div
          role="region"
          [id]="key + '-panel'"
          [attr.aria-labelledby]="key"
          [class]="c.panel"
          [hidden]="!open"
        >
          @if (panel(); as template) {
            <ng-container
              [ngTemplateOutlet]="template"
              [ngTemplateOutletContext]="{ $implicit: i }"
            />
          } @else {
            {{ i.description }}
          }
        </div>
      </div>
    }
  </div>`,
})
export class DnAccordionAdapter extends DnAccordionBinding {
  readonly indicatorTemplate = input<TemplateRef<unknown>>();
  readonly classes = input<Classes>({});
  protected get c() {
    return this.classes();
  }
  protected id = 'dn-accordion-' + ++instance;
  private local = signal<string[] | undefined>(undefined);
  ngOnInit() {
    this.local.set([...(this.defaultExpanded() ?? [])]);
  }
  protected opened = computed(() => this.expanded() ?? this.local() ?? []);
  protected navigate = navigateItems;
  protected toggle(v: string) {
    const next = this.multiple()
      ? toggleAccordionValue(this.opened(), v)
      : this.opened().includes(v)
        ? []
        : [v];
    this.local.set(next);
    this.expandedChange.emit(next);
  }
}
@Directive()
export abstract class DnTabsBinding {
  readonly panel = input<TemplateRef<{ $implicit: NavigationItem }>>();
  readonly defaultValue = input<string>();
  readonly orientation = input<'horizontal' | 'vertical'>();
  readonly label = input.required<string>();
  readonly items = input.required<readonly NavigationItem[]>();
  readonly value = input<string>();
  readonly valueChange = output<string>();
}
@Component({
  selector: 'dn-tabs-adapter',
  imports: [NgTemplateOutlet],
  styles: [':host {display:contents} [data-optional]:empty{display:none}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div #root [attr.data-orientation]="orientation() ?? 'horizontal'" [class]="c.root">
    <div [attr.data-orientation]="orientation() ?? 'horizontal'" [class]="c.listContainer">
      <div
        role="tablist"
        [attr.aria-orientation]="orientation() ?? 'horizontal'"
        [class]="c.list"
        [attr.aria-label]="label()"
        data-navigation
      >
        @for (i of items(); track i.value) {
          <button
            role="tab"
            type="button"
            [id]="id + '-' + $index"
            [attr.data-nav-item]="i.value"
            [class]="c.tab"
            [disabled]="!!i.disabled"
            [tabIndex]="active() === i ? 0 : -1"
            [attr.aria-selected]="active() === i"
            [attr.aria-controls]="id + '-panel'"
            (click)="select(i.value)"
            (keydown)="key($event, i.value)"
          >
            {{ i.label }}
          </button>
        }
      </div>
    </div>
    @if (active(); as item) {
      <div
        role="tabpanel"
        [class]="c.panel"
        tabindex="0"
        [id]="id + '-panel'"
        [attr.aria-labelledby]="id + '-' + items().indexOf(item)"
      >
        @if (panel(); as template) {
          <ng-container
            [ngTemplateOutlet]="template"
            [ngTemplateOutletContext]="{ $implicit: item }"
          />
        } @else {
          {{ item.description }}
        }
        <ng-content />
      </div>
    }
  </div>`,
})
export class DnTabsAdapter extends DnTabsBinding {
  readonly classes = input<Classes>({});
  protected get c() {
    return this.classes();
  }
  protected id = 'dn-tabs-' + ++instance;
  private root = viewChild<ElementRef<HTMLElement>>('root');
  private local = signal<string | undefined>(undefined);
  protected active = computed(
    () =>
      this.items().find((i) => !i.disabled && i.value === (this.value() ?? this.local())) ??
      this.items().find((i) => !i.disabled),
  );
  ngOnInit() {
    this.local.set(this.defaultValue());
  }
  private previous?: string;
  ngDoCheck() {
    const old = this.previous;
    const next = this.active()?.value;
    this.previous = next;
    if (
      old === undefined ||
      next === undefined ||
      this.items().some((i) => i.value === old && !i.disabled)
    )
      return;
    const el = this.root()?.nativeElement;
    const restore = el?.contains(el.ownerDocument.activeElement);
    queueMicrotask(() => {
      if (!el?.isConnected || next !== this.active()?.value) return;
      this.valueChange.emit(next);
      if (restore) el.querySelector<HTMLElement>('[aria-selected=true]')?.focus();
    });
  }
  protected select(v: string) {
    if (v !== this.active()?.value) {
      this.local.set(v);
      this.valueChange.emit(v);
    }
  }
  protected key(e: KeyboardEvent, v: string) {
    const next = navigateItems(e, this.items(), v, this.orientation() === 'vertical');
    if (next !== undefined) this.select(next);
  }
}
@Directive()
export abstract class DnStepsBinding {
  readonly completeIndicator = input<string>();
  readonly orientation = input<'horizontal' | 'vertical'>();
  readonly label = input.required<string>();
  readonly items = input.required<readonly NavigationItem[]>();
  readonly current = input<number>(1);
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly currentChange = output<number>();
}
@Component({
  selector: 'dn-steps-adapter',
  imports: [NgTemplateOutlet],
  styles: [':host {display:contents} [data-optional]:empty{display:none}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ol
    [class]="c.root"
    [attr.aria-label]="label()"
    [attr.data-orientation]="orientation() ?? (vertical() ? 'vertical' : 'horizontal')"
  >
    @for (i of items(); track i.value) {
      @let s = state()[$index]!;
      <li
        data-slot="item"
        [attr.data-status]="s.status"
        [attr.aria-current]="s.status === 'current' ? 'step' : null"
        [attr.aria-disabled]="i.disabled && s.status !== 'current' ? true : null"
      >
        <ng-template #body>
          <span data-slot="number" aria-hidden="true">{{ i.error ? '!' : s.number }}</span
          ><span data-slot="content"
            ><span data-slot="title"
              ><ng-container>{{ i.label }}</ng-container>
              @if (s.status === 'complete') {
                @if (completeIndicator() != null) {
                  <ng-container>{{ completeIndicator() }}</ng-container>
                } @else {
                  <ng-container [ngTemplateOutlet]="indicatorTemplate() ?? null" />
                }
              }
            </span>
            @if (i.description || i.error) {
              <span data-slot="description"
                >{{ i.error ? 'Ошибка. ' : '' }}{{ i.description }}</span
              >
            }
          </span>
        </ng-template>
        @if (s.canActivate) {
          <button type="button" data-slot="step" (click)="currentChange.emit(s.number)">
            <ng-container [ngTemplateOutlet]="body" />
          </button>
        } @else {
          <span data-slot="step"><ng-container [ngTemplateOutlet]="body" /></span>
        }
      </li>
    }
  </ol>`,
})
export class DnStepsAdapter extends DnStepsBinding {
  readonly indicatorTemplate = input<TemplateRef<unknown>>();
  readonly classes = input<Classes>({});
  protected get c() {
    return this.classes();
  }
  protected state = computed(() => getStepsState({ items: this.items(), current: this.current() }));
}
export function mappedTree(source: { [K in keyof TreeSource]-?: () => TreeSource[K] }) {
  return computed(() =>
    treeItems({
      items: source.items(),
      records: source.records(),
      getKey: source.getKey(),
      getLabel: source.getLabel(),
      getChildren: source.getChildren(),
      getDisabled: source.getDisabled(),
      getSelectable: source.getSelectable(),
      getCheckDisabled: source.getCheckDisabled(),
    }),
  );
}

@Directive()
export abstract class DnTreeBinding {
  readonly renderSelectionMark = input<(item: NavigationItem) => string>();
  readonly renderIndicator = input<(item: NavigationItem, expanded: boolean) => string>();
  readonly renderCheckbox =
    input<(item: NavigationItem, state: 'mixed' | 'true' | 'false') => string>();
  readonly renderLabel = input<(item: NavigationItem) => string>();
  readonly selectedKeysChange = output<string[]>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly selectable = input(false, { transform: booleanAttribute });
  readonly multiple = input(false, { transform: booleanAttribute });
  readonly checkStrictly = input(false, { transform: booleanAttribute });
  readonly defaultExpandedKeys = input<readonly string[]>();
  readonly defaultCheckedKeys = input<readonly string[]>();
  readonly defaultSelectedKeys = input<readonly string[]>();
  readonly selectedKeys = input<readonly string[]>();
  readonly label = input.required<string>();
  readonly items = input<readonly NavigationItem[]>();
  readonly records = input<TreeSource['records']>();
  readonly getKey = input<TreeSource['getKey']>();
  readonly getLabel = input<TreeSource['getLabel']>();
  readonly getChildren = input<TreeSource['getChildren']>();
  readonly getDisabled = input<TreeSource['getDisabled']>();
  readonly getSelectable = input<TreeSource['getSelectable']>();
  readonly getCheckDisabled = input<TreeSource['getCheckDisabled']>();
  readonly value = input<string>();
  readonly checkable = input(false, { transform: booleanAttribute });
  readonly expanded = input<readonly string[]>();
  readonly checked = input<readonly string[]>();
  readonly valueChange = output<string>();
  readonly expandedChange = output<string[]>();
  readonly checkedChange = output<string[]>();
}
@Component({
  selector: 'dn-tree-adapter',
  imports: [NgTemplateOutlet],
  styles: [':host {display:contents} [data-optional]:empty{display:none}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ul
    #root
    role="tree"
    [attr.aria-multiselectable]="selectable() ? multiple() : null"
    [attr.aria-disabled]="disabled()"
    [tabIndex]="disabled() ? -1 : 0"
    [class]="c.root"
    [attr.aria-label]="label()"
    [attr.aria-activedescendant]="active() ? id + '-' + model().rows.indexOf(active()!) : null"
    (keydown)="keydown($event)"
  >
    <ng-container [ngTemplateOutlet]="group" [ngTemplateOutletContext]="{ $implicit: -1 }" />
    <ng-template #group let-parent>
      @for (entry of model().childrenOf(parent); track entry.row.key) {
        @let r = entry.row;
        @let k = entry.index;
        @let state = model().state(r.key);
        <li
          role="treeitem"
          [id]="id + '-' + k"
          [class]="c.item"
          [attr.aria-level]="r.depth + 1"
          [attr.aria-disabled]="disabled() || !!r.record.disabled"
          [attr.aria-selected]="
            selectable() && r.record.selectable !== false ? selected().includes(r.key) : null
          "
          [attr.aria-expanded]="r.expandable ? r.expanded : null"
          [attr.aria-checked]="checkable() ? state : null"
          [attr.data-active]="r === active()"
        >
          <div
            data-slot="content"
            [class]="c.content"
            (click)="!r.record.disabled && click($event, r.key)"
          >
            @if (r.expandable) {
              <span [class]="c.indicator" data-branch aria-hidden="true">
                @if (!renderIndicator() && indicatorTemplate()) {
                  <ng-container [ngTemplateOutlet]="indicatorTemplate() ?? null" />
                } @else {
                  <span>{{ renderIndicator()?.(r.record, !!r.expanded) ?? '⌄' }}</span>
                }
              </span>
            }
            @if (checkable()) {
              <span data-slot="tree-checkbox" aria-hidden="true">
                @if (renderCheckbox()) {
                  {{ renderCheckbox()?.(r.record, state) }}
                } @else if (checkboxTemplate(); as box) {
                  <span inert style="display:contents"
                    ><ng-container
                      [ngTemplateOutlet]="box"
                      [ngTemplateOutletContext]="{
                        $implicit: state,
                        blocked: disabled() || !!r.record.disabled || !!r.record.checkDisabled,
                      }"
                  /></span>
                } @else {
                  <input
                    type="checkbox"
                    tabindex="-1"
                    style="pointer-events:none;accent-color:currentColor"
                    [disabled]="disabled() || !!r.record.disabled || !!r.record.checkDisabled"
                    [checked]="state === 'true'"
                    [indeterminate]="state === 'mixed'"
                  />
                }
              </span>
            }
            {{ renderLabel()?.(r.record) ?? r.record.label }}
            @if (selectable() && selected().includes(r.key) && renderSelectionMark()) {
              <span aria-hidden="true">{{ renderSelectionMark()?.(r.record) }}</span>
            }
          </div>
          @if (model().childrenOf(k).length) {
            <ul role="group" [class]="c.group">
              <ng-container
                [ngTemplateOutlet]="group"
                [ngTemplateOutletContext]="{ $implicit: k }"
              />
            </ul>
          }
        </li>
      }
    </ng-template>
  </ul>`,
})
export class DnTreeAdapter extends DnTreeBinding {
  readonly checkboxTemplate = input<TemplateRef<{ $implicit: string; blocked: boolean }>>();
  readonly indicatorTemplate = input<TemplateRef<unknown>>();
  readonly classes = input<Classes>({});
  protected get c() {
    return this.classes();
  }
  protected id = 'dn-tree-' + ++instance;
  private root = viewChild.required<ElementRef<HTMLElement>>('root');
  private focused = signal<string | undefined>(undefined);
  private localSelection = signal<string[]>([]);
  protected selected = computed(
    () =>
      this.selectedKeys() ?? (this.value() === undefined ? this.localSelection() : [this.value()!]),
  );
  ngOnInit() {
    this.localSelection.set([...(this.defaultSelectedKeys() ?? [])]);
    this.open.set([...(this.defaultExpandedKeys() ?? [])]);
    this.ticks.set([...(this.defaultCheckedKeys() ?? [])]);
  }
  private open = signal<string[]>([]);
  private ticks = signal<string[]>([]);
  private nodes = mappedTree(this);
  protected model = computed(() =>
    treeModel(
      this.nodes(),
      this.expanded() ?? this.open(),
      this.checked() ?? this.ticks(),
      this.checkStrictly(),
      this.selectable(),
    ),
  );
  protected active = computed(
    () => this.model().enabled.find((r) => r.key === this.focused()) ?? this.model().enabled[0],
  );
  protected act(type: string, key: string) {
    if (this.disabled() || !this.model().allows(type, key)) return;
    this.focused.set(key);
    if (type === 'select' && this.selectable()) {
      const next = this.multiple() ? toggleAccordionValue(this.selected(), key) : [key];
      if (this.selectedKeys() === undefined && this.value() === undefined)
        this.localSelection.set(next);
      this.selectedKeysChange.emit(next);
      if (!this.multiple()) this.valueChange.emit(key);
    }
    if (type === 'expand') {
      this.open.set(toggleAccordionValue(this.expanded() ?? this.open(), key));
      this.expandedChange.emit(this.open());
    }
    if (type === 'check') {
      this.ticks.set(this.model().toggle(key));
      this.checkedChange.emit(this.ticks());
    }
    const root = this.root().nativeElement;
    root.focus({ preventScroll: true });
    queueMicrotask(() =>
      root.querySelector<HTMLElement>('[data-active=true]')?.scrollIntoView?.({ block: 'nearest' }),
    );
  }
  protected click(e: MouseEvent, key: string) {
    const t = e.target as HTMLElement;
    this.act(
      t.closest('[data-branch]')
        ? 'expand'
        : t.closest('[data-slot=tree-checkbox]')
          ? 'check'
          : this.selectable()
            ? 'select'
            : 'expand',
      key,
    );
  }
  protected keydown(e: KeyboardEvent) {
    if (this.disabled()) return;
    const current = this.active();
    if (!current) return;
    const action = this.model().keyAction(current.key, e, this.checkable());
    if (action) {
      e.preventDefault();
      this.act(action.type, action.key);
    }
  }
}
