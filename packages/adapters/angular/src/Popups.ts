import {
  Component,
  Directive,
  ChangeDetectionStrategy,
  input,
  output,
  viewChild,
  ElementRef,
  afterRenderEffect,
  inject,
  DestroyRef,
  untracked,
  signal,
  computed,
  booleanAttribute,
} from '@angular/core';
import {
  createPopupController,
  menuKeys,
  menuState,
  type NestedMenuEntry,
  type MenuEntry,
} from '@dreadnought/dom';
import type { TooltipPlacement } from '@dreadnought/core';
type Classes = Readonly<Record<string, string>>;
let sequence = 0;
@Directive()
abstract class Popup {
  readonly arrow = input(false, { transform: booleanAttribute });
  readonly label = input.required<string>();
  readonly placement = input<TooltipPlacement>('bottom');
  readonly autoAdjustOverflow = input(true, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly openChange = output<boolean>();
  protected tooltip = false;
  protected delayMs = () => 0;
  protected readonly panelId = 'dn-popup-' + ++sequence;
  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  protected handler?: ReturnType<typeof createPopupController>;
  protected onVisibility(_v: boolean) {}
  protected settings(): {
    open?: boolean | undefined;
    defaultOpen?: boolean;
    closeDelay?: number | undefined;
  } {
    return {};
  }
  constructor() {
    inject(DestroyRef).onDestroy(() => this.handler?.destroy());
    afterRenderEffect(() => {
      const trigger = this.trigger()?.nativeElement;
      if (!trigger) return;
      const panel = this.panel().nativeElement;
      const options = {
        tooltip: this.tooltip,
        placement: this.placement(),
        autoAdjustOverflow: this.autoAdjustOverflow(),
        disabled: this.disabled(),
        delay: this.delayMs(),
        ...this.settings(),
      };
      untracked(() => {
        this.handler ??= createPopupController(
          trigger,
          panel,
          (v) => this.openChange.emit(v),
          (v) => this.onVisibility(v),
        );
        this.handler.update(options);
      });
    });
  }
}
@Directive()
abstract class ControlledPopup extends Popup {
  readonly open = input<boolean>();
  readonly defaultOpen = input(false, { transform: booleanAttribute });
  protected override settings() {
    return { open: this.open(), defaultOpen: this.defaultOpen() };
  }
}
@Directive()
export abstract class DnTooltipBinding extends ControlledPopup {
  readonly describedBy = input<string>();
  readonly description = input.required<string>();
  readonly delay = input<number>(300);

