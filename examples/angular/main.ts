import '@angular/compiler'
import { Parity } from './parity'
import '../queue/parity.css'
import { Charts } from './charts'
import { Records } from './records'
import { Compose } from './compose'
import { Access } from './access'
import { Report } from './report'
import { Workspace } from './workspace'
import { Overlays } from './overlays'
import { Feedback } from './feedback'
import { Component, computed, provideZonelessChangeDetection, signal } from '@angular/core'
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { bootstrapApplication } from '@angular/platform-browser'
import { DnSwitchValueAccessor } from '@dreadnought/angular/forms'
import { DnIcon, DnLoader, DnCheckbox, DnRadio, DnSelect, DnButton, DnInput, DnTextArea, DnPagination, DnSwitch } from '@dreadnought/ui/angular'
import '@dreadnought/ui/style.css'
import '@dreadnought/themes/default.css'
import '../queue/styles.css'
import { queue, teams, createDrafts } from '../queue/data'

@Component({
  selector: 'main',
  standalone: true,
  imports: [DnCheckbox, DnRadio, DnSelect, DnInput, DnTextArea, DnButton, DnSwitch, DnPagination, DnSwitchValueAccessor, ReactiveFormsModule],
  template: `
    <header>
      <h1>Очередь заявок</h1>
      <dn-switch [formControl]="filter">Только непрочитанные</dn-switch>
    </header>
    <dn-input allowClear class="search" [(value)]="query" label="Поиск заявок"
      placeholder="Номер, тема или автор" (valueChange)="page.set(1); active.set(undefined)" />
    @if (!result().total) { <p>Заявок не найдено</p> }
    <ul>
      @for (row of result().rows; track row.id) {
        <li>
          <small>№ {{ row.id }}</small>
          <div>
            @if (row.unread) { <strong>{{ row.title }}</strong> } @else { {{ row.title }} }
            <small>{{ row.author }}</small>
            @if (active() === row.id) { <div class="note">Заметка к заявке
              <dn-text-area label="Заметка к заявке" autoSize [maxRows]="6" showCount allowClear [(value)]="notes[row.id]" [rows]="3" [maxLength]="240" placeholder="Что нужно проверить?" />
              <dn-select [(value)]="drafts[row.id].team" label="Команда" [options]="teams" />
              <div class="priority" role="radiogroup" aria-label="Приоритет">
                <dn-radio [(selected)]="drafts[row.id].priority" name="priority" value="normal">Обычный</dn-radio>
                <dn-radio [(selected)]="drafts[row.id].priority" name="priority" value="high">Высокий</dn-radio>
              </div>
              <dn-checkbox [(checked)]="drafts[row.id].done">Заявка решена</dn-checkbox>
            </div> }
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
  readonly teams = teams
  readonly drafts = createDrafts()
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

@Component({
  selector: 'main',
  imports: [DnIcon, DnInput, DnLoader, DnSwitch, DnTextArea],
  template: `
    <section class="controls">
      <h1>Проверка полей</h1>
      <div class="symbols">
        <dn-icon name="search" label="Поиск" />
        <dn-icon name="calendar" />
        <dn-icon name="check" />
        <dn-icon name="filter" />
      </div>
      <dn-input type="number" [(value)]="count" label="Количество" [min]="0" [max]="10" [step]="2" prefix="Объём" suffix="шт." />
      <dn-input type="password" label="Пароль" defaultValue="example" passwordToggle />
      <dn-text-area label="Заметка" [(value)]="note" autoSize [minRows]="2" [maxRows]="5" [maxLength]="240" placeholder="Заметка" showCount allowClear />
      <dn-switch [(checked)]="pending">Идёт загрузка</dn-switch>
      <dn-loader [loading]="pending" label="Загрузка" showLabel overlay>
        <div class="document">Документ готов</div>
      </dn-loader>
    </section>
  `,
})
class Controls {
  pending = true
  count = '2'
  note = ''
}

import {Screens} from './screens'
import {isScreen} from '../queue/screens'
import '../queue/screens.css'
if(isScreen())document.querySelector('main')?.setAttribute('data-workspace','')
window.addEventListener('hashchange',()=>{if(isScreen()||document.querySelector('.scenario'))location.reload()})
const params = new URLSearchParams(location.search)
if (params.has('compose')) document.title = 'Планирование встречи — Angular'
if (params.has('charts')) document.title = 'Нагрузка на сервисы'
if (params.has('records')) document.title = 'Проекты команды'
if (params.has('parity') || params.has('charts') || params.has('records') || params.has('compose') || params.has('access') || params.has('workspace') || params.has('report')) document.querySelector('main')?.setAttribute('data-workspace', '')
bootstrapApplication(isScreen()?Screens:params.has('parity') ? Parity : params.has('charts') ? Charts : params.has('records') ? Records : params.has('compose') ? Compose : params.has('access') ? Access : params.has('report') ? Report : params.has('workspace') ? Workspace : params.has('overlays') ? Overlays : params.has('feedback') ? Feedback : params.has('controls') ? Controls : Queue, { providers: [provideZonelessChangeDetection()] })
