import { Component } from '@angular/core'
import { DnCheckboxGroup, DnRadioGroup, DnEmpty, DnSkeleton, DnProgress, DnAlert, DnToast, DnToastViewport, DnButton } from '@dreadnought/ui/angular'
import { channels, frequency } from '../queue/notifications'

@Component({
  selector: 'main',
  imports: [DnCheckboxGroup, DnRadioGroup, DnEmpty, DnSkeleton, DnProgress, DnAlert, DnToast, DnToastViewport, DnButton],
  template: `
    <section class="controls">
      <h1>Уведомления</h1>
      <dn-alert title="Настройки команды" description="СМС отключены администратором" showIcon closable />
      <dn-checkbox-group name="channel" label="Каналы" [(value)]="selected" [options]="channels" />
      <dn-radio-group name="frequency" label="Когда отправлять" [(value)]="period" [options]="frequency" />
      <dn-progress label="Выбрано каналов" [value]="selected.length" [max]="2" />
      <button dnButton (dnActivate)="saved = true">Сохранить</button>
      @if(!selected.length){
        <dn-empty title="Каналы не выбраны" announce>
          <button dnButton (dnActivate)="selected = ['email']">Включить почту</button>
        </dn-empty>
      } @else {
        <dn-skeleton label="Пример уведомления" [count]="3" />
      }
      <dn-toast-viewport placement="bottom-end">
        <dn-toast [(open)]="saved" type="success" title="Настройки сохранены" [duration]="5000" />
      </dn-toast-viewport>
    </section>
  `,
})
export class Feedback {
  readonly channels = channels
  readonly frequency = frequency
  selected = ['email']
  period = 'now'
  saved = false
}