  protected override tooltip = true;
  readonly openDelay = input<number>();
  readonly closeDelay = input<number>();
  protected override delayMs = () => this.openDelay() ?? this.delay();
  protected override settings() {
    return { ...super.settings(), closeDelay: this.closeDelay(), describedBy: this.describedBy() };
  }
}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-tooltip-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<button
      #trigger
      [attr.aria-label]="label()"
      type="button"
      [class]="classes()['trigger']"
      [disabled]="disabled()"
    >
      <ng-content select="[dnTrigger]">{{ label() }}</ng-content>
    </button>
    <div
      #panel
      hidden
      tabindex="-1"
      [id]="panelId"
      [attr.data-popup-arrow]="arrow() ? '' : null"
      [class]="classes()['root']"
      role="tooltip"
    >
      @if (arrow()) {
        <span data-ui="tooltip-arrow" aria-hidden="true"></span>
      }
      {{ description() }}
    </div>`,
})
export class DnTooltipAdapter extends DnTooltipBinding {
  readonly classes = input<Classes>({});
}
@Directive()
export abstract class DnPopoverBinding extends ControlledPopup {}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-popover-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<button
      #trigger
      [attr.aria-label]="label()"
      type="button"
      [class]="classes()['trigger']"
      [disabled]="disabled()"
      aria-haspopup="dialog"
    >
      <ng-content select="[dnTrigger]">{{ label() }}</ng-content>
    </button>
    <div
      #panel
      hidden
      tabindex="-1"
      [id]="panelId"
      [attr.data-popup-arrow]="arrow() ? '' : null"
      [class]="classes()['root']"
      role="dialog"
      [attr.aria-label]="label()"
    >
      @if (arrow()) {
        <span data-ui="popover-arrow" aria-hidden="true"></span>
      }
      <ng-content />
    </div>`,
})
export class DnPopoverAdapter extends DnPopoverBinding {
  readonly classes = input<Classes>({});
}
@Directive()
export abstract class DnPopconfirmBinding extends Popup {
  readonly description = input<string>();
  readonly pendingLabel = input('Выполняется…');
  readonly errorMessage = input('Не удалось выполнить действие. Повторите попытку');
  readonly title = input.required<string>();
  readonly confirmText = input<string>('Подтвердить');
  readonly cancelText = input<string>('Отмена');
  readonly confirmAction = input<() => void | Promise<void>>();
  readonly confirm = output<void>();
  readonly cancel = output<void>();
  protected override onVisibility(v: boolean) {
    this.error.set('');
    super.onVisibility(v);
  }
  protected pending = signal(false);
  protected error = signal('');
  protected async submit() {
    if (this.pending()) return;
    this.pending.set(true);
    try {
      await this.confirmAction()?.();
      this.handler?.close();
      this.confirm.emit();
    } catch {
      this.error.set(this.errorMessage());
    } finally {
      this.pending.set(false);
    }
  }
}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-popconfirm-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<button
      #trigger
      [attr.aria-label]="label()"
      type="button"
      [class]="classes()['trigger']"
      [disabled]="disabled()"
      aria-haspopup="dialog"
    >
      <ng-content select="[dnTrigger]">{{ label() }}</ng-content>
    </button>
    <div
      #panel
      hidden
      tabindex="-1"
      [id]="panelId"
      [attr.data-popup-arrow]="arrow() ? '' : null"
      [class]="classes()['root']"
      role="dialog"
      [attr.aria-label]="label()"
    >
      @if (arrow()) {
        <span data-ui="popover-arrow" aria-hidden="true"></span>
      }
      <strong>{{ title() }}</strong>
      @if (description()) {
        <p>{{ description() }}</p>
      }
      <div role="alert">{{ error() }}</div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button
          type="button"
          [class]="classes()['trigger']"
          [disabled]="pending()"
          (click)="handler?.close(); cancel.emit()"
        >
          {{ cancelText() }}
        </button>
        <button
          type="button"
          [class]="classes()['primary']"
          [disabled]="pending()"
          (click)="submit()"
        >
          {{ pending() ? pendingLabel() : confirmText() }}
        </button>
      </div>
    </div>`,
})
export class DnPopconfirmAdapter extends DnPopconfirmBinding {
  readonly classes = input<Classes>({});
}
@Directive()
export abstract class DnMenuBinding {
  readonly renderIndicator = input<(expanded: boolean, key: string) => string>();
  readonly slotProps = input<{
    item?: { className?: string; title?: string };
    renderSelectionMark?: (selected: boolean) => string;
  }>();
  readonly label = input.required<string>();
  readonly items = input.required<readonly NestedMenuEntry[]>();
  readonly value = input<string>('');
  readonly mode = input<'actions' | 'navigation'>();
  readonly openKeys = input<readonly string[]>();
  readonly defaultOpenKeys = input<readonly string[]>();
  readonly openKeysChange = output<string[]>();
  readonly selectItem = output<string>();
}
@Component({
  styles: [':host {display:contents}'],
  selector: 'dn-menu-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div
    [attr.role]="mode() === 'navigation' ? 'navigation' : 'menu'"
    [attr.aria-label]="label()"
    [class]="classes()['menu']"
    (keydown)="keys($event)"
  >
    @for (item of rows(); track item.value) {
      @if (item.type === 'divider') {
        <div role="separator" data-slot="menu-divider"></div>
      } @else if (item.type === 'group') {
        <div [class]="classes()['groupLabel']">{{ item.ariaLabel ?? item.label }}</div>
      } @else {
        <div role="none" data-slot="menu-entry" [style.paddingInlineStart.px]="item.depth * 16">
          @if (item.group && item.group !== rows()[$index - 1]?.group) {
            <div [class]="classes()['groupLabel']">{{ item.group }}</div>
          }
          @if (item.href !== undefined && !item.nextKeys) {
            <a
              [attr.href]="item.disabled ? null : item.href"
              [attr.target]="item.target"
              [attr.rel]="item.rel"
              [class]="[classes()['item'], slotProps()?.item?.className].join(' ')"
              [attr.title]="slotProps()?.item?.title"
              [attr.role]="item.role"
              [tabIndex]="item.tabIndex"
              [attr.aria-label]="item.ariaLabel"
              [attr.aria-current]="item.current"
              [attr.aria-checked]="item.checked"
              [attr.aria-disabled]="item.disabled"
              [attr.data-menu-key]="item.value"
              [attr.data-menu-parent]="item.parent"
              (click)="choose(item)"
              ><span data-slot="menu-label">{{ item.label }}</span>
              @if (slotProps()?.renderSelectionMark) {
                <span aria-hidden="true">{{
                  slotProps()?.renderSelectionMark?.(value() === item.value)
                }}</span>
              }
            </a>
          } @else {
            <button
              type="button"
              [disabled]="!!item.disabled"
              [attr.aria-expanded]="item.expanded"
              [class]="[classes()['item'], slotProps()?.item?.className].join(' ')"
              [attr.title]="slotProps()?.item?.title"
              [attr.role]="item.role"
              [tabIndex]="item.tabIndex"
              [attr.aria-label]="item.ariaLabel"
              [attr.aria-current]="item.current"
              [attr.aria-checked]="item.checked"
              [attr.aria-disabled]="item.disabled"
              [attr.data-menu-key]="item.value"
              [attr.data-menu-parent]="item.parent"
              (click)="choose(item)"
            >
              <span data-slot="menu-label">{{ item.label }}</span>
              @if (slotProps()?.renderSelectionMark) {
                <span aria-hidden="true">{{
                  slotProps()?.renderSelectionMark?.(value() === item.value)
                }}</span>
              }
              @if (item.nextKeys) {
                <span aria-hidden="true" data-slot="menu-indicator">{{
                  renderIndicator()?.(!!item.expanded, item.value) ?? (item.expanded ? '▾' : '▸')
                }}</span>
              }
            </button>
          }
        </div>
      }
    }
  </div>`,
})
export class DnMenuAdapter extends DnMenuBinding {
  readonly classes = input<Classes>({});
  protected keys = menuKeys;
  private internal = signal<readonly string[] | undefined>(undefined);
  protected rows = computed(() =>
    menuState(
      this.items(),
      this.openKeys() ?? this.internal() ?? this.defaultOpenKeys() ?? [],
      this.value(),
      this.mode(),
    ),
  );
  protected choose(item: ReturnType<typeof menuState>[number]) {
    if (item.disabled) return;
    if (!item.nextKeys) return this.selectItem.emit(item.value);
    if (this.openKeys() === undefined) this.internal.set(item.nextKeys);
    this.openKeysChange.emit(item.nextKeys);
  }
}
@Directive()
export abstract class DnDropdownBinding extends ControlledPopup {
  readonly menuProps = input<{ className?: string; label?: string; title?: string }>();
  readonly initialFocus = input<'first' | 'selected'>('selected');
  readonly items = input.required<readonly MenuEntry[]>();
  readonly value = input<string>('');
  readonly selectItem = output<string>();
  protected keys = menuKeys;
  protected first = computed(
    () =>
      (this.initialFocus() === 'selected'
        ? this.items().find((i) => !i.disabled && i.value === this.value())
        : undefined) ?? this.items().find((i) => !i.disabled),
  );
  protected choose(v: string) {
    this.handler?.close();
    this.selectItem.emit(v);
  }
}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-dropdown-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<button
      #trigger
      [attr.aria-label]="label()"
      type="button"
      [class]="classes()['trigger']"
      [disabled]="disabled()"
      aria-haspopup="dialog"
    >
      <ng-content select="[dnTrigger]">{{ label() }}</ng-content>
    </button>
    <div
      #panel
      hidden
      tabindex="-1"
      [id]="panelId"
      [attr.data-popup-arrow]="arrow() ? '' : null"
      [class]="classes()['root']"
      role="dialog"
      [attr.aria-label]="label()"
    >
      @if (arrow()) {
        <span data-ui="popover-arrow" aria-hidden="true"></span>
      }
      <div
        role="menu"
        [attr.aria-label]="menuProps()?.label ?? label()"
        [attr.title]="menuProps()?.title"
        [class]="[classes()['menu'], menuProps()?.className].join(' ')"
        (keydown)="keys($event)"
      >
        @for (item of items(); track item.value) {
          <div role="none" data-slot="menu-entry">
            @if (item.group && item.group !== items()[$index - 1]?.group) {
              <div [class]="classes()['groupLabel']">{{ item.group }}</div>
            }
            <button
              type="button"
              role="menuitem"
              [class]="classes()['item']"
              [tabIndex]="first() === item ? 0 : -1"
              [disabled]="!!item.disabled"
              [attr.aria-disabled]="!!item.disabled"
              [attr.aria-current]="item.value === value() ? 'page' : null"
              (click)="choose(item.value)"
            >
              {{ item.label }}
            </button>
          </div>
        }
      </div>
    </div>`,
})
export class DnDropdownAdapter extends DnDropdownBinding {
  readonly classes = input<Classes>({});
}
