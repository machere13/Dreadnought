import { DnIcon } from './Icon';
import { tokenizeCode, mergeSlotClasses } from '@dreadnought/ui';
import { computed, input, Component, ChangeDetectionStrategy } from '@angular/core';
import {
  avatarPresentation,
  badgePresentation,
  markPresentation,
  codeBlockPresentation,
} from '@dreadnought/ui';
import { DnAvatarBinding, DnAvatarAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-avatar',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnAvatarAdapter],
  template: `<dn-avatar-adapter
    [classes]="styles"
    [name]="name()"
    [fallback]="fallback()"
    [src]="src()"
    [decorative]="decorative()"
    [shape]="shape()"
    [size]="size()"
    [tone]="tone()"
  ></dn-avatar-adapter>`,
})
export class DnAvatar extends DnAvatarBinding {
  protected readonly styles = avatarPresentation;
}
import { DnAvatarGroupBinding, DnAvatarGroupAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-avatar-group',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnAvatarGroupAdapter],
  template: `<dn-avatar-group-adapter
    [classes]="styles"
    [items]="items()"
    [maxCount]="maxCount()"
    [size]="size()"
    [label]="label()"
  ></dn-avatar-group-adapter>`,
})
export class DnAvatarGroup extends DnAvatarGroupBinding {
  protected readonly styles = avatarPresentation;
}
import { DnBadgeBinding, DnBadgeAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-badge',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnBadgeAdapter],
  template: `<dn-badge-adapter
    [classes]="styles"
    [label]="label()"
    [count]="count()"
    [max]="max()"
    [showZero]="showZero()"
    [overlay]="overlay()"
    [icon]="icon()"
    [target]="target()"
    [iconPosition]="iconPosition()"
    [appearance]="appearance()"
    [status]="status()"
    ><ng-content
  /></dn-badge-adapter>`,
})
export class DnBadge extends DnBadgeBinding {
  protected readonly styles = badgePresentation;
}
import { DnMarkBinding, DnMarkAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-mark',
  host: { '[style.--dreadnought-mark-color]': 'color() || null' },
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnMarkAdapter],
  template: `<dn-mark-adapter
    [classes]="styles"
    [text]="text()"
    [query]="query()"
    [shape]="shape()"
  ></dn-mark-adapter>`,
})
export class DnMark extends DnMarkBinding {
  readonly color = input<string>();
  protected readonly styles = markPresentation;
}
import { DnCodeBlockBinding, DnCodeBlockAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-code-block',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnCodeBlockAdapter, DnIcon],
  template: `<ng-template #glyph let-state
      ><dn-icon [name]="state === 'copy' ? 'copy' : state === 'copied' ? 'check' : 'warning'"
    /></ng-template>
    <ng-template #snippet>
      @for (part of tokens(); track $index) {
        @if (part.token) {
          <span [attr.data-token]="part.token">{{ part.text }}</span>
        } @else {
          <ng-container>{{ part.text }}</ng-container>
        }
      }
    </ng-template>
    <dn-code-block-adapter
      [iconTemplate]="glyph"
      [codeTemplate]="snippet"
      [classes]="styles()"
      [code]="code()"
      [language]="language()"
      [copyable]="copyable()"
      [copyLabels]="copyLabels()"
      [copyIcons]="copyIcons()"
      (copied)="copied.emit($event)"
      (copyError)="copyError.emit($event)"
      (copyResult)="copyResult.emit($event)"
    ></dn-code-block-adapter>`,
})
export class DnCodeBlock extends DnCodeBlockBinding {
  protected readonly tokens = computed(() => tokenizeCode(this.code(), this.language()));
  readonly slotClassNames = input<Partial<Record<keyof typeof codeBlockPresentation, string>>>();
  protected readonly styles = computed(() =>
    mergeSlotClasses(codeBlockPresentation, this.slotClassNames()),
  );
}
