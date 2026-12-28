import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  Directive,
  input,
  computed,
  booleanAttribute,
  ChangeDetectionStrategy,
  TemplateRef,
} from '@angular/core';
import { getDescriptionsLayout, getStatisticState, getTimelineItems } from '@dreadnought/core';
import {
  displayList,
  deltaTone,
  type DisplayRow,
  type DetailRow,
  type Delta,
  type DisplayEvent,
} from '@dreadnought/dom';
type Classes = Readonly<Record<string, string>>;
@Directive()
export abstract class DnListBinding {
  readonly size = input<'default' | 'compact'>();
  readonly getKey = input<(item: DisplayRow, index: number) => string | number>();
  readonly getGroup = input<(item: DisplayRow, index: number) => string | undefined>();
  readonly descriptionTemplate = input<TemplateRef<{ $implicit: DisplayRow; index: number }>>();
  readonly emptyTemplate = input<TemplateRef<unknown>>();
  readonly loadingTemplate = input<TemplateRef<unknown>>();
  readonly items = input.required<readonly DisplayRow[]>();
  readonly loading = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly label = input<string>();
  readonly bordered = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly compact = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly emptyText = input<string>('Нет элементов');
  readonly loadingText = input<string>('Загрузка…');
  readonly itemTemplate = input<TemplateRef<{ $implicit: DisplayRow; index: number }>>();
  readonly actionsTemplate = input<TemplateRef<{ $implicit: DisplayRow; index: number }>>();
}
@Component({
  selector: 'dn-list-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  template: `<div
    data-ui="list"
    [class]="classes()?.root"
    [attr.data-bordered]="bordered() || null"
    [attr.data-size]="size() ?? (compact() ? 'compact' : 'default')"
    [attr.role]="grouped() && label() ? 'group' : null"
    [attr.aria-label]="grouped() ? label() : null"
  >
    @if (state().empty || loading()) {
      <div role="status" data-slot="status">
        @if (loading() ? loadingTemplate() : emptyTemplate(); as template) {
          <ng-container [ngTemplateOutlet]="template" />
        } @else {
          {{ loading() ? loadingText() : emptyText() }}
        }
      </div>
    }
    @for (group of state().groups; track group[0]) {
      <div data-slot="group">
        @if (group[0]) {
          <div data-slot="group-label">{{ group[0] }}</div>
        }
        <ul
          role="list"
          [attr.aria-busy]="loading() || null"
          data-slot="items"
          [attr.aria-label]="group[0] || label()"
        >
          @for (row of group[1]; track row.key) {
            <li data-slot="item">
              <div data-slot="content">
                <div data-slot="label">
                  @if (itemTemplate()) {
                    <ng-container
                      [ngTemplateOutlet]="itemTemplate() ?? null"
                      [ngTemplateOutletContext]="{ $implicit: row.item, index: row.index }"
                    />
                  } @else {
                    {{ row.item.label }}
                  }
                </div>
                @if (descriptionTemplate(); as description) {
                  <div data-slot="description">
                    <ng-container
                      [ngTemplateOutlet]="description"
                      [ngTemplateOutletContext]="{ $implicit: row.item, index: row.index }"
                    />
                  </div>
                } @else if (row.item.description) {
                  <div data-slot="description">{{ row.item.description }}</div>
                }
              </div>
              @if (actionsTemplate()) {
                <div data-slot="actions">
                  <ng-container
                    [ngTemplateOutlet]="actionsTemplate() ?? null"
                    [ngTemplateOutletContext]="{ $implicit: row.item, index: row.index }"
                  />
                </div>
              }
            </li>
          }
        </ul>
      </div>
    }
  </div>`,
})
export class DnListAdapter extends DnListBinding {
  protected readonly grouped = computed(
    () => this.state().groups.length !== 1 || this.state().groups[0][0] !== undefined,
  );
  readonly classes = input<Classes>();
  readonly state = computed(() =>
    displayList(this.items(), this.loading(), this.getKey(), this.getGroup()),
  );
}
@Directive()
export abstract class DnDescriptionsBinding {
  readonly items = input.required<readonly DetailRow[]>();
  readonly columns = input<number>(2);
  readonly bordered = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly label = input<string>();
  readonly layout = input<'horizontal' | 'vertical'>('vertical');
  readonly emptyText = input<string>('—');
}
@Component({
  selector: 'dn-descriptions-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `<div
    data-ui="descriptions"
    [class]="classes()?.root"
    [attr.data-layout]="layout()"
    [attr.data-bordered]="bordered() || null"
  >
    <dl data-slot="list" [attr.data-columns]="grid().columns" [attr.aria-label]="label()">
      @for (item of items(); track item.id) {
        <div data-slot="item" [attr.data-span]="grid().spans[$index]">
          <dt data-slot="label">{{ item.label }}</dt>
          <dd data-slot="value">{{ item.value ?? emptyText() }}</dd>
        </div>
      }
    </dl>
  </div>`,
})
export class DnDescriptionsAdapter extends DnDescriptionsBinding {
  readonly classes = input<Classes>();
  readonly grid = computed(() =>
    getDescriptionsLayout({ items: this.items(), columns: this.columns() }),
  );
}
@Directive()
export abstract class DnTimelineBinding {
  readonly items = input.required<readonly DisplayEvent[]>();
  readonly reverse = input<boolean, unknown>(false, { transform: booleanAttribute });
  readonly label = input<string>();
}
@Component({
  selector: 'dn-timeline-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `<ol
    data-ui="timeline"
    role="list"
    [attr.aria-label]="label()"
    [class]="classes()?.root"
  >
    @for (item of events(); track item.id) {
      <li data-slot="event">
        <span data-slot="marker" aria-hidden="true">
          @if (item.marker) {
            {{ item.marker }}
          } @else {
            <span data-slot="dot"></span>
          }
        </span>
        <div data-slot="content">
          <div data-slot="title">{{ item.title }}</div>
          @if (item.timestamp; as stamp) {
            <time data-slot="time" [attr.datetime]="stamp.dateTime">{{ stamp.label }}</time>
          }
          @if (item.description) {
            <div data-slot="description">{{ item.description }}</div>
          }
        </div>
      </li>
    }
  </ol>`,
})
export class DnTimelineAdapter extends DnTimelineBinding {
  readonly classes = input<Classes>();
  readonly events = computed(() =>
    getTimelineItems({ items: this.items(), reverse: this.reverse() }),
  );
}
@Directive()
export abstract class DnStatisticBinding {
  readonly labelTemplate = input<TemplateRef<unknown>>();
  readonly unitTemplate = input<TemplateRef<unknown>>();
  readonly emptyTemplate = input<TemplateRef<unknown>>();
  readonly changeLabelTemplate = input<TemplateRef<unknown>>();
  readonly variant = input<'outlined' | 'plain'>();
  readonly label = input.required<string>();
  readonly value = input.required<number | null>();
  readonly unit = input<string>();
  readonly locale = input<string>('ru-RU');
  readonly change = input<Delta>();
  readonly formatOptions = input<Intl.NumberFormatOptions>();
  readonly emptyText = input<string>('—');
  readonly outlined = input<boolean, unknown>(true, { transform: booleanAttribute });
}
@Component({
  selector: 'dn-statistic-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  template: `<dl
    data-ui="statistic"
    [class]="classes()?.root"
    [attr.data-variant]="variant() ?? (outlined() ? 'outlined' : 'plain')"
  >
    <dt data-slot="label">
      @if (labelTemplate(); as tpl) {
        <ng-container [ngTemplateOutlet]="tpl" />
      } @else {
        {{ label() }}
      }
    </dt>
    <dd data-slot="value">
      <span data-slot="number">
        @if (state().value !== null) {
          {{ state().value }}
        } @else {
          @if (emptyTemplate(); as tpl) {
            <ng-container [ngTemplateOutlet]="tpl" />
          } @else {
            {{ emptyText() }}
          }
        }
      </span>
      @if (state().value !== null && (unit() || unitTemplate())) {
        <span data-slot="unit">
          @if (unitTemplate(); as tpl) {
            <ng-container [ngTemplateOutlet]="tpl" />
          } @else {
            {{ unit() }}
          }
        </span>
      }
    </dd>
    @if (state().change; as delta) {
      <dd
        data-slot="change"
        [attr.data-direction]="delta.direction"
        [attr.data-tone]="change()?.tone ?? tone(delta.direction)"
      >
        <span data-slot="delta">{{ delta.text }}</span>
        @if (change()?.label || changeLabelTemplate()) {
          <span data-slot="change-label">
            @if (changeLabelTemplate(); as tpl) {
              <ng-container [ngTemplateOutlet]="tpl" />
            } @else {
              {{ change()?.label }}
            }
          </span>
        }
      </dd>
    }
  </dl>`,
})
export class DnStatisticAdapter extends DnStatisticBinding {
  readonly classes = input<Classes>();
  readonly tone = deltaTone;
  readonly state = computed(() =>
    getStatisticState({
      value: this.value(),
      locale: this.locale(),
      formatOptions: this.formatOptions(),
      change: this.change(),
    }),
  );
}
