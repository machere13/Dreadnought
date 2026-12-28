import {
  Component,
  viewChild,
  ElementRef,
  afterRenderEffect,
  Directive,
  output,
  input,
  computed,
  signal,
  booleanAttribute,
  ChangeDetectionStrategy,
  TemplateRef,
  DestroyRef,
  inject,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { getAvatarState, getAvatarGroupState } from '@dreadnought/core';
import { bindTrigger, type AvatarMember, markParts, badgeText, copyCode } from '@dreadnought/dom';
type Classes = Readonly<Record<string, string>>;
@Directive()
export abstract class DnAvatarBinding {
  readonly fallback = input<string>();
  readonly name = input.required<string>();
  readonly src = input<string>();
  readonly decorative = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly shape = input<'circle' | 'square'>('circle');
  readonly size = input<'compact' | 'default' | 'large'>('default');
  readonly tone = input<string>();
}
@Component({
  selector: 'dn-avatar-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `<span
    [class]="classes()?.root"
    data-ui="avatar"
    [attr.data-tone]="tone()"
    [attr.data-size]="size()"
    [attr.data-shape]="shape()"
    [attr.aria-hidden]="decorative() || null"
    [attr.role]="decorative() ? null : 'img'"
    [attr.aria-label]="state().rootProps['aria-label']"
  >
    @if (src() && failed() !== src()) {
      <img [src]="src()" alt="" (error)="failed.set(src())" />
    } @else {
      {{ fallback() ?? state().initials }}
    }
  </span>`,
})
export class DnAvatarAdapter extends DnAvatarBinding {
  readonly classes = input<Classes>();
  readonly failed = signal<string | undefined>(undefined);
  readonly state = computed(() =>
    getAvatarState({ name: this.name(), decorative: this.decorative() }),
  );
}
let avatarPopupId = 0;
@Directive()
export abstract class DnAvatarGroupBinding {
  readonly items = input.required<readonly AvatarMember[]>();
  readonly maxCount = input<number>(3);
  readonly size = input<'compact' | 'default' | 'large'>('default');
  readonly label = input<string>('Участники');
}
@Component({
  selector: 'dn-avatar-group-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnAvatarAdapter],
  template: `@if (items().length) {
    <div role="group" data-ui="avatar-group" [attr.aria-label]="label()" [class]="classes()?.group">
      @for (member of state().visible; track member.id) {
        <dn-avatar-adapter
          [classes]="classes()"
          [size]="size()"
          [name]="member.name"
          [src]="member.src"
        />
      }
      @if (state().overflow.length) {
        <button
          #trigger
          type="button"
          [class]="classes()?.more"
          [attr.data-avatar-size]="size()"
          aria-haspopup="dialog"
          aria-expanded="false"
          [attr.aria-controls]="id"
          [attr.aria-label]="label() + ', показать ещё ' + state().overflow.length"
        >
          +{{ state().overflow.length }}
        </button>
        <div
          #panel
          [id]="id"
          hidden
          tabindex="-1"
          role="dialog"
          [attr.aria-label]="label()"
          [class]="classes()?.popup"
        >
          <ul data-slot="members">
            @for (member of state().overflow; track member.id) {
              <li>
                <dn-avatar-adapter
                  [classes]="classes()"
                  size="compact"
                  [decorative]="true"
                  [name]="member.name"
                  [src]="member.src"
                /><span>{{ member.name }}</span>
              </li>
            }
          </ul>
        </div>
      }
    </div>
  }`,
})
export class DnAvatarGroupAdapter extends DnAvatarGroupBinding {
  readonly classes = input<Classes>();
  protected readonly id = 'dn-avatars-' + ++avatarPopupId;
  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  constructor() {
    super();
    afterRenderEffect((cleanup) => {
      const button = this.trigger()?.nativeElement,
        popup = this.panel()?.nativeElement;
      if (!button || !popup) return;
      const binding = bindTrigger(button, popup, {
        tooltip: false,
        delay: 0,
        placement: 'bottom',
        onOpen: () => {},
      });
      cleanup(() => binding.destroy());
    });
  }
  readonly state = computed(() => getAvatarGroupState(this.items(), this.maxCount()));
}
@Directive()
export abstract class DnBadgeBinding {
  readonly icon = input<string>();
  readonly target = input<string>();
  readonly iconPosition = input<'start' | 'end'>('start');
  readonly label = input<string>('');
  readonly count = input<number>();
  readonly max = input<number>(99);
  readonly showZero = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly overlay = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly appearance = input<'outline' | 'solid' | 'ghosted'>('solid');
  readonly status = input<string>();
}
@Component({
  selector: 'dn-badge-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `@let over = overlay() || target() !== undefined;
    @if (over || text() || icon() || count() === undefined) {
      <span
        data-ui="badge"
        [attr.data-phase]="status()"
        [style.display]="over && !text() && !icon() ? 'contents' : null"
        [attr.data-mode]="over ? 'overlay' : 'standalone'"
        [class]="
          over && !text() && !icon()
            ? ''
            : (classes()?.root ?? '') + ' ' + (classes()?.appearances?.[appearance()] ?? '')
        "
      >
        @if (!over && icon() && iconPosition() === 'start') {
          <span data-slot="icon" aria-hidden="true">{{ icon() }}</span>
        }
        @if (over || !text()) {
          <span
            [attr.data-slot]="over ? 'target' : null"
            [style.display]="over && !text() && !icon() ? 'inline' : null"
            ><ng-content>{{ target() }}</ng-content></span
          >
        }
        @if (over) {
          @if (text() || icon()) {
            <span data-slot="badge" aria-hidden="true">
              @if (icon() && iconPosition() === 'start') {
                <span data-slot="icon" aria-hidden="true">{{ icon() }}</span>
              }
              <span data-slot="label">{{ text() }}</span>
              @if (icon() && iconPosition() === 'end') {
                <span data-slot="icon" aria-hidden="true">{{ icon() }}</span>
              }
            </span>
          }
        } @else {
          @if (text()) {
            <span data-slot="label">{{ text() }}</span>
          }
          @if (icon() && iconPosition() === 'end') {
            <span data-slot="icon" aria-hidden="true">{{ icon() }}</span>
          }
        }
      </span>
    }`,
})
export class DnBadgeAdapter extends DnBadgeBinding {
  readonly classes = input<{ root: string; appearances: Record<string, string> }>();
  readonly text = computed(() =>
    badgeText(this.label(), this.count(), this.max(), this.showZero()),
  );
}
@Directive()
export abstract class DnMarkBinding {
  readonly text = input<string>();
  readonly query = input<string>();
  readonly shape = input<'circle' | 'square'>('circle');
}
@Component({
  selector: 'dn-mark-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `@if (text() === undefined) {
      <span
        [class]="classes()?.root"
        data-ui="mark"
        [attr.data-shape]="shape()"
        aria-hidden="true"
      ></span>
    } @else {
      <span>
        @for (part of parts(); track $index) {
          @if ($odd) {
            <mark>{{ part }}</mark>
          } @else {
            <ng-container>{{ part }}</ng-container>
          }
        }
      </span>
    }`,
})
export class DnMarkAdapter extends DnMarkBinding {
  readonly classes = input<Classes>();
  readonly parts = computed(() => markParts(this.text() ?? '', this.query()));
}
@Directive()
export abstract class DnCodeBlockBinding {
  readonly copyIcons = input<Partial<Record<'copy' | 'copied' | 'error', string>>>();
  readonly code = input.required<string>();
  readonly language = input<string>();
  readonly copyable = input<boolean, unknown>(true, { transform: booleanAttribute });
  readonly copyLabels = input<{ copy: string; copied: string; error: string }>();
  readonly copied = output<string>();
  readonly copyError = output<unknown>();
  readonly copyResult = output<boolean>();
}
@Component({
  selector: 'dn-code-block-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  template: `<div [class]="classes()?.root" data-ui="code-block">
    @if (language() || copyable()) {
      <div [class]="classes()?.header">
        {{ language() }}
        @if (copyable()) {
          <button
            type="button"
            aria-live="polite"
            [disabled]="pending()"
            [attr.aria-busy]="pending() || null"
            [attr.aria-label]="hasIcon() ? label() : null"
            [class]="
              (classes()?.copyButton ?? '') +
              ' ' +
              (result() === null ? '' : result() ? classes()?.copied : classes()?.error)
            "
            (click)="copy()"
          >
            @if (hasIcon()) {
              <span aria-hidden="true" data-slot="copy-icon">
                @if (copyIcons()?.[status()] != null) {
                  {{ copyIcons()?.[status()] }}
                } @else {
                  <ng-container
                    [ngTemplateOutlet]="iconTemplate() ?? null"
                    [ngTemplateOutletContext]="{ $implicit: status() }"
                  />
                }
              </span>
            } @else {
              {{ label() }}
            }
          </button>
        }
      </div>
    }
    <pre
      [class]="classes()?.pre"
    ><code [class]="classes()?.code">@if(codeTemplate();as tpl){<ng-container [ngTemplateOutlet]="tpl"/>}@else {<ng-container>{{code()}}</ng-container>}</code></pre>
  </div>`,
})
export class DnCodeBlockAdapter extends DnCodeBlockBinding {
  readonly classes = input<Classes>();
  readonly codeTemplate = input<TemplateRef<unknown>>();
  readonly iconTemplate = input<TemplateRef<{ $implicit: string }>>();
  readonly status = computed(() =>
    this.result() === null ? 'copy' : this.result() ? 'copied' : 'error',
  );
  readonly hasIcon = computed(
    () => this.copyIcons()?.[this.status()] != null || !!this.iconTemplate(),
  );
  readonly label = computed(
    () =>
      this.copyLabels()?.[this.status()] ??
      { copy: 'Copy', copied: 'Copied', error: 'Copy failed' }[this.status()],
  );
  readonly result = signal<boolean | null>(null);
  readonly pending = signal(false);
  private cancel?: () => void;
  constructor() {
    super();
    inject(DestroyRef).onDestroy(() => this.cancel?.());
  }
  ngOnChanges() {
    this.cancel?.();
    this.result.set(null);
    this.pending.set(false);
  }
  copy() {
    if (this.pending()) return;
    this.pending.set(true);
    this.result.set(null);
    this.cancel?.();
    const code = this.code();
    this.cancel = copyCode(code, (ok, error) => {
      this.pending.set(false);
      this.result.set(ok);
      if (ok === null) return;
      if (ok) this.copied.emit(code);
      else this.copyError.emit(error);
      this.copyResult.emit(ok);
    });
  }
}
