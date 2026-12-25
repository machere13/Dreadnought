import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  booleanAttribute,
  input,
  computed,
} from '@angular/core';
import { getEmptyState, getSkeletonState, getProgressState } from '@dreadnought/core';
@Directive()
export abstract class DnEmptyBinding {
  readonly title = input<string>();
  readonly description = input<string>();
  readonly announce = input(false, { transform: booleanAttribute });
  readonly reason = input<'empty' | 'no-results'>('empty');
  readonly state = computed(() =>
    getEmptyState({ announce: this.announce(), reason: this.reason() }),
  );
}
@Component({
  selector: 'dn-empty-view',
  styles: ['[data-slot=icon]:empty,[data-slot=action]:empty{display:none}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` @let field = model();
    @let state = field.state();
    <div data-ui="empty" [class]="rootClass()" [attr.data-reason]="state.reason">
      <div aria-hidden="true" data-slot="icon"><ng-content select="[dnEmptyIcon]" /></div>
      <div data-slot="message" [attr.role]="state.messageProps.role">
        <div data-slot="title">
          {{ field.title() ?? (state.reason === 'empty' ? 'Нет данных' : 'Ничего не найдено') }}
        </div>
        @if (field.description()) {
          <div data-slot="description">{{ field.description() }}</div>
        }
      </div>
      <div data-slot="action"><ng-content /></div>
    </div>`,
})
export class DnEmptyView {
  readonly model = input.required<DnEmptyBinding>();
  readonly rootClass = input('');
}
@Directive()
export abstract class DnSkeletonBinding {
  readonly variant = input<'text' | 'block' | 'circle'>('text');
  readonly count = input(1);
  readonly width = input<string | number>();
  readonly height = input<string | number>();
  readonly label = input<string>();
  readonly state = computed(() =>
    getSkeletonState({ variant: this.variant(), count: this.count() }),
  );
  readonly shapes = computed(() => Array.from({ length: this.state().count }, (_, i) => i));
}
@Component({
  selector: 'dn-skeleton-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` @let field = model();
    <div data-ui="skeleton" [class]="rootClass()" [attr.data-variant]="field.state().variant">
      @if (field.label()) {
        <div data-slot="label" role="status">{{ field.label() }}</div>
      }
      @for (shape of field.shapes(); track shape) {
        <div
          data-slot="shape"
          aria-hidden="true"
          [style.inline-size]="dimension(field.width())"
          [style.block-size]="dimension(field.height())"
        ></div>
      }
    </div>`,
})
export class DnSkeletonView {
  readonly model = input.required<DnSkeletonBinding>();
  readonly rootClass = input('');
  protected dimension(value?: string | number) {
    return typeof value === 'number' ? value + 'px' : value;
  }
}
@Directive()
export abstract class DnProgressBinding {
  readonly value = input(0);
  readonly max = input(100);
  readonly label = input<string>();
  readonly showPercent = input(true, { transform: booleanAttribute });
  readonly slotClassNames = input<Partial<Record<'track' | 'fill' | 'label', string>>>();
  readonly state = computed(() => getProgressState({ value: this.value(), max: this.max() }));
  readonly caption = computed(() => {
    const state = this.state(),
      rounded = Math.round(state.percent);
    return rounded === 0 && state.value > 0
      ? '<1%'
      : rounded === 100 && !state.complete
        ? '>99%'
        : rounded + '%';
  });
}
@Component({
  selector: 'dn-progress-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` @let field = model();
    @let state = field.state();
    <div
      data-ui="progress"
      role="progressbar"
      [class]="classes()?.root"
      [attr.data-status]="status()"
      [attr.aria-label]="field.label()"
      aria-valuemin="0"
      [attr.aria-valuemax]="state.max"
      [attr.aria-valuenow]="state.value"
    >
      <div data-slot="track" aria-hidden="true" [class]="slot('track')">
        <div data-slot="fill" [class]="slot('fill')" [style.width.%]="state.percent"></div>
      </div>
      @if (field.showPercent()) {
        <span data-slot="label" [class]="slot('label')">{{ field.caption() }}</span>
      }
    </div>`,
})
export class DnProgressView {
  readonly model = input.required<DnProgressBinding>();
  readonly classes = input<Record<'root' | 'label' | 'fill' | 'track', string>>();
  readonly status = input<string>();
  protected slot(name: 'track' | 'fill' | 'label') {
    return [this.classes()?.[name], this.model().slotClassNames()?.[name]]
      .filter(Boolean)
      .join(' ');
  }
}
@Component({
  selector: 'dn-empty-adapter',
  imports: [DnEmptyView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
    '<dn-empty-view [model]="this" ><ng-content select="[dnEmptyIcon]"/><ng-content/></dn-empty-view>',
})
export class DnEmptyAdapter extends DnEmptyBinding {}
@Component({
  selector: 'dn-skeleton-adapter',
  imports: [DnSkeletonView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-skeleton-view [model]="this" ></dn-skeleton-view>',
})
export class DnSkeletonAdapter extends DnSkeletonBinding {}
@Component({
  selector: 'dn-progress-adapter',
  imports: [DnProgressView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-progress-view [model]="this" ></dn-progress-view>',
})
export class DnProgressAdapter extends DnProgressBinding {}
