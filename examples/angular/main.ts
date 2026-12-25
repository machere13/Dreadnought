import '@angular/compiler'
import { Component, computed, provideZonelessChangeDetection, signal } from '@angular/core'
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { bootstrapApplication } from '@angular/platform-browser'
import { DnSwitchValueAccessor } from '@dreadnought/angular/forms'
import { DnButton, DnInput, DnTextArea, DnPagination, DnSwitch } from '@dreadnought/ui/angular'
import '@dreadnought/ui/style.css'
import '@dreadnought/themes/default.css'
import '../queue/styles.css'
import { queue } from '../queue/data'

@Component({
  selector: 'main',
  standalone: true,
  imports: [DnInput, DnTextArea, DnButton, DnSwitch, DnPagination, DnSwitchValueAccessor, ReactiveFormsModule],
  template: `
    <header>
      <h1>Очередь заявок</h1>
      <dn-switch [formControl]="filter">Только непрочитанные</dn-switch>
    </header>
    <dn-input class="search" [(value)]="query" label="Поиск заявок"
      placeholder="Номер, тема или автор" (valueChange)="page.set(1); active.set(undefined)" />
    @if (!result().total) { <p>Заявок не найдено</p> }
    <ul>
      @for (row of result().rows; track row.id) {
        <li>
          <small>№ {{ row.id }}</small>
          <div>
            @if (row.unread) { <strong>{{ row.title }}</strong> } @else { {{ row.title }} }
            <small>{{ row.author }}</small>
            @if (active() === row.id) { <label class="note">Заметка к заявке
              <dn-text-area [(value)]="notes[row.id]" [rows]="3" [maxLength]="240" placeholder="Что нужно проверить?" />
            </label> }
          </div>
          <button dnButton size="compact" variant="secondary" [attr.aria-expanded]="active() === row.id"
            (dnActivate)="active.set(active() === row.id ? undefined : row.id)">
            {{ active() === row.id ? 'Свернуть' : 'Открыть' }}
          </button>
        </li>
      }
    </ul>
    <footer>
      <span>Всего заявок — {{ result().total }}</span>
      <dn-pagination [(current)]="page" [total]="result().total" [pageSize]="10"
        (pageChange)="active.set(undefined)" />
    </footer>
  `,
})
class Queue {
  readonly query = signal('')
  readonly notes: Record<number, string> = {}
  readonly page = signal(4)
  readonly filter = new FormControl(false, { nonNullable: true })
  readonly unread = toSignal(this.filter.valueChanges, { initialValue: false })
  readonly result = computed(() => queue(this.unread(), this.page(), this.query()))
  readonly active = signal<number | undefined>(undefined)

  constructor() {
    this.filter.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.page.set(1)
      this.active.set(undefined)
    })
  }
}

bootstrapApplication(Queue, { providers: [provideZonelessChangeDetection()] })
