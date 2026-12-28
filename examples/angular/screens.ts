import { Component, ElementRef, ChangeDetectorRef, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DnModal, DnButton, DnCrudView, DnLineChart } from '@dreadnought/ui/angular';
import { ScreensModel } from '../queue/screens';
@Component({
  selector: 'main',
  imports: [FormsModule, DnModal, DnButton, DnCrudView, DnLineChart],
  template: `<article class="scenario">
    <nav aria-label="Примеры">
      @for (link of m.links; track link) {
        <a [href]="'#' + link.key">{{ link.title }}</a>
      }
    </nav>
    <h1>{{ m.title }}</h1>
    @if (m.screen === 'files') {
      <div class="tools">
        @for (f of m.folders; track f) {
          <button dnButton type="button" (click)="m.open(f)">{{ f.name }}</button>
        }
      </div>
      <p>
        @for (f of m.path; track f) {
          <span> / {{ f.name }}</span>
        }
      </p>
      <div class="tools">
        <label>Поиск<input [(ngModel)]="m.query" placeholder="Имя в текущей папке" /></label
        ><label
          >Тип<select [(ngModel)]="m.kind">
            <option value="">Все</option>
            <option value="file">Файлы</option>
            <option value="folder">Папки</option>
          </select></label
        ><button dnButton type="button" (click)="m.kind = ''; m.query = ''">Сбросить</button>
      </div>
      <ul>
        @for (e of m.entries; track e) {
          <li>
            <button
              dnButton
              type="button"
              [attr.aria-label]="'Открыть ' + e.name"
              (click)="m.open(e)"
            >
              {{ e.name }}</button
            ><span>{{ e.size || 'Папка' }}</span>
            @if (e.kind === 'file') {
              <button dnButton type="button" (click)="m.copy(e)">Создать копию</button>
            }
          </li>
        }
      </ul>
      @if (!m.entries.length) {
        <p>Ничего не найдено</p>
      }
      @if (m.preview) {
        <section aria-label="Предпросмотр">
          <h2>{{ m.preview.name }}</h2>
          <p>{{ m.preview.text }}</p>
        </section>
      }
    }
    @if (m.screen === 'crud') {
      <div class="tools">
        <button dnButton type="button" (click)="m.load('ready')">Обновить список</button
        ><button dnButton type="button" (click)="m.load('empty')">Пустой список</button
        ><button dnButton type="button" (click)="m.load('error')">Ошибка загрузки</button>
      </div>
      @if (m.busy) {
        <p>Загружаем участников…</p>
      }
      @if (!m.busy && !m.message) {
        <dn-crud-view
          label="Участники команды"
          [rows]="m.people"
          [columns]="m.columns"
          [grid]="m.grid"
          [filters]="m.filters"
          selectable
          (rowsChange)="m.people = $event"
        />
      }
      @if (m.message) {
        <button dnButton type="button" (click)="m.load('ready')">Повторить загрузку</button>
      }
    }
    @if (m.screen === 'dependent-form') {
      <fieldset [disabled]="m.busy">
        <label
          >Команда<select [(ngModel)]="m.team" (change)="m.project = ''">
            <option value="">Выберите команду</option>
            @for (t of m.teams; track t) {
              <option [value]="t.value">{{ t.label }}</option>
            }
          </select></label
        >
        <label
          >Проект<select [(ngModel)]="m.project" [disabled]="!m.team">
            <option value="">Выберите проект</option>
            @for (p of m.projects; track p) {
              <option [value]="p.value">{{ p.label }}</option>
            }
          </select></label
        >
        <label>Код заявки<input [(ngModel)]="m.code" /></label
        ><label>Комментарий<input [(ngModel)]="m.note" /></label>
        <button dnButton type="button" (click)="m.submit()">Отправить заявку</button>
      </fieldset>
      <button dnButton type="button" (click)="m.reset()">Сбросить</button>
    }
    @if (m.screen === 'analytics') {
      <div class="tools">
        <label
          >Проект<select [(ngModel)]="m.projectId">
            <option value="library">Библиотека</option>
            <option value="website">Сайт</option>
          </select></label
        >
        <label
          >Период<select [(ngModel)]="m.period">
            <option [ngValue]="30">30 дней</option>
            <option [ngValue]="1000">1000 дней</option>
          </select></label
        >
        <label
          >Данные<select [(ngModel)]="m.mode">
            <option value="ready">Готово</option>
            <option value="empty">Пусто</option>
            <option value="error">Ошибка</option>
          </select></label
        >
      </div>
      @if (m.mode === 'ready') {
        <p>{{ m.totals }}</p>
        <dn-line-chart
          label="Запросы и ошибки"
          [series]="m.series"
          [xDomain]="[0, m.period - 1]"
          [yDomain]="[0, 350]"
          [formatX]="m.formatDay"
          xLabel="День"
          yLabel="Количество"
          [pageSize]="10"
          [zoom]="true"
          rangeControls
        />
      }
      @if (m.mode === 'empty') {
        <p>За этот период данных нет</p>
      }
      @if (m.mode === 'error') {
        <p>Не удалось загрузить аналитику</p>
        <button dnButton type="button" (click)="m.mode = 'ready'">Повторить загрузку</button>
      }
    }
    @if (m.screen === 'board') {
      <div class="tools">
        <button dnButton type="button" (click)="m.edit()">Добавить задачу</button>
        @if (m.archived.length) {
          <details>
            <summary>Архив ({{ m.archived.length }})</summary>
            @for (item of m.archived; track item.id) {
              <button dnButton type="button" (click)="m.restore(item.id)">
                {{ m.tasks[item.id].title }}
              </button>
            }
          </details>
        }
        <label><input type="checkbox" [(ngModel)]="m.refuse" /> Отклонять переносы</label>
      </div>
      <dn-modal [title]="m.editId ? 'Изменить задачу' : 'Новая задача'" [(open)]="m.editing">
        <fieldset>
          <label
            >Колонка<select [(ngModel)]="m.draftColumn">
              @for (col of m.columnsBoard; track col.id) {
                <option [value]="col.id">{{ col.label }}</option>
              }
            </select></label
          ><label>Название<input [(ngModel)]="m.draft.title" /></label
          ><label>Описание<input [(ngModel)]="m.draft.description" /></label
          ><label
            >Приоритет<select [(ngModel)]="m.draft.priority">
              <option>Высокий</option>
              <option>Обычный</option>
              <option>Низкий</option>
            </select></label
          ><label>Исполнитель<input [(ngModel)]="m.draft.assignee" /></label
          ><label>Срок<input type="date" [(ngModel)]="m.draft.due" /></label
          ><button dnButton type="button" [disabled]="!m.draft.title.trim()" (click)="m.save()">
            Сохранить</button
          ><button dnButton type="button" (click)="m.editing = false">Отмена</button>
        </fieldset></dn-modal
      >
      <div class="columns">
        @for (c of m.columnsBoard; track c) {
          <section
            [attr.aria-label]="'Задачи: ' + c.label"
            (dragover)="$event.preventDefault()"
            (drop)="m.move(m.drag, c.id)"
          >
            <h2>{{ c.label }} ({{ c.items.length }})</h2>
            @for (id of c.items; track id) {
              <div
                class="task"
                [draggable]="id !== 'locked'"
                (dragstart)="m.drag = id"
                (dragend)="m.drag = ''"
                (drop)="$event.stopPropagation(); m.move(m.drag, c.id, id)"
              >
                <h3>{{ m.tasks[id].title }}</h3>
                <p>{{ m.tasks[id].description }}</p>
                <small
                  >{{ m.tasks[id].priority }} {{ m.tasks[id].assignee }}
                  {{ m.tasks[id].due }}</small
                >
                @if (id !== 'locked') {
                  <details>
                    <summary>Действия</summary>
                    <button dnButton type="button" (click)="m.edit(id)">Изменить</button
                    ><button dnButton type="button" (click)="m.edit(id, true)">
                      Создать копию
                    </button>
                    @for (to of m.columnsBoard; track to) {
                      @if (to.id !== c.id) {
                        <button dnButton type="button" (click)="m.move(id, to.id)">
                          В колонку «{{ to.label }}»
                        </button>
                      }
                    }
                    <button dnButton type="button" (click)="m.move(id, 'archive')">В архив</button>
                  </details>
                }
              </div>
            }
          </section>
        }
      </div>
    }
    @if (m.screen === 'chat') {
      <div class="tools">
        <button dnButton type="button" (click)="m.resetChat(true)">Показать длинную историю</button
        ><button dnButton type="button" (click)="m.resetChat()">Очистить чат</button>
      </div>
      <div
        (scroll)="m.trackHistory()"
        class="history"
        role="log"
        tabindex="0"
        aria-label="История сообщений"
        aria-live="off"
      >
        @for (q of m.messages; track q) {
          <h3>{{ q.question }}</h3>
          <p>{{ q.answer }}</p>
          <small>{{ q.status }}</small>
          @if (q.status === 'Ответ готов') {
            <button
              dnButton
              type="button"
              aria-label="Источник: Архитектура"
              (click)="m.source = true"
            >
              Архитектура
            </button>
          }
        }
      </div>
      @if (!m.following) {
        <button dnButton type="button" (click)="m.latest()">К последнему сообщению</button>
      }
      <dn-modal title="Архитектура" [(open)]="m.source"
        >Core — логика, Adapters — поведение, UI — оформление</dn-modal
      >
      <label
        >Сообщение<input
          [(ngModel)]="m.question"
          (keydown.enter)="m.send()"
          placeholder="Как устроена библиотека?"
      /></label>
      <label><input type="checkbox" [(ngModel)]="m.fail" /> Ошибка следующего ответа</label>
      @if (m.busy) {
        <button dnButton type="button" (click)="m.stop()">Остановить</button>
      }
      @if (!m.busy) {
        <button dnButton type="button" (click)="m.send()">Отправить</button>
        @if (m.canRetry) {
          <button dnButton type="button" (click)="m.send(true)">Повторить ответ</button>
        }
      }
    }
    <p role="status">{{ m.message }}</p>
  </article>`,
})
export class Screens {
  private cd = inject(ChangeDetectorRef);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  m = new ScreensModel(
    () => this.cd.markForCheck(),
    () => this.host.nativeElement.querySelector<HTMLElement>('[role=log]') ?? undefined,
  );
  ngOnInit() {
    if (this.m.screen === 'crud') void this.m.load('ready');
  }
  ngOnDestroy() {
    this.m.dispose();
  }
}
