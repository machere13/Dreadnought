import {
  Component,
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
  readonly items = input.required<readonly NavigationItem[]>();
  readonly multiple = input(false, { transform: booleanAttribute });
  readonly expanded = input<readonly string[]>();
  readonly expandedChange = output<string[]>();
}
@Component({
  selector: 'dn-accordion-adapter',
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
            {{ i.label }}<span aria-hidden="true" [class]="c.indicator">⌄</span>
          </button>
        </h3>
        <div
          role="region"
          [id]="key + '-panel'"
          [attr.aria-labelledby]="key"
          [class]="c.panel"
          [hidden]="!open"
        >
          {{ i.description }}
        </div>
      </div>
    }
  </div>`,
})
export class DnAccordionAdapter extends DnAccordionBinding {
  readonly classes = input<Classes>({});
  protected get c() {
    return this.classes();
  }
  protected id = 'dn-accordion-' + ++instance;
  private local = signal<string[]>([]);
  protected opened = computed(() => this.expanded() ?? this.local());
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
  readonly label = input.required<string>();
  readonly items = input.required<readonly NavigationItem[]>();
  readonly value = input<string>();
  readonly valueChange = output<string>();
}
@Component({
  selector: 'dn-tabs-adapter',
  styles: [':host {display:contents} [data-optional]:empty{display:none}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div #root [class]="c.root">
    <div [class]="c.listContainer">
      <div role="tablist" [class]="c.list" [attr.aria-label]="label()" data-navigation>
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
        {{ item.description }}<ng-content />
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
    const next = navigateItems(e, this.items(), v);
    if (next !== undefined) this.select(next);
  }
}
@Directive()
export abstract class DnStepsBinding {
  readonly label = input.required<string>();
  readonly items = input.required<readonly NavigationItem[]>();
  readonly current = input<number>(1);
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly currentChange = output<number>();
}
@Component({
  selector: 'dn-steps-adapter',
  styles: [':host {display:contents} [data-optional]:empty{display:none}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ol
    [class]="c.root"
    [attr.aria-label]="label()"
    [attr.data-orientation]="vertical() ? 'vertical' : 'horizontal'"
  >
    @for (i of items(); track i.value) {
      @let s = state()[$index]!;
      <li data-slot="item" [attr.data-status]="s.status">
        <button
          type="button"
          data-slot="step"
          [attr.aria-current]="s.status === 'current' ? 'step' : null"
          [disabled]="!s.canActivate"
          (click)="currentChange.emit(s.number)"
        >
          <span data-slot="number">{{ i.error ? '!' : s.number }}</span
          ><span data-slot="content"
            ><span data-slot="title">{{ i.label }}</span>
            @if (i.description || i.error) {
              <span data-slot="description"
                >{{ i.error ? 'Ошибка. ' : '' }}{{ i.description }}</span
              >
            }
          </span>
        </button>
      </li>
    }
  </ol>`,
})
export class DnStepsAdapter extends DnStepsBinding {
  readonly classes = input<Classes>({});
  protected get c() {
    return this.classes();
  }
  protected state = computed(() => getStepsState({ items: this.items(), current: this.current() }));
}
@Directive()
export abstract class DnTreeBinding {
  readonly label = input.required<string>();
  readonly items = input.required<readonly NavigationItem[]>();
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
  styles: [':host {display:contents} [data-optional]:empty{display:none}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ul
    #root
    role="tree"
    tabindex="0"
    [class]="c.root"
    [attr.aria-label]="label()"
    [attr.aria-activedescendant]="active() ? id + '-' + model().rows.indexOf(active()!) : null"
    (keydown)="keydown($event)"
  >
    @for (r of model().rows; track r.key) {
      @let state = model().state(r.key);
      <li
        role="treeitem"
        [id]="id + '-' + $index"
        [class]="c.item"
        [attr.aria-level]="r.depth + 1"
        [attr.aria-disabled]="!!r.record.disabled"
        [attr.aria-selected]="(value() ?? selected()) === r.key"
        [attr.aria-expanded]="r.expandable ? r.expanded : null"
        [attr.aria-checked]="checkable() ? state : null"
        [attr.data-active]="r === active()"
        [style.margin-inline-start.em]="r.depth"
      >
        <div data-slot="content" [class]="c.content" (click)="!r.record.disabled && click($event, r.key)">
          @if (r.expandable) {
            <span [class]="c.indicator" data-branch aria-hidden="true"><span>⌄</span></span>
          }
          @if (checkable()) {
            <span data-slot="tree-checkbox" aria-hidden="true"
              ><input
                type="checkbox"
                tabindex="-1"
                style="pointer-events:none;accent-color:currentColor"
                [disabled]="!!r.record.disabled"
                [checked]="state === 'true'"
                [indeterminate]="state === 'mixed'"
            /></span>
          }
          {{ r.record.label }}
        </div>
      </li>
    }
  </ul>`,
})
export class DnTreeAdapter extends DnTreeBinding {
  readonly classes = input<Classes>({});
  protected get c() {
    return this.classes();
  }
  protected id = 'dn-tree-' + ++instance;
  private root = viewChild.required<ElementRef<HTMLElement>>('root');
  private focused = signal<string | undefined>(undefined);
  protected selected = signal<string | undefined>(undefined);
  private open = signal<string[]>([]);
  private ticks = signal<string[]>([]);
  protected model = computed(() =>
    treeModel(this.items(), this.expanded() ?? this.open(), this.checked() ?? this.ticks()),
  );
  protected active = computed(
    () => this.model().enabled.find((r) => r.key === this.focused()) ?? this.model().enabled[0],
  );
  protected act(type: string, key: string) {
    this.focused.set(key);
    if (type === 'select') {
      this.selected.set(key);
      this.valueChange.emit(key);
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
          : 'select',
      key,
    );
  }
  protected keydown(e: KeyboardEvent) {
    const current = this.active();
    if (!current) return;
    const action = this.model().keyAction(current.key, e, this.checkable());
    if (action) {
      e.preventDefault();
      this.act(action.type, action.key);
    }
  }
}
