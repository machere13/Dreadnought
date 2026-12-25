import {
  ChangeDetectionStrategy,
  Directive,
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
  inject,
  PLATFORM_ID,
  effect,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { getToastState, getCountdownRemaining } from '@dreadnought/core';

@Directive()
abstract class Notice {
  readonly type = input<'info' | 'success' | 'warning' | 'error'>('info');
  readonly description = input<string>();
  readonly slotClassNames =
    input<
      Partial<
        Record<
          'icon' | 'content' | 'title' | 'description' | 'action' | 'actions' | 'close',
          string
        >
      >
    >();
}
@Directive()
export abstract class DnAlertBinding extends Notice {
  readonly title = input<string>();
  readonly closable = input(false, { transform: booleanAttribute });
  readonly closeLabel = input('Закрыть сообщение');
  readonly showIcon = input(false, { transform: booleanAttribute });
  readonly closed = output<void>();
  readonly hidden = signal(false);
  close() {
    if (!this.hidden()) {
      this.hidden.set(true);
      this.closed.emit();
    }
  }
}
@Directive()
export abstract class DnToastBinding extends Notice {
  readonly title = input.required<string>();
  readonly closable = input(true, { transform: booleanAttribute });
  readonly closeLabel = input('Закрыть уведомление');
  readonly duration = input(3000);
  readonly open = input<boolean>();
  readonly defaultOpen = input(true, { transform: booleanAttribute });
  readonly openChange = output<boolean>();
  private readonly local = signal<boolean | undefined>(undefined);
  readonly hovered = signal(false);
  readonly focused = signal(false);
  readonly visible = computed(() => this.open() ?? this.local() ?? this.defaultOpen());
  readonly state = computed(() => getToastState({ open: this.visible(), type: this.type() }));
  private requested = false;
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  constructor() {
    super();
    let remaining = 0,
      previousDuration: number | undefined,
      previousOpen: boolean | undefined;
    effect((cleanup) => {
      const visible = this.visible(),
        duration = this.duration();
      if (previousOpen !== visible || previousDuration !== duration) {
        previousOpen = visible;
        previousDuration = duration;
        remaining = getCountdownRemaining(duration, 0);
        if (duration > 2147483647)
          throw RangeError('Toast duration exceeds the browser timer limit.');
        this.requested = false;
      }
      if (!visible) {
        this.hovered.set(false);
        this.focused.set(false);
      }
      if (
        !this.browser ||
        !this.visible() ||
        !this.duration() ||
        this.hovered() ||
        this.focused() ||
        this.requested
      )
        return;
      const start = Date.now(),
        timer = setTimeout(() => this.close(), remaining);
      cleanup(() => {
        clearTimeout(timer);
        remaining = getCountdownRemaining(remaining, Math.max(0, Date.now() - start));
      });
    });
  }
  close() {
    if (this.requested) return;
    this.requested = true;
    if (this.open() === undefined) this.local.set(false);
    this.openChange.emit(false);
  }
  key(event: KeyboardEvent) {
    if (
      this.closable() &&
      !event.defaultPrevented &&
      !event.isComposing &&
      event.key === 'Escape'
    ) {
      event.preventDefault();
      this.close();
    }
  }
  blur(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null))
      this.focused.set(false);
  }
}
@Directive()
export abstract class DnViewportBinding {
  readonly placement = input<
    'top-start' | 'top' | 'top-end' | 'bottom-start' | 'bottom' | 'bottom-end'
  >('top-end');
  readonly label = input('Уведомления');
}
@Component({
  selector: 'dn-alert-view',
  styles: [
    ':host { display: contents; }',
    '[data-slot=action]:empty,[data-slot=actions]:empty,[data-slot=icon]:empty{display:none}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` @let field = model();
    @if (!field.hidden()) {
      <div
        data-ui="alert"
        [class]="classes()?.['root']"
        [attr.data-type]="field.type()"
        [attr.data-variant]="variant()"
        [attr.role]="field.type() === 'warning' || field.type() === 'error' ? 'alert' : 'status'"
      >
        @if (field.showIcon()) {
          <span data-slot="icon" [class]="slot('icon')" aria-hidden="true"
            ><ng-content select="[dnNoticeIcon]"
          /></span>
        }

        @if (field.title()) {
          <div data-slot="title" [class]="slot('title')">{{ field.title() }}</div>
        }
        @if (field.description()) {
          <div data-slot="description" [class]="slot('description')">{{ field.description() }}</div>
        }
        <div data-slot="actions" [class]="slot('actions')"><ng-content /></div>

        @if (field.closable()) {
          <button
            type="button"
            data-slot="close"
            [class]="slot('close')"
            [attr.aria-label]="field.closeLabel()"
            (click)="field.close()"
          >
            <ng-content select="[dnNoticeClose]">×</ng-content>
          </button>
        }
      </div>
    }`,
})
export class DnAlertView {
  readonly model = input.required<DnAlertBinding>();
  readonly classes = input<Record<string, string>>();
  readonly variant = input<string>();
  protected slot(
    name: 'icon' | 'title' | 'description' | 'action' | 'actions' | 'close' | 'content',
  ) {
    return [this.classes()?.[name], this.model().slotClassNames()?.[name]]
      .filter(Boolean)
      .join(' ');
  }
}
@Component({
  selector: 'dn-toast-view',
  styles: [
    ':host { display: contents; }',
    '[data-slot=action]:empty,[data-slot=actions]:empty,[data-slot=icon]:empty{display:none}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` @let field = model();
    @if (field.visible()) {
      <div
        data-ui="toast"
        [class]="classes()?.['root']"
        [attr.data-type]="field.type()"
        [attr.role]="field.state().rootProps.role"
        aria-atomic="true"
        (mouseenter)="field.hovered.set(true)"
        (mouseleave)="field.hovered.set(false)"
        (focusin)="field.focused.set(true)"
        (focusout)="field.blur($event)"
        (keydown)="field.key($event)"
      >
        <span data-slot="icon" [class]="slot('icon')" aria-hidden="true"
          ><ng-content select="[dnNoticeIcon]"
        /></span>
        <div data-slot="content" [class]="slot('content')">
          @if (field.title()) {
            <div data-slot="title" [class]="slot('title')">{{ field.title() }}</div>
          }
          @if (field.description()) {
            <div data-slot="description" [class]="slot('description')">
              {{ field.description() }}
            </div>
          }
          <div data-slot="action" [class]="slot('action')"><ng-content /></div>
        </div>
        @if (field.closable()) {
          <button
            type="button"
            data-slot="close"
            [class]="slot('close')"
            [attr.aria-label]="field.closeLabel()"
            (click)="field.close()"
          >
            <ng-content select="[dnNoticeClose]">×</ng-content>
          </button>
        }
      </div>
    }`,
})
export class DnToastView {
  readonly model = input.required<DnToastBinding>();
  readonly classes = input<Record<string, string>>();

  protected slot(
    name: 'icon' | 'title' | 'description' | 'action' | 'actions' | 'close' | 'content',
  ) {
    return [this.classes()?.[name], this.model().slotClassNames()?.[name]]
      .filter(Boolean)
      .join(' ');
  }
}
@Component({
  selector: 'dn-alert-adapter',
  styles: [':host { display: contents; }'],
  imports: [DnAlertView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <dn-alert-view [model]="this">
    <ng-content select="[dnNoticeIcon]" /><ng-content select="[dnNoticeClose]">×</ng-content>
    <ng-content
  /></dn-alert-view>`,
})
export class DnAlertAdapter extends DnAlertBinding {}
@Component({
  selector: 'dn-toast-adapter',
  styles: [':host { display: contents; }'],
  imports: [DnToastView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <dn-toast-view [model]="this">
    <ng-content select="[dnNoticeIcon]" /><ng-content select="[dnNoticeClose]">×</ng-content>
    <ng-content
  /></dn-toast-view>`,
})
export class DnToastAdapter extends DnToastBinding {}
@Component({
  selector: 'dn-toast-viewport-adapter',
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div
    role="region"
    data-ui="toast-viewport"
    [attr.aria-label]="label()"
    [attr.data-placement]="placement()"
  >
    <ng-content />
  </div>`,
})
export class DnToastViewportAdapter extends DnViewportBinding {}
