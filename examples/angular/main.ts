import '@angular/compiler'
import { Component, computed, provideZonelessChangeDetection, signal } from '@angular/core'
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { bootstrapApplication } from '@angular/platform-browser'
import { DnSwitchValueAccessor } from '@dreadnought/angular/forms'
import { DnButton, DnPagination, DnSwitch } from '@dreadnought/ui/angular'
import '@dreadnought/ui/style.css'
import '@dreadnought/themes/default.css'
import '../queue/styles.css'
import { queue } from '../queue/data'

@Component({
  selector: 'main',
  standalone: true,
  imports: [DnButton, DnSwitch, DnPagination, DnSwitchValueAccessor, ReactiveFormsModule],
  template: `
    <header>
      <h1>Очередь заявок</h1>
      <dn-switch [formControl]="filter">Только непрочитанные</dn-switch>
    </header>
    <ul>
      @for (row of result().rows; track row.id) {
        <li>
          <small>№ {{ row.id }}</small>
          <div>
            @if (row.unread) { <strong>{{ row.title }}</strong> } @else { {{ row.title }} }
            <small>{{ row.author }}</small>
            @if (active() === row.id) { <p>Заявка № {{ row.id }} передана в поддержку</p> }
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
  readonly page = signal(4)
  readonly filter = new FormControl(false, { nonNullable: true })
  readonly unread = toSignal(this.filter.valueChanges, { initialValue: false })
  readonly result = computed(() => queue(this.unread(), this.page()))
  readonly active = signal<number | undefined>(undefined)

  constructor() {
    this.filter.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.page.set(1)
      this.active.set(undefined)
    })
  }
}

bootstrapApplication(Queue, { providers: [provideZonelessChangeDetection()] })
