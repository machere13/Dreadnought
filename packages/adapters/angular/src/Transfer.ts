import { transferCaption, type TransferLabels } from '@dreadnought/dom';
import {
  Component,
  Directive,
  input,
  output,
  signal,
  computed,
  booleanAttribute,
  ChangeDetectionStrategy,
} from '@angular/core';
import { getTransferState, type TransferItem, type TransferSide } from '@dreadnought/core';
@Directive()
export abstract class DnTransferBinding {
  readonly controls =
    input<
      Partial<Record<'Search' | 'Action' | 'Checkbox', { className?: string; title?: string }>>
    >();
  readonly labels = input<TransferLabels>();
  readonly label = input.required<string>();
  readonly items = input.required<readonly TransferItem[]>();
  readonly value = input<readonly string[]>();
  readonly defaultValue = input<readonly string[]>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly sourceTitle = input('Доступные');
  readonly targetTitle = input('Выбранные');
  readonly valueChange = output<string[]>();
}
@Component({
  selector: 'dn-transfer-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <div
    data-ui="transfer"
    role="group"
    [attr.aria-label]="label()"
    [class]="classes().root"
  >
    <div data-slot="panels">
      @for (side of sides; track side) {
        @let list = state()[side];@let add = side === 'source';
        @let title =
          add ? (labels()?.sourceTitle ?? sourceTitle()) : (labels()?.targetTitle ?? targetTitle());
        @let inactive = disabled() || !list.selectedKeys.length;
        <section data-slot="panel" [attr.aria-label]="title">
          <strong data-slot="title">{{ title }}</strong>
          <span data-slot="count" aria-live="polite">{{ caption(list, labels()) }}</span>
          <div data-ui="input" [class]="classes().input">
            <input
              #search
              type="search"
              [class]="[controls()?.Search?.className].join(' ')"
              [attr.title]="controls()?.Search?.title"
              data-slot="control"
              [placeholder]="labels()?.search ?? 'Поиск'"
              [attr.aria-label]="(labels()?.search ?? 'Поиск') + ': ' + title"
              [disabled]="disabled()"
              [value]="query()[side]"
              (input)="filter(side, search.value)"
              (keydown.enter)="preventSubmit($event)"
            />
          </div>
          <div data-slot="entries">
            @if (list.items.length) {
              <ul data-slot="list">
                @for (item of list.items; track item.id) {
                  <li data-slot="entry">
                    <label
                      data-ui="checkbox"
                      [class]="[classes().checkbox, controls()?.Checkbox?.className].join(' ')"
                      [attr.title]="controls()?.Checkbox?.title"
                      [attr.data-disabled]="disabled() || item.disabled || null"
                      ><input
                        #control
                        data-slot="control"
                        type="checkbox"
                        [disabled]="disabled() || !!item.disabled"
                        [checked]="list.selectedKeys.includes(item.id)"
                        (change)="check(side, item.id, control.checked)"
                      />
                      <span data-slot="indicator" aria-hidden="true"
                        ><svg
                          viewBox="0 0 16 16"
                          width="14"
                          height="14"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                        >
                          <path d="M3 8l3 3 7-7" /></svg
                      ></span>
                      <span data-slot="label"
                        ><span data-slot="entry-label">{{ item.label }}</span>
                        @if (item.description) {
                          <span data-slot="entry-description">{{ item.description }}</span>
                        }
                      </span></label
                    >
                  </li>
                }
              </ul>
            } @else {
              <div data-slot="empty">
                {{
                  list.total
                    ? (labels()?.noResults ?? 'Ничего не найдено')
                    : (labels()?.empty ?? 'Нет записей')
                }}
              </div>
            }
          </div>
          <div data-slot="footer">
            <button
              type="button"
              [disabled]="inactive"
              [class]="
                [
                  inactive ? classes().inactive : classes().action,
                  controls()?.Action?.className,
                ].join(' ')
              "
              [attr.title]="controls()?.Action?.title"
              [attr.data-direction]="add ? 'add' : 'remove'"
              (click)="move(side, search)"
            >
              {{
                add
                  ? (labels()?.add ?? 'Добавить выбранные')
                  : (labels()?.remove ?? 'Убрать выбранные')
              }}
            </button>
          </div>
        </section>
      }
    </div>
  </div>`,
})
export class DnTransferAdapter extends DnTransferBinding {
  protected caption = transferCaption;
  readonly classes = input<Readonly<Record<string, string>>>({});
  protected sides = ['source', 'target'] as const;
  private local = signal<readonly string[] | undefined>(undefined);
  protected query = signal({ source: '', target: '' });
  private selected = signal<Record<TransferSide, string[]>>({ source: [], target: [] });
  protected state = computed(() =>
    getTransferState({
      items: this.items(),
      value: this.value() ?? this.local() ?? this.defaultValue() ?? [],
      selected: this.selected(),
      query: this.query(),
    }),
  );
  protected preventSubmit(e: Event) {
    if (!(e as KeyboardEvent).isComposing) e.preventDefault();
  }
  protected filter(side: TransferSide, text: string) {
    this.query.update((q) => ({ ...q, [side]: text }));
  }
  protected check(side: TransferSide, id: string, checked: boolean) {
    this.selected.update((prev) => {
      const rest = prev[side].filter((k) => k !== id);
      return { ...prev, [side]: checked ? [...rest, id] : rest };
    });
  }
  protected move(side: TransferSide, search: HTMLInputElement) {
    const change = this.state().getChange(side === 'source' ? 'add' : 'remove');
    if (!change || this.disabled()) return;
    if (this.value() === undefined) this.local.set(change.value);
    this.selected.update((prev) => ({
      ...prev,
      [side]: prev[side].filter((k) => !change.keys.includes(k)),
    }));
    this.valueChange.emit(change.value);
    search.focus();
  }
}
