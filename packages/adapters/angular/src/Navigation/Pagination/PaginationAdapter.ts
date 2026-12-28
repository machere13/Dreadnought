import { getPaginationSizes, parsePaginationPage } from '@dreadnought/core';
import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  input,
  output,
  TemplateRef,
} from '@angular/core';
import { createPagination } from '@dreadnought/angular/logic';
import type { PaginationChange } from '@dreadnought/angular/logic';

export interface PaginationSummary {
  from: number;
  to: number;
  total: number;
}

@Directive()
export abstract class DnPaginationBinding {
  readonly slotProps =
    input<
      Partial<
        Record<'root' | 'button' | 'summary' | 'ellipsis', { className?: string; title?: string }>
      >
    >();
  readonly total = input.required<number>();
  readonly current = input<number>();
  readonly pageSize = input<number>();
  readonly defaultCurrent = input(1);
  readonly defaultPageSize = input(10);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly simple = input(false, { transform: booleanAttribute });
  readonly showTotal = input(false, { transform: booleanAttribute });
  readonly showQuickJumper = input(false, { transform: booleanAttribute });
  readonly showSizeChanger = input(false, { transform: booleanAttribute });
  readonly pageSizeOptions = input<readonly number[]>();
  readonly label = input('Пагинация');
  readonly summary = input<TemplateRef<PaginationSummary>>();
  readonly currentChange = output<number>();
  readonly pageSizeChange = output<number>();
  readonly pageChange = output<PaginationChange>();
  readonly pagination = createPagination(
    () => ({
      total: this.total(),
      current: this.current(),
      pageSize: this.pageSize(),
      defaultCurrent: this.defaultCurrent(),
      defaultPageSize: this.defaultPageSize(),
      disabled: this.disabled(),
    }),
    (change, { current, pageSize }) => {
      if (pageSize !== change.pageSize) this.pageSizeChange.emit(change.pageSize);
      if (current !== change.current) this.currentChange.emit(change.current);
      this.pageChange.emit(change);
    },
  );
  changePage(current: number) {
    this.pagination.changePage(current);
  }
  changePageSize(pageSize: number) {
    this.pagination.changePageSize(pageSize);
  }
}

@Component({
  selector: 'dn-pagination-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  template: `
    @let page = state();
    <nav
      [attr.aria-label]="model().label()"
      [class]="[classes().root, model().slotProps()?.root?.className].join(' ')"
      [attr.title]="model().slotProps()?.root?.title"
    >
      @if (model().showTotal() || model().summary()) {
        <span
          data-slot="total"
          [class]="[classes().summary, model().slotProps()?.summary?.className].join(' ')"
          [attr.title]="model().slotProps()?.summary?.title"
        >
          @if (model().summary(); as custom) {
            <ng-container [ngTemplateOutlet]="custom" [ngTemplateOutletContext]="range()" />
          } @else {
            {{ range().from }}–{{ range().to }} из {{ page.total }}
          }
        </span>
      }
      <button
        type="button"
        data-ui="button"
        [class]="[classes().button, model().slotProps()?.button?.className].join(' ')"
        [attr.title]="model().slotProps()?.button?.title"
        aria-label="Предыдущая страница"
        [disabled]="page.previous === undefined"
        (click)="model().changePage(page.previous ?? page.current)"
      >
        ‹
      </button>
      @if (model().simple()) {
        <span
          [class]="[classes().summary, model().slotProps()?.summary?.className].join(' ')"
          [attr.title]="model().slotProps()?.summary?.title"
          >{{ page.current }} / {{ page.pageCount }}</span
        >
      } @else {
        @for (item of page.items; track item) {
          @if (typeof item === 'number') {
            <button
              type="button"
              data-ui="button"
              [class]="[classes().button, model().slotProps()?.button?.className].join(' ')"
              [attr.title]="model().slotProps()?.button?.title"
              [disabled]="page.disabled"
              [attr.aria-label]="'Страница ' + item"
              [attr.aria-current]="item === page.current ? 'page' : null"
              [attr.data-page-count]="item === page.current ? page.pageCount : null"
              (click)="model().changePage(item)"
            >
              <span data-slot="label">{{ item }}</span>
            </button>
          } @else {
            <span
              aria-hidden="true"
              [class]="[classes().ellipsis, model().slotProps()?.ellipsis?.className].join(' ')"
              [attr.title]="model().slotProps()?.ellipsis?.title"
              >…</span
            >
          }
        }
      }
      <button
        type="button"
        data-ui="button"
        [class]="[classes().button, model().slotProps()?.button?.className].join(' ')"
        [attr.title]="model().slotProps()?.button?.title"
        aria-label="Следующая страница"
        [disabled]="page.next === undefined"
        (click)="model().changePage(page.next ?? page.current)"
      >
        ›
      </button>
      @if (model().showSizeChanger()) {
        <div data-slot="size-changer">
          @if (sizeChanger(); as custom) {
            <ng-container
              [ngTemplateOutlet]="custom"
              [ngTemplateOutletContext]="{
                value: page.pageSize,
                disabled: page.disabled,
                options: choices(),
              }"
            />
          } @else {
            <select
              #sizes
              aria-label="Строк на странице"
              [disabled]="page.disabled"
              (change)="resize(sizes)"
            >
              @for (size of options(); track size) {
                <option [value]="size" [selected]="page.pageSize === size">
                  {{ size }} / стр.
                </option>
              }
            </select>
          }
        </div>
      }
      @if (model().showQuickJumper()) {
        <label data-slot="quick-jumper"
          >К странице<input
            #jump
            aria-label="Перейти на страницу"
            inputmode="numeric"
            [disabled]="page.disabled"
            (keydown)="go($event, jump)"
        /></label>
      }
    </nav>
  `,
})
export class DnPaginationView {
  readonly sizeChanger =
    input<
      TemplateRef<{ value: number; disabled: boolean; options: { value: string; label: string }[] }>
    >();
  protected readonly choices = computed(() =>
    this.options().map((n) => ({ value: String(n), label: n + ' / стр.' })),
  );
  readonly model = input.required<DnPaginationBinding>();
  readonly classes = input<Partial<Record<'root' | 'summary' | 'button' | 'ellipsis', string>>>({});
  protected readonly state = computed(() => this.model().pagination.state());
  protected readonly options = computed(() =>
    getPaginationSizes(this.state().pageSize, this.model().pageSizeOptions()),
  );
  protected resize(select: HTMLSelectElement) {
    this.model().changePageSize(Number(select.value));
    select.value = String(this.state().pageSize);
  }
  protected go(event: KeyboardEvent, field: HTMLInputElement) {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    const page = parsePaginationPage(field.value);
    if (page === undefined || this.state().disabled) return;
    this.model().changePage(page);
    field.value = '';
  }
  protected readonly range = computed(() => {
    const { total, offset, end } = this.state();
    return { from: total ? offset + 1 : 0, to: end, total };
  });
}

@Component({
  selector: 'dn-pagination-adapter',
  imports: [DnPaginationView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<dn-pagination-view [model]="this" />',
})
export class DnPaginationAdapter extends DnPaginationBinding {}
