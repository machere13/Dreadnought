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
import { bindTrigger, menuKeys, type MenuEntry } from '@dreadnought/dom';
import type { TooltipPlacement } from '@dreadnought/core';
type Classes = Readonly<Record<string, string>>;
let sequence = 0;
@Directive()
abstract class Popup {
  readonly label = input.required<string>();
  readonly placement = input<TooltipPlacement>('bottom');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly openChange = output<boolean>();
  protected tooltip = false;
  protected delayMs = () => 0;
  protected readonly panelId = 'dn-popup-' + ++sequence;
  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  protected handler?: ReturnType<typeof bindTrigger>;
  protected onVisibility(v: boolean) {
    this.openChange.emit(v);
  }
  constructor() {
    afterRenderEffect((clean) => {
      if (!this.trigger() || this.disabled()) return;
      this.handler = bindTrigger(this.trigger()!.nativeElement, this.panel().nativeElement, {
        tooltip: this.tooltip,
        placement: this.placement(),
        delay: this.delayMs(),
        onOpen: (v) => this.onVisibility(v),
      });
      clean(this.handler.destroy);
    });
  }
}
@Directive()
export abstract class DnTooltipBinding extends Popup {
  readonly description = input.required<string>();
  readonly delay = input<number>(300);

  protected override tooltip = true;
  protected override delayMs = () => this.delay();
}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-tooltip-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<button #trigger type="button" [class]="classes()['trigger']" [disabled]="disabled()">
      {{ label() }}
    </button>
    <div #panel hidden tabindex="-1" [id]="panelId" [class]="classes()['root']" role="tooltip">
      {{ description() }}
    </div>`,
})
export class DnTooltipAdapter extends DnTooltipBinding {
  readonly classes = input<Classes>({});
}
@Directive()
export abstract class DnPopoverBinding extends Popup {}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-popover-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<button
      #trigger
      type="button"
      [class]="classes()['trigger']"
      [disabled]="disabled()"
      aria-haspopup="dialog"
    >
      {{ label() }}
    </button>
    <div
      #panel
      hidden
      tabindex="-1"
      [id]="panelId"
      [class]="classes()['root']"
      role="dialog"
      [attr.aria-label]="label()"
    >
      <ng-content />
    </div>`,
})
export class DnPopoverAdapter extends DnPopoverBinding {
  readonly classes = input<Classes>({});
}
@Directive()
export abstract class DnPopconfirmBinding extends Popup {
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
      this.error.set('Не удалось выполнить действие. Повторите попытку');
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
      type="button"
      [class]="classes()['trigger']"
      [disabled]="disabled()"
      aria-haspopup="dialog"
    >
      {{ label() }}
    </button>
    <div
      #panel
      hidden
      tabindex="-1"
      [id]="panelId"
      [class]="classes()['root']"
      role="dialog"
      [attr.aria-label]="label()"
    >
      <strong>{{ title() }}</strong>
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
          {{ confirmText() }}
        </button>
      </div>
    </div>`,
})
export class DnPopconfirmAdapter extends DnPopconfirmBinding {
  readonly classes = input<Classes>({});
}
@Directive()
export abstract class DnMenuBinding {
  readonly label = input.required<string>();
  readonly items = input.required<readonly MenuEntry[]>();
  readonly value = input<string>('');
  readonly selectItem = output<string>();
  protected keys = menuKeys;
  protected first = computed(
    () =>
      this.items().find((i) => !i.disabled && i.value === this.value()) ??
      this.items().find((i) => !i.disabled),
  );
  protected choose(v: string) {
    this.selectItem.emit(v);
  }
}
@Component({
  styles: [':host { display: contents; }'],
  selector: 'dn-menu-adapter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div
    role="menu"
    [attr.aria-label]="label()"
    [class]="classes()['menu']"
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
  </div>`,
})
export class DnMenuAdapter extends DnMenuBinding {
  readonly classes = input<Classes>({});
}
@Directive()
export abstract class DnDropdownBinding extends Popup {
  readonly items = input.required<readonly MenuEntry[]>();
  readonly value = input<string>('');
  readonly selectItem = output<string>();
  protected keys = menuKeys;
  protected first = computed(
    () =>
      this.items().find((i) => !i.disabled && i.value === this.value()) ??
      this.items().find((i) => !i.disabled),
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
      type="button"
      [class]="classes()['trigger']"
      [disabled]="disabled()"
      aria-haspopup="dialog"
    >
      {{ label() }}
    </button>
    <div
      #panel
      hidden
      tabindex="-1"
      [id]="panelId"
      [class]="classes()['root']"
      role="dialog"
      [attr.aria-label]="label()"
    >
      <div
        role="menu"
        [attr.aria-label]="label()"
        [class]="classes()['menu']"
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
